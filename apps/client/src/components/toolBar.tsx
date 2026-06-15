"use client";

import { useState } from "react";
import { nanoid } from "nanoid";
import { Circle, Square, Type } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ColorPicker } from "@/components/ui/color-picker";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { CanvasElement } from "@/types/canvas.types";

interface ElementToolbarProps {
    onAddElement: (element: CanvasElement) => void;
    disabled?: boolean;
}

const ElementToolbar = ({
    onAddElement,
    disabled = false,
}: ElementToolbarProps) => {
    const [color, setColor] = useState("#78E166");

    const addElement = (element: CanvasElement) => {
        if (disabled) return;
        onAddElement(element);
    };

    const createElement = (type: CanvasElement["type"]) => {
        const base = {
            id: nanoid(),
            version: 1,
            color,
        };

        switch (type) {
            case "rect":
                return addElement({
                    ...base,
                    type: "rect",
                    x: 200,
                    y: 200,
                    width: 200,
                    height: 100,
                    strokeWidth: 1,
                });

            case "circle":
                return addElement({
                    ...base,
                    type: "circle",
                    x: 300,
                    y: 300,
                    radius: 50,
                    strokeWidth: 1,
                });

            case "text":
                return addElement({
                    ...base,
                    type: "text",
                    x: 150,
                    y: 150,
                    text: "New Text",
                    fontSize: 24,
                });

            default:
                return;
        }
    };

    const toolbarButton =
        "h-10 w-10 rounded-lg p-0 transition-all hover:bg-muted active:scale-95";

    const tools = [
        {
            label: "Rectangle",
            icon: Square,
            action: () => createElement("rect"),
        },
        {
            label: "Circle",
            icon: Circle,
            action: () => createElement("circle"),
        },
        {
            label: "Text",
            icon: Type,
            action: () => createElement("text"),
        },
    ];

    return (
        <div
            className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-5000 flex items-center gap-1 rounded-2xl border bg-background/90 p-2 shadow-xl backdrop-blur-xl transition-opacity
                ${disabled ? "pointer-events-none opacity-50" : "opacity-100"}
            `}
        >
            {tools.map(({ label, icon: Icon, action }) => (
                <Button
                    key={label}
                    variant="ghost"
                    className={toolbarButton}
                    onClick={action}
                    title={label}
                    disabled={disabled}
                    aria-label={label}
                >
                    <Icon size={18} />
                </Button>
            ))}

            <div className="mx-1 h-6 w-px bg-border" />

            <Popover>
                <PopoverTrigger asChild>
                    <Button
                        variant="ghost"
                        className={toolbarButton}
                        title="Pick color"
                        aria-label="Pick color"
                        disabled={disabled}
                    >
                        <span
                            className="h-5 w-5 rounded-full border shadow-inner"
                            style={{
                                backgroundColor: color,
                            }}
                        />
                    </Button>
                </PopoverTrigger>

                {!disabled && (
                    <PopoverContent
                        side="top"
                        className="rounded-xl p-3 shadow-lg"
                    >
                        <ColorPicker value={color} onChange={setColor} />
                    </PopoverContent>
                )}
            </Popover>
        </div>
    );
};

export default ElementToolbar;
