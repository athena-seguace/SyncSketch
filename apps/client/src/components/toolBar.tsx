"use client";

import { useState } from "react";
import { nanoid } from "nanoid";
import { Square, Circle, Type } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ColorPicker } from "@/components/ui/color-picker";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { CanvasElements } from "@/types/canvas.types";

interface ElementToolBarProps {
    onAddElement: (element: CanvasElements) => void;
}

const ElementToolbar = ({ onAddElement }: ElementToolBarProps) => {
    const [color, setColor] = useState("#78E166");

    function addRectangle() {
        onAddElement({
            id: nanoid(),
            version: 1,
            type: "rect",
            x: 200,
            y: 200,
            width: 200,
            height: 100,
            strokeWidth: 1,
            color,
        });
    }

    function addCircle() {
        onAddElement({
            id: nanoid(),
            version: 1,
            type: "circle",
            x: 300,
            y: 300,
            radius: 50,
            strokeWidth: 1,
            color,
        });
    }

    function addText() {
        onAddElement({
            id: nanoid(),
            version: 1,
            type: "text",
            x: 150,
            y: 150,
            text: "New Text",
            fontSize: 24,
            color,
        });
    }

    const buttonStyle =
        "h-10 w-10 rounded-lg p-0 hover:bg-muted transition-colors";

    return (
        <div className=" fixed bottom-5 left-1/2 -translate-x-1/2 z-5000 flex items-center gap-1 p-2 rounded-xl bg-background/95 backdrop-blur-xl border shadow-[2px_5px_15px_rgb(0,0,0,0.18)]">
            <Button
                variant="ghost"
                className={buttonStyle}
                onClick={addRectangle}
                title="Rectangle"
            >
                <Square size={18} />
            </Button>

            <Button
                variant="ghost"
                className={buttonStyle}
                onClick={addCircle}
                title="Circle"
            >
                <Circle size={18} />
            </Button>

            <Button
                variant="ghost"
                className={buttonStyle}
                onClick={addText}
                title="Text"
            >
                <Type size={18} />
            </Button>

            <div className="mx-1 h-6 w-px bg-border" />

            <Popover>
                <PopoverTrigger asChild>
                    <Button
                        variant="ghost"
                        className={buttonStyle}
                        title="Color"
                    >
                        <span
                            className=" h-5 w-5 rounded-full border shadow-inner "
                            style={{
                                backgroundColor: color,
                            }}
                        />
                    </Button>
                </PopoverTrigger>

                <PopoverContent side="top" className="rounded-xl p-3">
                    <ColorPicker value={color} onChange={setColor} />
                </PopoverContent>
            </Popover>
        </div>
    );
};

export default ElementToolbar;
