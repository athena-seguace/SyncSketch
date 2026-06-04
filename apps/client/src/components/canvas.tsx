"use client";

import { Stage, Layer, Rect, Circle, Text } from "react-konva";
import { CanvasElements } from "@/types/canvas.types";

interface CanvasProps {
    elements: CanvasElements[];
    selectedId: string | null;
    deselectCurrent: () => void;
    onSelect: (id: string) => void;
    onElementChange: (element: CanvasElements) => void;
}

const Canvas = ({
    elements,
    selectedId,
    deselectCurrent,
    onSelect,
    onElementChange,
}: CanvasProps) => {
    function updatePosition(id: string, x: number, y: number) {
        const element = elements.find((item) => item.id === id);
        if (!element) return;

        onElementChange({
            ...element,
            x,
            y,
        } as CanvasElements);
    }

    return (
        <>
            <Stage
                width={window.innerWidth}
                height={window.innerHeight}
                onClick={deselectCurrent}
            >
                <Layer>
                    {elements.map((element) => {
                        switch (element.type) {
                            case "rect":
                                return (
                                    <Rect
                                        key={element.id}
                                        x={element.x}
                                        y={element.y}
                                        width={element.width}
                                        height={element.height}
                                        fill={element.color}
                                        draggable
                                        onDragEnd={(e) => {
                                            updatePosition(
                                                element.id,
                                                e.target.x(),
                                                e.target.y(),
                                            );
                                        }}
                                        stroke={
                                            element.id === selectedId
                                                ? "yellow"
                                                : undefined
                                        }
                                        strokeWidth={
                                            element.id === selectedId
                                                ? 2
                                                : undefined
                                        }
                                        onClick={(e) => {
                                            e.cancelBubble = true;
                                            onSelect(element.id);
                                        }}
                                    />
                                );

                            case "circle":
                                return (
                                    <Circle
                                        key={element.id}
                                        x={element.x}
                                        y={element.y}
                                        radius={element.radius}
                                        fill={element.color}
                                        draggable
                                        onDragEnd={(e) => {
                                            updatePosition(
                                                element.id,
                                                e.target.x(),
                                                e.target.y(),
                                            );
                                        }}
                                        stroke={
                                            element.id === selectedId
                                                ? "yellow"
                                                : undefined
                                        }
                                        strokeWidth={
                                            element.id === selectedId
                                                ? 2
                                                : undefined
                                        }
                                        onClick={(e) => {
                                            e.cancelBubble = true;
                                            onSelect(element.id);
                                        }}
                                    />
                                );

                            case "text":
                                return (
                                    <Text
                                        key={element.id}
                                        x={element.x}
                                        y={element.y}
                                        text={element.text}
                                        fontSize={element.fontSize}
                                        fill={element.color}
                                        draggable
                                        onDragEnd={(e) => {
                                            updatePosition(
                                                element.id,
                                                e.target.x(),
                                                e.target.y(),
                                            );
                                        }}
                                        stroke={
                                            element.id === selectedId
                                                ? "yellow"
                                                : undefined
                                        }
                                        strokeWidth={
                                            element.id === selectedId
                                                ? 2
                                                : undefined
                                        }
                                        onClick={(e) => {
                                            e.cancelBubble = true;
                                            onSelect(element.id);
                                        }}
                                    />
                                );
                        }
                    })}
                </Layer>
            </Stage>
        </>
    );
};

export default Canvas;
