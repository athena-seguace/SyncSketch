type BaseElement = {
    id: string;
    color: string;
    version: number;
};

type ArrowElement = BaseElement & {
    type: "arrow";
    x: number;
    y: number;
    strokeWidth: number;
};

type RectangleElement = BaseElement & {
    type: "rect";
    x: number;
    y: number;
    width: number;
    height: number;
    strokeWidth: number;
};

type CircleElement = BaseElement & {
    type: "circle";
    x: number;
    y: number;
    radius: number;
    strokeWidth: number;
};

type TextElement = BaseElement & {
    type: "text";
    x: number;
    y: number;
    text: string;
    fontSize: number;
};

export type CanvasElements =
    | ArrowElement
    | RectangleElement
    | CircleElement
    | TextElement;

export type BoardContent = {
    elements: CanvasElements[];
};
