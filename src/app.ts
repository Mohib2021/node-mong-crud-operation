import express, { Application } from "express";
import cors from "cors";
import userRoutes from "./app/modules/users/users.routes";

const app: Application = express();

// Middleware to parse JSON request bodies
app.use(express.json());

// Middleware to allow cross-origin requests
app.use(cors());

app.use("/api/v1/user", userRoutes);

export default app;
