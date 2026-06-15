"use client";

import { useRouter } from "next/navigation";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
    Users,
    ShieldCheck,
    Share2,
    LayoutDashboard,
    Link,
    LogOut,
    LockKeyhole,
} from "lucide-react";

import { BoardAccessRole } from "@/types/core.types";

interface CanvasActionProps {
    role: BoardAccessRole;
}

const CanvasAction = ({ role }: CanvasActionProps) => {
    const router = useRouter();

    const isOwner = role === "OWNER";

    const disabledAction = (
        <div className="relative group">
            <Button
                variant="ghost"
                className="h-9px-3text-muted-foreground cursor-not-allowed opacity-50"
                disabled
            >
                <LockKeyhole className="mr-2 h-4 w-4" />
                {role === "VIEWER" ? "Access" : "Access"}
            </Button>

            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 hidden whitespace-nowrap rounded-md bg-popover border px-3 py-1.5 text-xs shadow-md group-hover:block">
                Only the owner can manage access
            </div>
        </div>
    );

    return (
        <div className="fixed top-3 left-3 z-20 flex items-center gap-1 rounded-xl border bg-background/90 backdrop-blur-xl px-1.5 py-1.5 shadow-lg">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-9 px-3">
                        File
                    </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="start" className="w-52 rounded-xl">
                    <DropdownMenuItem onClick={() => router.push("/dashboard")}>
                        <LayoutDashboard />
                        Dashboard
                    </DropdownMenuItem>

                    <DropdownMenuItem onClick={() => window.close()}>
                        <LogOut />
                        Exit
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            {isOwner ? (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-9 px-3">
                            Access
                        </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent
                        align="start"
                        className="w-60 rounded-xl"
                    >
                        <DropdownMenuItem>
                            <ShieldCheck />
                            Manage permissions
                        </DropdownMenuItem>

                        <DropdownMenuItem>
                            <Users />
                            View collaborators
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            ) : (
                disabledAction
            )}

            {isOwner ? (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-9 px-3">
                            Share
                        </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent
                        align="start"
                        className="w-56 rounded-xl"
                    >
                        <DropdownMenuItem>
                            <Share2 />
                            Make public
                        </DropdownMenuItem>

                        <DropdownMenuItem>
                            <Link />
                            Copy public link
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            ) : (
                <div className="relative group">
                    <Button
                        variant="ghost"
                        className="h-9 px-3 text-muted-foreground opacity-50 cursor-not-allowed"
                        disabled
                    >
                        <LockKeyhole className="mr-2 h-4 w-4" />
                        Share
                    </Button>

                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 hidden whitespace-nowrap rounded-md bg-popover border px-3 py-1.5 text-xs shadow-md group-hover:block ">
                        Only the owner can share this board
                    </div>
                </div>
            )}
        </div>
    );
};

export default CanvasAction;
