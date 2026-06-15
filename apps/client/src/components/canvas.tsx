"use client";

import { useEffect, useMemo, useState } from "react";
import {
    Stage,
    Layer,
    Rect,
    Circle,
    Text,
    Group,
    Path,
    Label,
    Tag,
} from "react-konva";

import { BoardContent, CanvasElement } from "@/types/canvas.types";

interface CanvasProps {
    userId?: string;
    content?: BoardContent;
    selectedId: string | null;
    readOnly?: boolean;
    disabled?: boolean;
    deselectCurrent: () => void;
    onSelect: (id: string) => void;
    onMouseMove: (x: number, y: number) => void;
    onElementChange: (element: CanvasElement) => void;
}

const Canvas = ({
    userId,
    content,
    selectedId,
    disabled = false,
    deselectCurrent,
    onSelect,
    onElementChange,
    onMouseMove,
    readOnly,
}: CanvasProps) => {
    const [stageSize, setStageSize] = useState({
        width: 0,
        height: 0,
    });

    useEffect(() => {
        const updateSize = () => {
            setStageSize({
                width: window.innerWidth,
                height: window.innerHeight,
            });
        };

        updateSize();

        window.addEventListener("resize", updateSize);

        return () => {
            window.removeEventListener("resize", updateSize);
        };
    }, []);

    const updatePosition = (id: string, x: number, y: number) => {
        if (disabled || readOnly) return;

        const element = content?.elements.find((item) => item.id === id);

        if (!element) return;

        onElementChange({
            ...element,
            x,
            y,
        });
    };

    const renderedElements = useMemo(() => {
        return content?.elements.map((element) => {
            const selected = element.id === selectedId;

            const commonProps = {
                x: element.x,
                y: element.y,
                draggable: !disabled,
                stroke: selected ? "#facc15" : undefined,
                strokeWidth: selected ? 2 : undefined,
                onClick: (e: any) => {
                    e.cancelBubble = true;

                    if (!disabled) {
                        onSelect(element.id);
                    }
                },
                onDragMove: (e: any) => {
                    updatePosition(element.id, e.target.x(), e.target.y());
                },
                onDragEnd: (e: any) => {
                    updatePosition(element.id, e.target.x(), e.target.y());
                },
            };

            switch (element.type) {
                case "rect":
                    return (
                        <Rect
                            key={element.id}
                            {...commonProps}
                            width={element.width}
                            height={element.height}
                            fill={element.color}
                        />
                    );

                case "circle":
                    return (
                        <Circle
                            key={element.id}
                            {...commonProps}
                            radius={element.radius}
                            fill={element.color}
                        />
                    );

                case "text":
                    return (
                        <Text
                            key={element.id}
                            {...commonProps}
                            text={element.text}
                            fontSize={element.fontSize}
                            fill={element.color}
                        />
                    );

                default:
                    return null;
            }
        });
    }, [content?.elements, selectedId, disabled]);

    const renderCursors = useMemo(() => {
        return content?.cursors?.map((cursor) => {
            if (cursor.userId === userId) return null;

            const color = "#658574";

            return (
                <Group key={cursor.userId} x={cursor.x} y={cursor.y}>
                    <Path
                        data="M0 0 L0 20 L6.5 14 L11 24 L14.5 22.5 L10 13 H20 Z"
                        fill="#fff"
                        stroke={color}
                        strokeWidth={1.5}
                        lineJoin="round"
                        lineCap="round"
                        scaleX={0.8}
                        scaleY={0.8}
                    />
                    <Label x={18} y={-2}>
                        <Tag fill={color} cornerRadius={6} />

                        <Text
                            text={cursor.userName}
                            padding={6}
                            fill="#fff"
                            fontSize={12}
                            fontStyle="600"
                            fontFamily="Inter, sans-serif"
                        />
                    </Label>
                </Group>
            );
        });
    }, [content?.cursors, userId]);

    if (!stageSize.width || !stageSize.height) {
        return null;
    }

    return (
        <div
            className={`h-screen w-screen overflow-hidden ${disabled ? "cursor-default" : "cursor-crosshair"}`}
        >
            <Stage
                width={stageSize.width}
                height={stageSize.height}
                onMouseDown={() => {
                    if (!disabled) {
                        deselectCurrent();
                    }
                }}
                onMouseMove={(e) => {
                    const stage = e.target.getStage();

                    if (!stage) return;

                    const pointerPosition = stage.getPointerPosition();

                    if (!pointerPosition) return;

                    onMouseMove(pointerPosition.x, pointerPosition.y);
                }}
            >
                <Layer>{renderedElements}</Layer>
                <Layer>{renderCursors}</Layer>
            </Stage>
        </div>
    );
};

export default Canvas;
