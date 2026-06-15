import zod from "zod";
import createValidator, { validationSchemas } from "@/shared/validator.js";

const BaseElementSchema = zod.object({
    id: zod.string(),
    version: zod.number().positive()
});

const RectangleElementSchema = BaseElementSchema.extend({
    type: zod.literal("rect"),
    x: zod.number(),
    y: zod.number(),
    width: zod.number(),
    height: zod.number(),
    color: zod.string(),
    strokeWidth: zod.number(),
});

const CircleElementSchema = BaseElementSchema.extend({
    type: zod.literal("circle"),
    x: zod.number(),
    y: zod.number(),
    radius: zod.number(),
    color: zod.string(),
    strokeWidth: zod.number(),
});

const TextElementSchema = BaseElementSchema.extend({
    type: zod.literal("text"),
    x: zod.number(),
    y: zod.number(),
    text: zod.string(),
    color: zod.string(),
    fontSize: zod.number(),
});

const CanvasElementSchema = zod.discriminatedUnion("type", [
    RectangleElementSchema,
    CircleElementSchema,
    TextElementSchema,
]);

const BoardContentSchema = zod.array(CanvasElementSchema);

const boardValidator = {
    get: createValidator(zod.object({
        boardId: validationSchemas.id
    }).strict()),
    getAccessList: createValidator(zod.object({
        boardId: validationSchemas.id
    }).strict()),
    create: createValidator(zod.object({
        title: validationSchemas.title
    }).strict()),
    updateCanvasContent: createValidator(zod.object({
        boardId: validationSchemas.id,
        elements: BoardContentSchema
    }).strict()),
    createAccessRequest: createValidator(zod.object({
        boardId: validationSchemas.id,
        userId: validationSchemas.id,
        roleNeeded: validationSchemas.boardRole,
    }).strict()),
    update: createValidator(zod.object({
        boardId: validationSchemas.id,
        title: validationSchemas.title
    }).strict()),
    updateAccess: createValidator(zod.object({
        boardAccessId: validationSchemas.id,
        newRole: validationSchemas.boardRole,
    }).strict()),
    remove: createValidator(zod.object({
        boardId: validationSchemas.id
    }).strict()),
    removeAccess: createValidator(zod.object({
        boardAccessId: validationSchemas.id,
    }).strict()),
}

export default boardValidator;
