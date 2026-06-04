export type BaseElement = {
    id: string;
    color: string;
};

export type ArrowElement = BaseElement & {
    type: "arrow";
    x: number;
    y: number;
    strokeWidth: number;
};

export type RectangleElement = BaseElement & {
    type: "rect";
    x: number;
    y: number;
    width: number;
    height: number;
    strokeWidth: number;
};

export type CircleElement = BaseElement & {
    type: "circle";
    x: number;
    y: number;
    radius: number;
    strokeWidth: number;
};


export type TextElement = BaseElement & {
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
