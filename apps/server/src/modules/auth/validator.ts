import zod from "zod";
import createValidator, { validationSchemas } from "@/shared/validator.js";

const authValidator = {
    signIn: createValidator(zod.object({
        email: validationSchemas.email,
        password: validationSchemas.password
    }).strict()),
    signUp: createValidator(zod.object({
        name: validationSchemas.name,
        email: validationSchemas.email,
        password: validationSchemas.password
    }).strict()),
};

export default authValidator;

