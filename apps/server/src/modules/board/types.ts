export type BaseElement = {
    id: string;
    version: number;
};

export type RectangleElement = BaseElement & {
    type: "rect";
    x: number;
    y: number;
    width: number;
    height: number;
    color: string;
    strokeWidth: number;
};

export type CircleElement = BaseElement & {
    type: "circle";
    x: number;
    y: number;
    color: string;
    radius: number;
    strokeWidth: number;
};

export type TextElement = BaseElement & {
    type: "text";
    x: number;
    y: number;
    color: string;
    text: string;
    fontSize: number;
};

export type CanvasElements =
    | RectangleElement
    | CircleElement
    | TextElement;

export type BoardContent = {
    elements: CanvasElements[];
    selection: {
        userId: string;
        userName: string;
        elementId: string;
        locked: boolean;
    }[];
    cursors: {
        userId: string;
        userName: string;
        x: number;
        y: number;
    }[];
};
