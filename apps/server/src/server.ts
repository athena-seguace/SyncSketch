import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import centralRouter from "@/modules/router/index.js";

const app = express();

app.use(cors({
    origin: [process.env["CLIENT_URL"] ?? "http://localhost:3000"],
    credentials: true
}));

app.disable("x-powered-by");
app.use(cookieParser());
app.use(express.json());
app.use(centralRouter);

const PORT = parseInt(process.env["SERVER_PORT"] ?? "") || 5500;

app.listen(PORT, (error) => {
    if (!error) {
        console.log(`server is running on port ${PORT}\n`);
        return;
    }

    console.log("server failed to start.");
    console.log("exiting...");
    process.exit(1);
})
