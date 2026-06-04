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
    Save,
    LayoutDashboard,
    Link,
} from "lucide-react";

interface CanvasActionProps {
    onSaveCanvas: () => void;
}

const CanvasAction = ({ onSaveCanvas }: CanvasActionProps) => {
    const router = useRouter();

    return (
        <div className="fixed top-3 left-3 z-10 flex items-center gap-0.5 rounded-lg border bg-background/95 backdrop-blur-md px-1.5 py-1 shadow-md">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-9 px-3">
                        File
                    </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="start" className="w-48">
                    <DropdownMenuItem onClick={onSaveCanvas}>
                        <Save />
                        Save
                    </DropdownMenuItem>

                    <DropdownMenuItem onClick={() => router.push("/dashboard")}>
                        <LayoutDashboard />
                        Dashboard
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-9 px-3">
                        Access
                    </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="start" className="w-56">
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

            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-9 px-3">
                        Share
                    </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="start" className="w-52">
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
        </div>
    );
};

export default CanvasAction;
