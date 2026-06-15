import boardServices from "@/modules/board/service.js"
import LiveBoard from "./board.js";

class BoardManager {
    private boards = new Map<string, LiveBoard>();
    private socketBoardMap = new Map<string, string>();
    private creatingBoards = new Map<string, Promise<LiveBoard | null>>();

    get(boardId: string): LiveBoard | null {
        return this.boards.get(boardId) ?? null;
    }

    async getOrCreate(boardId: string): Promise<LiveBoard | null> {
        const existing = this.boards.get(boardId);

        if (existing) {
            return existing;
        }

        const pending = this.creatingBoards.get(boardId);

        if (pending) {
            return pending;
        }

        const creation = this.createBoard(boardId);

        this.creatingBoards.set(
            boardId,
            creation
        );

        const board = await creation;

        this.creatingBoards.delete(boardId);

        return board;
    }

    private async createBoard(boardId: string): Promise<LiveBoard | null> {
        const service = await boardServices.getCanvasContent("INTERNAL", {
            boardId
        });
        if (!service.success) {
            return null;
        }

        const board = new LiveBoard(boardId, {
            elements: service.data.elements,
            cursors: [],
            selection: [],
        });

        this.boards.set(
            boardId,
            board
        );

        return board;
    }

    values() {
        return this.boards.values();
    }

    add(board: LiveBoard) {
        this.boards.set(
            board.boardId,
            board
        );
    }

    remove(boardId: string) {
        this.boards.delete(boardId);
    }

    attachSocket(socketId: string, boardId: string) {
        this.socketBoardMap.set(
            socketId,
            boardId
        );
    }

    getSocketBoard(socketId: string) {
        return this.socketBoardMap.get(socketId);
    }

    detachSocket(socketId: string) {
        this.socketBoardMap.delete(socketId);
    }
}

const boardManager = new BoardManager();

export default boardManager;
