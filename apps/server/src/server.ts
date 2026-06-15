import http from "http";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { initializeSocket } from "@/modules/live/socket.js";
import centralRouter from "@/modules/router/index.js";

const app = express();

const server = http.createServer(app);
initializeSocket(server);

app.use(cors({
    origin: [process.env["CLIENT_URL"] ?? "http://localhost:3000"],
    credentials: true
}));

app.disable("x-powered-by");
app.use(cookieParser());
app.use(express.json());
app.use(centralRouter);

const PORT = parseInt(process.env["SERVER_PORT"] ?? "") || 5500;

server.listen(PORT, (error?: Error) => {
    if (!error) {
        console.log(`server is running on port ${PORT}\n`);
        return;
    }

    console.error("server failed to start.");
    console.error(error);
    process.exit(1);
});
