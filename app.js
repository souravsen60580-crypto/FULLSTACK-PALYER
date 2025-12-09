import e from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import userRouter from "./routes/user.routes.js";

const app = e();

app.use(cors({
  origin: process.env.CORS_ORIGIN,
  credentials: true
}));

app.use(e.json({ limit: "16kb" }));
app.use(e.urlencoded({ extended: true, limit: "16kb" }));
app.use(e.static("public"));
app.use(cookieParser());

// mount router -- now POST /api/v1/users/register will hit your router
app.use("/api/v1/users", userRouter);

export { app };
