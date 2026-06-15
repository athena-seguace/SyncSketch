"use client";

import { useMemo, useState } from "react";
import { BoardAccessRole } from "@/types/core.types";
import { ChevronDown } from "lucide-react";

interface BoardConnectionStatusProps {
    connected: boolean;
    users: {
        name: string;
        role: BoardAccessRole;
    }[];
}

const roleOrder: Record<BoardAccessRole, number> = {
    OWNER: 0,
    EDITOR: 1,
    VIEWER: 2,
};

const BoardConnectionStatus = ({
    connected,
    users,
}: BoardConnectionStatusProps) => {
    const [expanded, setExpanded] = useState(false);

    const sortedUsers = useMemo(() => {
        return [...users].sort((a, b) => roleOrder[a.role] - roleOrder[b.role]);
    }, [users]);

    return (
        <div className="fixed top-3 right-3 z-20">
            <button
                onClick={() => setExpanded((prev) => !prev)}
                className="rounded-lg border bg-background/95 px-3 py-2 shadow-md flex items-center gap-2 text-sm hover:bg-muted transition"
            >
                <span
                    className={`h-2.5 w-2.5 rounded-full ${
                        connected ? "bg-green-500" : "bg-red-500"
                    }`}
                />

                <span>{connected ? "Connected" : "Disconnected"}</span>

                <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                        expanded ? "rotate-180" : ""
                    }`}
                />
            </button>

            {expanded && (
                <div className="absolute right-0 mt-2 w-80 rounded-lg border bg-background/95 shadow-lg p-3">
                    <div className="mb-3 text-sm font-medium text-muted-foreground">
                        Connected Users
                    </div>

                    {sortedUsers.length === 0 ? (
                        <div className="text-sm text-muted-foreground">
                            No users connected
                        </div>
                    ) : (
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b text-xs text-muted-foreground">
                                    <th className="text-left py-2 font-medium">
                                        Name
                                    </th>
                                    <th className="text-right py-2 font-medium">
                                        Role
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {sortedUsers.map((user, index) => (
                                    <tr
                                        key={`${user.name}-${index}`}
                                        className="border-b last:border-0"
                                    >
                                        <td className="py-2 max-w-37.5 truncate">
                                            {user.name}
                                        </td>

                                        <td className="py-2 text-right">
                                            <span
                                                className={`inline-flex rounded-full px-2 py-0.5 text-xs
                                                ${
                                                    user.role === "OWNER"
                                                        ? "bg-yellow-500/20 text-yellow-600"
                                                        : user.role === "EDITOR"
                                                          ? "bg-blue-500/20 text-blue-600"
                                                          : "bg-gray-500/20 text-gray-600"
                                                }
                                            `}
                                            >
                                                {user.role}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}
        </div>
    );
};

export default BoardConnectionStatus;
