import { createMiddleware } from "hono/factory";

/** Placeholder: real JWT verification lands with the Supabase client in Plan 2. */
export const authMiddleware = createMiddleware(async (c, next) => {
  const auth = c.req.header("Authorization");
  if (!auth?.startsWith("Bearer ")) {
    return c.json({ error: "Tidak terautentikasi." }, 401);
  }
  await next();
});
