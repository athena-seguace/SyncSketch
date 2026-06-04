import zod from "zod";
import type { ValidatorResolve } from "@/shared/types/index.js";

const validator = <T>(
    schema: zod.ZodSchema<T>,
    input: unknown
): ValidatorResolve<T> => {
    const result = schema.safeParse(input);

    if (result.success) {
        return {
            success: true,
            data: result.data,
        };
    }

    return {
        success: false,
        issues: result.error.issues.map(issue => {
            const path = issue.path.join('.') || 'form';
            return `${path}: ${issue.message}`;
        }),
    };
}

const createValidator = <T>(schema: zod.ZodSchema<T>) => {
    return (input: unknown) => validator(schema, input)
}

const validationSchemas = {
    id: zod
        .uuid(),
    name: zod
        .string()
        .min(2, "Name cannot be smaller than 2 characters.")
        .max(30, "Name cannot be larger than 30 characters."),
    title: zod
        .string()
        .min(1, "Title cannot be empty.")
        .max(120, "Title cannot be larger than 120 characters."),
    email: zod
        .email(),
    password: zod
        .string()
        .min(6, "Password cannot be smaller than 6 characters.")
        .max(30, "Password cannot be larger than 30 characters."),
    boardRole: zod
        .enum(["EDITOR", "VIEWER"]),
    accessDecision: zod
        .enum(["APPROVED", "REJECTED"]),
    limit: zod
        .string()
        .nonempty("Limit is required")
        .transform((val) => Number(val))
        .refine((val) => Number.isInteger(val), {
            message: "Limit must be an integer.",
        })
        .refine((val) => val > 0, {
            message: "Limit must be greater than 0.",
        })
        .refine((val) => val <= 20, {
            message: "Limit must be less than or equal to 20",
        }),
    offset: zod
        .string()
        .nonempty("Offset is required")
        .transform((val) => Number(val))
        .refine((val) => Number.isInteger(val), {
            message: "Offset must be an integer.",
        })
        .refine((val) => val >= 0, {
            message: "Offset must be greater than or equal to 0.",
        }),
}

export default createValidator;
export { validationSchemas };
