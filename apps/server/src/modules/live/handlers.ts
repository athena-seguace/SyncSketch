import boardManager from "./manager.js";
import { verifySocketToken } from "@/shared/utils/jwt.js";
import getIO from "./socket.js";
import type {
    CreateElementOperation,
    CursorOperation,
    DeleteElementOperation,
    SelectionOperation,
    SocketHandler,
    SocketMiddleware,
    UpdateElementOperation
} from "./types.js";
import { SocketEvents } from "./types.js"
import type LiveBoard from "./board.js";


const authHandler: SocketMiddleware = (socket, next) => {
    try {
        const token = socket.handshake.auth["token"];
        const payload = verifySocketToken(token || "");

        if (!payload) {
            return next(new Error("SOCKET_ERROR: Missing connection token."));
        }

        socket.data.user = {
            userId: payload.userId,
            userName: payload.userName,
            userRole: payload.userRole,
            boardId: payload.boardId,
        };

        next();
    } catch (error) {
        next(new Error("SOCKET_ERROR: Invalid connection socket."));
    }
}

const connectionHandler: SocketHandler = async (socket) => {
    const user = socket.data.user;
    const boardId = user.boardId;

    let board: LiveBoard | null = null;
    try {
        board = await boardManager.getOrCreate(boardId);
    } catch (error) { }

    if (!board) {
        socket.disconnect();
        return;
    }

    socket.join(boardId);

    board.addUser({
        socketId: socket.id,
        userId: user.userId,
        userName: user.userName,
        userRole: user.userRole
    });

    boardManager.attachSocket(socket.id, boardId);

    socket.emit(SocketEvents.BOARD_INIT,
        {
            content: board.getContent(),
            userId: user.userId,
            userRole: user.userRole
        }
    );

    socket
        .to(boardId)
        .emit(
            SocketEvents.USERS_UPDATE,
            board.getConnectedUsers()
        );

    socket.emit(
        SocketEvents.USERS_UPDATE,
        board.getConnectedUsers()
    );
};

const disconnectHandler: SocketHandler = (socket) => {
    const boardId = boardManager.getSocketBoard(socket.id);
    if (!boardId) {
        return;
    }

    const board = boardManager.get(boardId);
    if (!board) {
        return;
    }

    board.removeUser(socket.id);
    boardManager.detachSocket(socket.id);

    socket
        .to(boardId)
        .emit(
            SocketEvents.USERS_UPDATE,
            board.getConnectedUsers()
        );
};

const elementCreateHandler: SocketHandler = (
    socket,
    operation: CreateElementOperation,
) => {
    const boardId = boardManager.getSocketBoard(socket.id);
    if (!boardId) return;

    const board = boardManager.get(boardId);
    if (!board) return;

    const content = board.getContent();
    content.elements.push(operation.element)
    board.markDirty();

    getIO()
        ?.to(boardId)
        .emit(SocketEvents.ELEMENT_CREATE, {
            type: operation.type,
            element: operation.element,
        });
};

const elementUpdateHandler: SocketHandler = (
    socket,
    operation: UpdateElementOperation,
) => {
    const boardId = boardManager.getSocketBoard(socket.id);
    if (!boardId) return;

    const board = boardManager.get(boardId);
    if (!board) return;

    const element = board.getContent().elements.find(
        (element) => element.id === operation.elementId,
    );

    if (!element) {
        return;
    }

    if (element.version !== operation.elementVersion) {
        socket.emit(SocketEvents.ELEMENT_UPDATE, {
            type: operation.type,
            elementId: element.id,
            elementVersion: element.version,
            patch: element,
        });

        return;
    }

    /*const selection = board.getContent().selection.find(
        (selection) => selection.elementId === element.id,
    );

    if (
        selection &&
        selection.locked &&
        selection.userId !== socket.data.user.userId
    ) {
        return;
    }*/

    Object.assign(element, operation.patch);
    // element.version++;

    board.markDirty();

    getIO()
        ?.to(boardId)
        .emit(SocketEvents.ELEMENT_UPDATE, {
            type: operation.type,
            elementId: element.id,
            elementVersion: element.version,
            patch: operation.patch,
        });

    board.throttleSaveContent();
};

const elementDeleteHandler: SocketHandler = (
    socket,
    operation: DeleteElementOperation,
) => {
    const boardId = boardManager.getSocketBoard(socket.id);
    if (!boardId) return;

    const board = boardManager.get(boardId);
    if (!board) return;

    const index = board.getContent().elements.findIndex(
        (element) => element.id === operation.elementId,
    );

    if (index === -1) {
        return;
    }

    const selection = board.getContent().selection.find(
        (selection) => selection.elementId === operation.elementId,
    );

    if (
        selection &&
        selection.locked &&
        selection.userId !== socket.data.user.userId
    ) {
        return;
    }

    const content = board.getContent();
    content.elements.splice(index, 1);
    content.selection = content.selection.filter(
        (selection) => selection.elementId !== operation.elementId,
    );

    board.markDirty();

    getIO()
        ?.to(boardId)
        .emit(SocketEvents.ELEMENT_DELETE, {
            type: operation.type,
            elementId: operation.elementId,
        });
};

const elementSelectionHandler: SocketHandler = (socket, operation: SelectionOperation) => {
    const boardId = boardManager.getSocketBoard(socket.id);
    if (!boardId) {
        return;
    }

    const board = boardManager.get(boardId);
    if (!board) {
        return;
    }

    const user = socket.data.user;

    const content = board.getContent();

    const existingSelection =
        content.selection.find(
            (selection) =>
                selection.elementId === operation.elementId
        );

    if (existingSelection) {
        existingSelection.userId = user.userId;
        existingSelection.userName = user.userName;
        existingSelection.locked = operation.locked;
    } else {
        content.selection.push({
            userId: user.userId,
            userName: user.userName,
            elementId: operation.elementId,
            locked: operation.locked,
        });
    }

    getIO()
        ?.to(boardId)
        .emit(
            SocketEvents.ELEMENT_SELECT,
            {
                ...operation,
                actor: {
                    id: socket.data.user.userId,
                    name: socket.data.user.userName,
                }
            }
        );
};

const cursorMoveHandler: SocketHandler = (socket, operation: CursorOperation) => {
    const boardId = boardManager.getSocketBoard(socket.id);
    if (!boardId) {
        return;
    }

    socket
        .to(boardId)
        .emit(
            SocketEvents.CURSOR_MOVE,
            {
                ...operation,
                actor: {
                    id: socket.data.user.userId,
                    name: socket.data.user.userName,
                }
            }
        );

};

const socketHandlers = {
    authHandler,
    connectionHandler,
    disconnectHandler,
    elementCreateHandler,
    elementUpdateHandler,
    elementDeleteHandler,
    elementSelectionHandler,
    cursorMoveHandler,
}

export default socketHandlers;
