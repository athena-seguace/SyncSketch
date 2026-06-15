import type { BoardContent } from "@/modules/board/index.js";
import type { LiveUser } from "./types.js";
import boardServices from "../board/service.js";

class LiveBoard {
    readonly boardId: string;
    private content: BoardContent;
    private dirty: boolean;
    private lastSaved: Date;
    private users: Map<string, LiveUser>;

    constructor(boardId: string, content: BoardContent) {
        this.boardId = boardId;
        this.content = content;
        this.dirty = false;
        this.lastSaved = new Date();
        this.users = new Map<string, LiveUser>();
    }

    addUser(user: LiveUser) {
        this.users.set(user.socketId, user);
    }

    removeUser(socketId: string) {
        this.users.delete(socketId);
    }

    getUser(socketId: string) {
        return this.users.get(socketId);
    }

    getContent() {
        return this.content;
    };

    markDirty() {
        this.dirty = true;
    }

    getConnectedUsers() {
        const uniqueUsers = new Map<string, LiveUser>();

        for (const user of this.users.values()) {
            uniqueUsers.set(user.userId, user);
        }

        return Array.from(uniqueUsers.values()).map((user) => ({
            name: user.userName,
            role: user.userRole,
        }));
    }

    async throttleSaveContent() {
        const now = Date.now();
        if (now - this.lastSaved.getTime() < 1000 * 3 || !this.dirty) {
            return;
        }

        const service = await boardServices.updateCanvasContent("INTERNAL", {
            boardId: this.boardId,
            elements: this.content.elements
        });

        if (service.success) {
            this.dirty = false;
            this.lastSaved = new Date();
        }
    }
}

export default LiveBoard;
