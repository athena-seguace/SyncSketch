import { PrismaClient } from "@/generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";

if (!process.env["DATABASE_URL"]) {
    throw "ENV_ERROR: Database url not found.";
}

const prisma = new PrismaClient({
    adapter: new PrismaPg({
        connectionString: process.env["DATABASE_URL"]
    })
});

export default prisma;
