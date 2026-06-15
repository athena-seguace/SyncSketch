import prisma from "@/shared/prisma.js";
import { BoardAccessRole, BoardAccessStatus } from "@/generated/prisma/enums.js";
import type { InternalService, PrivateService } from "@/shared/types/index.js";
import { ServiceErrorCode } from "@/shared/types/index.js";
import type { BoardContent } from "./types.js";
import { createSocketToken } from "@/shared/utils/jwt.js";

const getAll: PrivateService<void, {
    id: string;
    title: string;
    createdAt: Date;
    updatedAt: Date;
}[]> = async (session, _) => {
    const boards = await prisma.board.findMany({
        where: { ownerId: session.userId },
        select: {
            id: true,
            title: true,
            createdAt: true,
            updatedAt: true
        }
    });

    return {
        success: true,
        data: boards ?? []
    }
}

const getConnectionToken: PrivateService<{
    boardId: string;
}, {
    connectionToken: string;
}> = async (session, { boardId }) => {
    const board = await prisma.board.findUnique({
        where: { id: boardId },
        select: {
            ownerId: true,
            owner: {
                select: {
                    name: true
                }
            }
        }
    });

    if (!board) {
        return {
            success: false,
            errorCode: ServiceErrorCode.BOARD_NOT_FOUND
        }
    }

    let userName = "N/A";
    let userRole: BoardAccessRole | null = null;

    if (board.ownerId === session.userId) {
        userName = board.owner.name;
        userRole = "OWNER"
    }
    else {
        const boardAccess = await prisma.boardAccess.findFirst({
            where: {
                boardId,
                userId: session.userId,
                status: "APPROVED"
            },
            select: {
                role: true,
                user: {
                    select: { name: true }
                }
            }
        });

        if (!boardAccess) {
            return {
                success: false,
                errorCode: ServiceErrorCode.BOARD_ACCESS_DENIED
            }
        }

        userName = boardAccess.user.name;
        userRole = boardAccess.role;
    }

    const connectionToken = createSocketToken({
        userId: session.userId,
        userName,
        userRole,
        boardId,
    });

    return {
        success: true,
        data: { connectionToken }
    }
}

const getCanvasElements: InternalService<{
    boardId: string;
}, {
    elements: BoardContent["elements"]
}> = async (_, { boardId }) => {
    const board = await prisma.board.findUnique({
        where: { id: boardId },
        select: { content: true }
    });

    if (!board) {
        return {
            success: false,
            errorCode: ServiceErrorCode.BOARD_NOT_FOUND
        }
    }

    return {
        success: true,
        data: {
            elements: board.content as BoardContent["elements"]
        }
    }
}

const getAccessList: PrivateService<{
    boardId: string;
}, {
    name: string;
    email: string;
    role: BoardAccessRole;
    status: BoardAccessStatus;
}[]> = async (session, { boardId }) => {
    const board = await prisma.board.findUnique({
        where: { id: boardId },
        select: {
            ownerId: true
        }
    });

    if (!board) {
        return {
            success: false,
            errorCode: ServiceErrorCode.BOARD_NOT_FOUND
        }
    }

    if (board.ownerId !== session.userId) {
        return {
            success: false,
            errorCode: ServiceErrorCode.BOARD_ACCESS_DENIED,
            errorMessage: "Only board owner can see board access list."
        }
    }

    const accessList = await prisma.boardAccess.findMany({
        where: { boardId },
        select: {
            id: true,
            role: true,
            status: true,
            user: {
                select: {
                    name: true,
                    email: true,
                }
            }
        }
    });

    const boardAccessList = accessList.map(access => {
        return {
            id: access.id,
            name: access.user.name,
            email: access.user.email,
            role: access.role,
            status: access.status
        }
    })

    return {
        success: true,
        data: boardAccessList
    }
}

const create: PrivateService<{
    title: string;
}, null
> = async (session, { title }) => {
    await prisma.board.create({
        data: {
            title,
            content: {
                elements: []
            },
            ownerId: session.userId,
        }
    });

    return {
        success: true,
        data: null
    }
}

const updateCanvasContent: InternalService<{
    boardId: string;
    elements: BoardContent["elements"]
}, null
> = async (_, { boardId, elements }) => {
    const board = await prisma.board.findUnique({
        where: { id: boardId },
        select: { ownerId: true }
    });

    if (!board) {
        return {
            success: false,
            errorCode: ServiceErrorCode.BOARD_NOT_FOUND
        }
    }

    await prisma.board.update({
        where: { id: boardId },
        data: { content: elements }
    });

    return {
        success: true,
        data: null
    }
}

const createAccessRequest: PrivateService<{
    boardId: string;
    userId: string;
    roleNeeded: BoardAccessRole
}, null
> = async (session, { boardId, userId, roleNeeded }) => {
    const board = await prisma.board.findUnique({
        where: { id: boardId }
    });

    if (!board) {
        return {
            success: false,
            errorCode: ServiceErrorCode.BOARD_NOT_FOUND
        }
    }

    if (board.ownerId === session.userId) {
        return {
            success: false,
            errorCode: ServiceErrorCode.BOARD_ACCESS_DENIED,
            errorMessage: "Board owner cannot create board access request."
        }
    }

    await prisma.boardAccess.create({
        data: {
            userId,
            boardId,
            role: roleNeeded,
            status: "PENDING",
        }
    });

    return {
        success: true,
        data: null
    }
}

const update: PrivateService<{
    boardId: string;
    title: string;
}, null
> = async (session, { boardId, title }) => {
    const board = await prisma.board.findUnique({
        where: { id: boardId }
    });

    if (!board) {
        return {
            success: false,
            errorCode: ServiceErrorCode.BOARD_NOT_FOUND
        }
    }

    if (board.ownerId !== session.userId) {
        return {
            success: false,
            errorCode: ServiceErrorCode.BOARD_ACCESS_DENIED
        }
    }

    await prisma.board.update({
        where: { id: boardId },
        data: { title }
    });

    return {
        success: true,
        data: null
    }
}

const updateAccess: PrivateService<{
    boardAccessId: string;
    newRole: BoardAccessRole
}, null
> = async (session, { boardAccessId, newRole }) => {
    const boardAccess = await prisma.boardAccess.findUnique({
        where: { id: boardAccessId },
        select: {
            board: {
                select: {
                    owner: {
                        select: {
                            id: true
                        }
                    }
                }
            }
        }
    });

    if (!boardAccess) {
        return {
            success: false,
            errorCode: ServiceErrorCode.BOARD_ACCESS_NOT_FOUND
        }
    }

    if (boardAccess.board.owner.id !== session.userId) {
        return {
            success: false,
            errorCode: ServiceErrorCode.BOARD_ACCESS_DENIED,
            errorMessage: "Only board owner can update board access."
        }
    }

    await prisma.boardAccess.update({
        where: { id: boardAccessId },
        data: {
            role: newRole,
        }
    });

    return {
        success: true,
        data: null
    }
}


const remove: PrivateService<{
    boardId: string;
}, null
> = async (session, { boardId }) => {
    const board = await prisma.board.findUnique({
        where: { id: boardId }
    });

    if (!board) {
        return {
            success: false,
            errorCode: ServiceErrorCode.BOARD_NOT_FOUND
        }
    }

    if (board.ownerId !== session.userId) {
        return {
            success: false,
            errorCode: ServiceErrorCode.BOARD_ACCESS_DENIED
        }
    }

    await prisma.board.delete({
        where: { id: boardId }
    });

    return {
        success: true,
        data: null
    }
}

const removeAccess: PrivateService<{
    boardAccessId: string;
}, null
> = async (session, { boardAccessId }) => {
    const boardAccess = await prisma.boardAccess.findUnique({
        where: { id: boardAccessId },
        select: {
            board: {
                select: {
                    owner: {
                        select: {
                            id: true
                        }
                    }
                }
            }
        }
    });

    if (!boardAccess) {
        return {
            success: false,
            errorCode: ServiceErrorCode.BOARD_ACCESS_NOT_FOUND
        }
    }

    if (boardAccess.board.owner.id !== session.userId) {
        return {
            success: false,
            errorCode: ServiceErrorCode.BOARD_ACCESS_DENIED,
            errorMessage: "Only board owner can remove board access."
        }
    }

    await prisma.boardAccess.delete({
        where: { id: boardAccessId },
    });

    return {
        success: true,
        data: null
    }
}

const boardServices = {
    getAll,
    getConnectionToken,
    getCanvasContent: getCanvasElements,
    getAccessList,
    create,
    updateCanvasContent,
    createAccessRequest,
    update,
    updateAccess,
    remove,
    removeAccess,
}

export default boardServices;
