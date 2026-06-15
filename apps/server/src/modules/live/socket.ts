import { Server as HttpServer } from "http";
import { Server } from "socket.io";
import socketHandlers from "./handlers.js";
import { SocketEvents, type CursorOperation, type SelectionOperation } from "./types.js";

let io: Server | null = null;

const initializeSocket = (server: HttpServer) => {
    io = new Server(server, {
        cors: {
            origin: "*",
            methods: ["GET", "POST"],
        },
    });

    io.use(socketHandlers.authHandler);
    io.on("connection", (socket) => {
        socketHandlers.connectionHandler(socket);

        socket.on(SocketEvents.ELEMENT_CREATE, (operation: CursorOperation) =>
            socketHandlers.elementCreateHandler(socket, operation)
        );
        socket.on(SocketEvents.ELEMENT_UPDATE, (operation: CursorOperation) =>
            socketHandlers.elementUpdateHandler(socket, operation)
        );
        socket.on(SocketEvents.ELEMENT_DELETE, (operation: CursorOperation) =>
            socketHandlers.elementDeleteHandler(socket, operation)
        );
        socket.on(SocketEvents.ELEMENT_SELECT, (operation: SelectionOperation) =>
            socketHandlers.elementSelectionHandler(socket, operation)
        );
        socket.on(SocketEvents.CURSOR_MOVE, (operation: CursorOperation) =>
            socketHandlers.cursorMoveHandler(socket, operation)
        );

        socket.on("disconnect", () => {
            socketHandlers.disconnectHandler(socket);
        });
    });

    console.log("initialized new socket.io server.");
}

const getIO = (): Server | null => {
    return io;
}

export default getIO;
export { initializeSocket };
