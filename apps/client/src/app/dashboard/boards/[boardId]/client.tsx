"use client";

import Canvas from "@/components/canvas";
import CanvasAction from "@/components/canvasAction";
import ElementToolbar from "@/components/toolBar";
import ConnectionStatus from "@/components/boardConnection";
import { useEffect, useState } from "react";
import useLiveBoard from "@/hooks/useLiveBoard";
import { useRouter } from "next/navigation";

const BoardClient = ({ boardId }: { boardId: string }) => {
    const router = useRouter();
    const {
        connected,
        canEdit,
        content,
        userId,
        userRole,
        error,
        users,
        handleMouseMove,
        handleElementCreate,
        handleElementUpdate,
        handleElementDelete,
    } = useLiveBoard(boardId);

    const [selectedId, setSelectedId] = useState<string | null>(null);

    useEffect(() => {
        if (error === "BOARD_NOT_FOUND") {
            router.replace("/dashboard/boards/not-found");
        }

        if (error === "ACCESS_FORBIDDEN") {
            router.replace("/dashboard/boards/forbidden");
        }
    }, [error, router]);

    return (
        <div className="h-screen w-screen">
            <ConnectionStatus connected={connected} users={users} />
            <ElementToolbar
                disabled={!canEdit}
                onAddElement={handleElementCreate}
            />
            <CanvasAction role={userRole || "VIEWER"} />
            <Canvas
                userId={userId ?? undefined}
                content={content}
                selectedId={selectedId}
                readOnly={!canEdit}
                deselectCurrent={() => setSelectedId(null)}
                onSelect={(id) => setSelectedId(id)}
                onElementChange={handleElementUpdate}
                onMouseMove={handleMouseMove}
            />
        </div>
    );
};

export default BoardClient;
