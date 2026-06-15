"use client";

import { useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";
import axiosInstance, { APIError } from "@/lib/api";
import { BoardAccessRole } from "@/types/core.types";
import { toast } from "sonner";
import {
    CreateElementOperation,
    CursorOperation,
    DeleteElementOperation,
    SelectElementOperation,
    SocketEvents,
    UpdateElementOperation,
} from "@/types/socket";
import { BoardContent, CanvasElement } from "@/types";

type BoardInitData = {
    content: BoardContent;
    userId: string;
    userRole: BoardAccessRole;
};

const useLiveBoard = (boardId: string) => {
    const [error, setError] = useState<
        "BOARD_NOT_FOUND" | "ACCESS_FORBIDDEN" | null
    >(null);
    const [socket, setSocket] = useState<Socket | null>(null);
    const [connected, setConnected] = useState(false);
    const [userId, setUserId] = useState<string | null>(null);
    const [userRole, setUserRole] = useState<BoardAccessRole | null>(null);
    const [content, setContent] = useState<BoardContent>();
    const [users, setUsers] = useState<
        {
            name: string;
            role: BoardAccessRole;
        }[]
    >([]);
    const lastMouseMove = useRef(0);
    const lastElementUpdate = useRef(0);

    useEffect(() => {
        let activeSocket: Socket | null = null;

        const initialize = async () => {
            try {
                const response = await axiosInstance.get(`/boards/${boardId}`);
                const token = response.data.connectionToken;

                activeSocket = io(process.env.NEXT_PUBLIC_SOCKET_URL!, {
                    autoConnect: false,
                    auth: {
                        token,
                    },
                });

                activeSocket.on("connect", () => {
                    setConnected(true);
                });

                activeSocket.on("disconnect", () => {
                    setConnected(false);
                });

                activeSocket.on("connect_error", () => {
                    setConnected(false);
                });

                activeSocket.on(
                    SocketEvents.BOARD_INIT,
                    (data: BoardInitData) => {
                        setContent(data.content);
                        setUserId(data.userId);
                        setUserRole(data.userRole);
                    },
                );

                activeSocket.on(SocketEvents.USERS_UPDATE, (users) => {
                    setUsers(users);
                });

                activeSocket.on(
                    SocketEvents.ELEMENT_CREATE,
                    (operation: CreateElementOperation) => {
                        setContent((prev) => {
                            if (!prev) return prev;

                            if (
                                prev.elements.some(
                                    (element) =>
                                        element.id === operation.element.id,
                                )
                            ) {
                                return prev;
                            }

                            return {
                                ...prev,
                                elements: [...prev.elements, operation.element],
                            };
                        });
                    },
                );

                activeSocket.on(
                    SocketEvents.ELEMENT_UPDATE,
                    (operation: UpdateElementOperation) => {
                        setContent((prev) => {
                            if (!prev) return prev;

                            return {
                                ...prev,
                                elements: prev.elements.map((element) =>
                                    element.id === operation.elementId
                                        ? ({
                                              ...element,
                                              ...operation.patch,
                                              version: operation.elementVersion,
                                          } as CanvasElement)
                                        : element,
                                ),
                            };
                        });
                    },
                );

                activeSocket.on(
                    SocketEvents.ELEMENT_DELETE,
                    (operation: DeleteElementOperation) => {
                        setContent((prev) => {
                            if (!prev) return prev;

                            return {
                                ...prev,
                                elements: prev.elements.filter(
                                    (element) =>
                                        element.id !== operation.elementId,
                                ),
                                selection: prev.selection.filter(
                                    (selection) =>
                                        selection.elementId !==
                                        operation.elementId,
                                ),
                            };
                        });
                    },
                );

                activeSocket.on(
                    SocketEvents.ELEMENT_SELECT,
                    (operation: SelectElementOperation) => {
                        setContent((prev) => {
                            if (!prev) return;

                            return {
                                ...prev,
                                selection: prev.selection.map((selection) => {
                                    if (
                                        selection.userId === operation.actor.id
                                    ) {
                                        selection.elementId =
                                            operation.elementId;
                                        selection.locked = operation.locked;
                                    }

                                    return selection;
                                }),
                            };
                        });
                    },
                );

                activeSocket.on(
                    SocketEvents.CURSOR_MOVE,
                    (operation: CursorOperation) => {
                        setContent((prev) => {
                            if (!prev) return prev;

                            const cursorExists = prev.cursors.some(
                                (cursor) =>
                                    cursor.userId === operation.actor.id,
                            );

                            return {
                                ...prev,
                                cursors: cursorExists
                                    ? prev.cursors.map((cursor) => {
                                          if (
                                              cursor.userId !==
                                              operation.actor.id
                                          ) {
                                              return cursor;
                                          }

                                          return {
                                              ...cursor,
                                              x: operation.x,
                                              y: operation.y,
                                          };
                                      })
                                    : [
                                          ...prev.cursors,
                                          {
                                              userId: operation.actor.id,
                                              userName: operation.actor.name,
                                              x: operation.x,
                                              y: operation.y,
                                          },
                                      ],
                            };
                        });
                    },
                );
                activeSocket.connect();

                setSocket(activeSocket);
            } catch (error: any) {
                if (error instanceof APIError) {
                    switch (error.status) {
                        case 404:
                            setError("BOARD_NOT_FOUND");
                            return;
                        case 403:
                            setError("ACCESS_FORBIDDEN");
                            return;
                    }
                } else {
                    toast.error(`An error occurred.`);
                }
            }
        };

        initialize();

        return () => {
            activeSocket?.off(SocketEvents.ELEMENT_CREATE);
            activeSocket?.off(SocketEvents.ELEMENT_UPDATE);
            activeSocket?.off(SocketEvents.ELEMENT_DELETE);
            activeSocket?.off(SocketEvents.BOARD_INIT);
            activeSocket?.off(SocketEvents.USERS_UPDATE);
            activeSocket?.off(SocketEvents.CURSOR_MOVE);
            activeSocket?.off(SocketEvents.ELEMENT_SELECT);

            activeSocket?.disconnect();
        };
    }, [boardId]);

    const handleMouseMove = (x: number, y: number) => {
        if (!socket) return;

        const now = Date.now();

        if (now - lastMouseMove.current < 50) {
            return;
        }

        lastMouseMove.current = now;

        socket.emit(SocketEvents.CURSOR_MOVE, { type: "cursor:move", x, y });
    };

    const handleElementCreate = (element: CanvasElement) => {
        if (!socket) return;

        socket.emit(SocketEvents.ELEMENT_CREATE, {
            type: "element:create",
            element,
        });
    };

    const handleElementUpdate = (updated: CanvasElement) => {
        if (!socket || !content) return;

        const now = Date.now();

        if (now - lastElementUpdate.current < 50) {
            return;
        }

        lastElementUpdate.current = now;

        const existing = content.elements.find((e) => e.id === updated.id);

        if (!existing) return;

        const patch: Partial<Omit<CanvasElement, "id">> = {};

        for (const key in updated) {
            if (key === "id") continue;

            const typedKey = key as keyof CanvasElement;

            if (existing[typedKey] !== updated[typedKey]) {
                (patch as any)[typedKey] = updated[typedKey];
            }
        }

        if (Object.keys(patch).length === 0) return;

        socket.emit(SocketEvents.ELEMENT_UPDATE, {
            type: "element:update",
            elementId: updated.id,
            elementVersion: existing.version,
            patch,
        });
    };

    const handleElementDelete = (element: CanvasElement) => {
        if (!socket) return;

        socket.emit(SocketEvents.ELEMENT_DELETE, {
            type: "element:delete",
            elementId: element.id,
        });
    };

    return {
        error,
        socket,
        connected,
        userId,
        userRole,
        content,
        users,
        canEdit: connected && (userRole === "OWNER" || userRole === "EDITOR"),
        handleMouseMove,
        handleElementCreate,
        handleElementUpdate,
        handleElementDelete,
    };
};

export default useLiveBoard;
