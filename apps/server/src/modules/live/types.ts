import type { Socket } from "socket.io";
import { BoardAccessRole } from "@/generated/prisma/enums.js";
import type { CanvasElements } from "../board/types.js";

export type SocketHandler =
    (socket: Socket, data?: any) => void;

export type SocketMiddleware =
    (socket: Socket, next: (err?: Error) => void) => void;

export type LiveUserRole = "owner" | "editor" | "viewer";

export type LiveUser = {
    socketId: string;
    userId: string;
    userName: string;
    userRole: LiveUserRole;
};

export type SocketTokenPayload = {
    userId: string;
    boardId: string;
    userName: string;
    userRole: BoardAccessRole;
    iat?: number;
    exp?: number;
};

export const SocketEvents = {
    BOARD_JOIN: "board:join",
    BOARD_INIT: "board:init",
    BOARD_LEAVE: "board:leave",

    USERS_UPDATE: "board:users:update",

    ELEMENT_CREATE: "element:create",
    ELEMENT_UPDATE: "element:update",
    ELEMENT_DELETE: "element:delete",
    ELEMENT_SELECT: "element:select",
    CURSOR_MOVE: "cursor:move",

    ERROR: "live:error",
} as const;
export type SocketEvents = typeof SocketEvents[keyof typeof SocketEvents];


export type CreateElementOperation = {
    type: "element:create";
    element: CanvasElements;
}

export type UpdateElementOperation = {
    type: "element:update";
    elementId: string;
    elementVersion: number;
    patch: Partial<Omit<CanvasElements, "id">>
}

export type DeleteElementOperation = {
    type: "element:delete";
    elementId: string;
}

export type SelectionOperation = {
    type: "element:select";
    elementId: string;
    locked: boolean;
}

export type CursorOperation = {
    type: "cursor:move";
    x: number;
    y: number;
}

export type LiveOperation =
    | CreateElementOperation
    | UpdateElementOperation
    | DeleteElementOperation
    | SelectionOperation
    | CursorOperation;
