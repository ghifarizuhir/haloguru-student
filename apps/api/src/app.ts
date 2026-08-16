import { Hono } from "hono";
import { cors } from "hono/cors";
import type { SupabaseClient } from "@supabase/supabase-js";
import { authMiddleware } from "./middleware/auth.js";
import { errorMiddleware, errorHandler } from "./middleware/error.js";
import { healthRoute } from "./routes/health.js";
import { materiRoute } from "./routes/materi.js";
import type { SupabaseEnv } from "./infrastructure/supabase.js";

export type AppEnv = {
  Bindings: SupabaseEnv;
  Variables: {
    userId: string;
    supabase: SupabaseClient;
  };
};

export const app = new Hono<AppEnv>();

app.use("/api/*", cors());
app.onError(errorHandler);
app.use("/api/*", errorMiddleware);
app.use("/api/*", authMiddleware);

app.route("/health", healthRoute);
app.route("/api/materi", materiRoute);
