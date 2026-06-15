import { CanvasElement, BaseElement } from "./canvas.types";

export const SocketEvents = {
    BOARD_INIT: "board:init",

    USERS_UPDATE: "board:users:update",

    ELEMENT_CREATE: "element:create",
    ELEMENT_UPDATE: "element:update",
    ELEMENT_DELETE: "element:delete",
    ELEMENT_SELECT: "element:select",
    CURSOR_MOVE: "cursor:move",

    ERROR: "live:error",
} as const;
export type SocketEvents = typeof SocketEvents[keyof typeof SocketEvents];

export type OperationActor = {
    id: string;
    name: string;
}

export type CreateElementOperation = {
    actor: OperationActor;
} & {
    type: "element:create";
    element: CanvasElement;
}

export type UpdateElementOperation = {
    actor: OperationActor;
} & {
    type: "element:update";
    elementId: string;
    elementVersion: number;
    patch: Partial<Omit<CanvasElement, "id">>
}

export type DeleteElementOperation = {
    actor: OperationActor;
} & {
    type: "element:delete";
    elementId: string;
}

export type SelectElementOperation = {
    actor: OperationActor;
} & {
    type: "element:select";
    elementId: string;
    locked: boolean;
}

export type CursorOperation = {
    actor: OperationActor;
} & {
    type: "cursor:move";
    x: number;
    y: number;
}

