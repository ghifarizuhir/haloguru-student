import { Hono } from "hono";
import { cors } from "hono/cors";
import { authMiddleware } from "./middleware/auth.js";
import { errorMiddleware } from "./middleware/error.js";
import { healthRoute } from "./routes/health.js";

export const app = new Hono();

app.use("/api/*", cors());
app.use("/api/*", authMiddleware);
app.use("/api/*", errorMiddleware);

app.route("/health", healthRoute);

export type AppEnv = {
  Variables: {
    userId?: string;
  };
};
