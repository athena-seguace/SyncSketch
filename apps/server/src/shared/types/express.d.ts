import type { Session } from "./index.ts";

declare module "express-serve-static-core" {
    interface Request {
        session: Session | null;
    }
}
