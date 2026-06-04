"use client";

import Canvas from "@/components/canvas";
import { toast } from "sonner";
import CanvasAction from "@/components/canvasAction";
import ElementToolbar from "@/components/toolBar";
import axiosInstance from "@/lib/api";
import { CanvasElements } from "@/types/canvas.types";
import { useState, useEffect } from "react";
import LoadingPage from "@/components/loadingPage";

type BoardResponse = {
    title: string;
    createdAt: Date;
    updatedAt: Date;
};

const BoardClient = ({ boardId }: { boardId: string }) => {
    const [boardData, setBoardData] = useState<BoardResponse | null>(null);
    const [elements, setElements] = useState<CanvasElements[]>([]);
    const [selectedId, setSelectedId] = useState<string | null>(null);

    useEffect(() => {
        loadBoard();
    }, []);

    async function fetchBoard(): Promise<BoardResponse | null> {
        const res = await axiosInstance.get(`/boards/${boardId}`);

        if (res.status === 200) {
            setElements(res.data.board.content.elements);

            return {
                ...res.data.board,
                createdAt: new Date(res.data.board.createdAt),
                updatedAt: new Date(res.data.board.updatedAt),
                content: undefined,
            };
        }

        return null;
    }

    function addElement(element: CanvasElements) {
        setElements((prev) => {
            return [...prev, element];
        });
    }

    async function updateCanvas(): Promise<boolean> {
        const res = await axiosInstance.put(`/boards/${boardId}`, {
            content: {
                elements,
            },
        });

        if (res.status === 200) {
            return true;
        }

        return false;
    }

    async function handleOnSaveCanvas() {
        const success = await updateCanvas();

        if (success) {
            toast.success("Saved canvas.");
            fetchBoard();
        } else {
            toast.error("Failed to save canvas.");
        }
    }

    async function loadBoard() {
        const data = await fetchBoard();

        setBoardData(data);
    }

    if (boardData === null) {
        return <LoadingPage />;
    }

    return (
        <div className="h-screen w-screen">
            <ElementToolbar onAddElement={addElement} />
            <CanvasAction onSaveCanvas={handleOnSaveCanvas} />
            <Canvas
                elements={elements}
                selectedId={selectedId}
                deselectCurrent={() => setSelectedId(null)}
                onSelect={(id) => setSelectedId(id)}
                onElementChange={(updated) => {
                    setElements((prev) =>
                        prev.map((item) =>
                            item.id === updated.id ? updated : item,
                        ),
                    );
                }}
            />
        </div>
    );
};

export default BoardClient;
