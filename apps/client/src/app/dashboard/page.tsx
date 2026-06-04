"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axiosInstance from "@/lib/api";
import useAuth from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    User,
    LogOut,
    MoreVerticalIcon,
    Settings,
    PlusIcon,
} from "lucide-react";

type Board = {
    id: string;
    title: string;
    createdAt: Date;
    updatedAt: Date;
};

const DashboardPage = () => {
    const router = useRouter();
    const { signOut } = useAuth();

    const [boards, setBoards] = useState<Board[]>([]);
    const [selectedBoard, setSelectedBoard] = useState<Board | null>(null);
    const [detailsOpen, setDetailsOpen] = useState(false);
    const [renameOpen, setRenameOpen] = useState(false);
    const [renameValue, setRenameValue] = useState("");
    const [createOpen, setCreateOpen] = useState(false);
    const [newBoardName, setNewBoardName] = useState("");

    useEffect(() => {
        loadBoards();
    }, []);

    async function fetchBoards(): Promise<Board[]> {
        const res = await axiosInstance.get("/boards");

        if (res.status === 200) {
            return res.data.boards.map((board: any) => {
                return {
                    ...board,
                    createdAt: new Date(board.createdAt),
                    updatedAt: new Date(board.updatedAt),
                };
            }) as unknown as Board[];
        }

        return [];
    }

    async function createBoard(title: string): Promise<boolean> {
        const res = await axiosInstance.post("/boards", {
            title,
        });

        if (res.status === 201) {
            return true;
        }

        return false;
    }

    async function renameBoard(id: string, title: string): Promise<boolean> {
        const res = await axiosInstance.patch(`/boards/${id}`, {
            title,
        });

        if (res.status === 200) {
            return true;
        }

        return false;
    }

    async function handleRenameBoard() {
        if (!selectedBoard || !renameValue.trim()) return;

        const success = await renameBoard(selectedBoard.id, renameValue);

        if (success) {
            setRenameOpen(false);
            setRenameValue("");
            loadBoards();
        }
    }

    async function handleCreateBoard() {
        if (!newBoardName.trim()) return;

        const success = await createBoard(newBoardName);

        if (success) {
            setCreateOpen(false);
            setNewBoardName("");
            loadBoards();
        }
    }

    async function loadBoards() {
        const data = await fetchBoards();

        setBoards(data);
    }

    function openBoard(id: string) {
        router.push(`/dashboard/boards/${id}`);
    }

    function showDetails(board: Board) {
        setSelectedBoard(board);
        setDetailsOpen(true);
    }

    function showRename(board: Board) {
        setSelectedBoard(board);
        setRenameValue(board.title);
        setRenameOpen(true);
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-background pb-12">
            <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-slate-100 px-6 py-4 dark:border-slate-800 dark:bg-muted/40">
                <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                    SyncSketch
                </h1>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                            <Settings className="size-6" />
                        </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end">
                        <DropdownMenuItem
                            onClick={() => {
                                router.push("/dashboard/profile");
                            }}
                        >
                            <User className="mr-2 size-4" />
                            Profile
                        </DropdownMenuItem>

                        <DropdownMenuItem
                            onClick={async () => {
                                await signOut();
                            }}
                        >
                            <LogOut className="mr-2 size-4" />
                            Sign Out
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </header>

            <main className="mx-auto max-w-7xl space-y-12 px-6 pt-8">
                <section>
                    <h2 className="mb-4 text-lg font-semibold tracking-tight text-slate-800 dark:text-slate-200">
                        Recent Boards
                    </h2>
                    <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 py-16 dark:border-slate-800 dark:bg-muted/10">
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                            No recent boards to display
                        </p>
                    </div>
                </section>

                <section>
                    <div className="mb-6 flex items-center justify-between">
                        <h2 className="text-lg font-semibold tracking-tight text-slate-800 dark:text-slate-200">
                            Your Boards
                        </h2>
                        <Button
                            onClick={() => setCreateOpen(true)}
                            className="shadow-sm"
                        >
                            <PlusIcon className="mr-2 h-4 w-4" />
                            New Board
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                        {boards.map((board) => (
                            <Card
                                key={board.id}
                                onClick={() => openBoard(board.id)}
                                className="group cursor-pointer border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md dark:border-slate-800 dark:bg-card dark:hover:border-slate-700"
                            >
                                <CardContent className="flex items-start justify-between p-5">
                                    <div className="space-y-1.5">
                                        <h3 className="text-base font-semibold text-slate-900 group-hover:text-primary dark:text-slate-100">
                                            {board.title}
                                        </h3>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">
                                            Updated{" "}
                                            {new Date(
                                                board.updatedAt,
                                            ).toLocaleDateString()}
                                        </p>
                                    </div>

                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 text-slate-400 opacity-0 transition-opacity group-hover:opacity-100 data-[state=open]:opacity-100 hover:text-slate-900 dark:hover:text-slate-100"
                                                onClick={(e) =>
                                                    e.stopPropagation()
                                                }
                                            >
                                                <MoreVerticalIcon className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent
                                            align="end"
                                            className="w-40"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <DropdownMenuItem
                                                onClick={() =>
                                                    showDetails(board)
                                                }
                                            >
                                                Details
                                            </DropdownMenuItem>
                                            <DropdownMenuItem
                                                onClick={() =>
                                                    showRename(board)
                                                }
                                            >
                                                Rename
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>
            </main>

            <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="text-xl">
                            Board Details
                        </DialogTitle>
                    </DialogHeader>
                    {selectedBoard && (
                        <div className="mt-4 rounded-lg border border-slate-100 bg-slate-50 p-4 text-sm dark:border-slate-800 dark:bg-muted/20">
                            <dl className="space-y-4">
                                <div>
                                    <dt className="text-xs font-medium uppercase text-slate-500">
                                        ID
                                    </dt>
                                    <dd className="mt-1 font-mono text-slate-900 dark:text-slate-200">
                                        {selectedBoard.id}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-xs font-medium uppercase text-slate-500">
                                        Title
                                    </dt>
                                    <dd className="mt-1 text-slate-900 dark:text-slate-200">
                                        {selectedBoard.title}
                                    </dd>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <dt className="text-xs font-medium uppercase text-slate-500">
                                            Created
                                        </dt>
                                        <dd className="mt-1 text-slate-900 dark:text-slate-200">
                                            {new Date(
                                                selectedBoard.createdAt,
                                            ).toLocaleDateString()}
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="text-xs font-medium uppercase text-slate-500">
                                            Updated
                                        </dt>
                                        <dd className="mt-1 text-slate-900 dark:text-slate-200">
                                            {new Date(
                                                selectedBoard.updatedAt,
                                            ).toLocaleDateString()}
                                        </dd>
                                    </div>
                                </div>
                            </dl>
                        </div>
                    )}
                </DialogContent>
            </Dialog>

            <Dialog open={renameOpen} onOpenChange={setRenameOpen}>
                <DialogContent className="sm:max-w-sm">
                    <DialogHeader>
                        <DialogTitle>Rename Board</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-6 pt-4">
                        <Input
                            placeholder="Enter new board name..."
                            value={renameValue}
                            onChange={(e) => setRenameValue(e.target.value)}
                            onKeyDown={(e) =>
                                e.key === "Enter" && handleRenameBoard()
                            }
                        />
                        <div className="flex justify-end gap-3">
                            <Button
                                variant="outline"
                                onClick={() => setRenameOpen(false)}
                            >
                                Cancel
                            </Button>
                            <Button onClick={handleRenameBoard}>
                                Save Changes
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            <Dialog open={createOpen} onOpenChange={setCreateOpen}>
                <DialogContent className="sm:max-w-sm">
                    <DialogHeader>
                        <DialogTitle>Create New Board</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-6 pt-4">
                        <Input
                            placeholder="e.g. Q3 Marketing Campaign"
                            value={newBoardName}
                            onChange={(e) => setNewBoardName(e.target.value)}
                            onKeyDown={(e) =>
                                e.key === "Enter" && handleCreateBoard()
                            }
                        />
                        <div className="flex justify-end gap-3">
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setCreateOpen(false);
                                    setNewBoardName("");
                                }}
                            >
                                Cancel
                            </Button>
                            <Button onClick={handleCreateBoard}>
                                Create Board
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default DashboardPage;
