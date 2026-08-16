import { Hono } from "hono";
import { cors } from "hono/cors";
import type { SupabaseClient } from "@supabase/supabase-js";
import { authMiddleware } from "./middleware/auth.js";
import { errorMiddleware, errorHandler } from "./middleware/error.js";
import { healthRoute } from "./routes/health.js";
import { materiRoute } from "./routes/materi.js";
import { asesmenRoute } from "./routes/asesmen.js";
import { masteryRoute } from "./routes/mastery.js";
import { coachRoute } from "./routes/coach.js";
import { profileRoute } from "./routes/profile.js";
import { historyRoute } from "./routes/history.js";
import { createServiceClient, type SupabaseEnv } from "./infrastructure/supabase.js";

export type AppEnv = {
  Bindings: SupabaseEnv;
  Variables: {
    userId: string;
    supabase: SupabaseClient;
    service: SupabaseClient;
  };
};

export const app = new Hono<AppEnv>();

app.use("/api/*", cors());
app.onError(errorHandler);
app.use("/api/*", errorMiddleware);
app.use("/api/*", authMiddleware);
app.use("/api/*", async (c, next) => {
  c.set("service", createServiceClient(c.env));
  await next();
});

app.route("/health", healthRoute);
app.route("/api/materi", materiRoute);
app.route("/api/asesmen", asesmenRoute);
app.route("/api/mastery", masteryRoute);
app.route("/api/coach", coachRoute);
app.route("/api/profile", profileRoute);
app.route("/api/history", historyRoute);
