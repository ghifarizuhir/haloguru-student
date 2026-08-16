import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { motion } from "motion/react";

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setError(error.message);
        return;
      }
      navigate("/");
    } catch {
      setError("Gagal masuk. Coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    if (googleLoading) return;
    setGoogleLoading(true);
    try {
      await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: window.location.origin },
      });
    } catch {
      setError("Gagal membuka Google. Coba lagi.");
    } finally {
      setGoogleLoading(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-6"
    >
      <div className="mb-8 text-center">
        <div className="mb-3 inline-block rounded-2xl bg-accent px-3 py-1 font-ui text-xs font-extrabold uppercase tracking-widest text-white shadow-sticker">
          haloguru
        </div>
        <h1 className="font-ui text-2xl font-extrabold">Masuk dulu, yuk!</h1>
        <p className="mt-1 text-sm text-ink-soft">Belajar bareng Sobat, sesukamu.</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <label className="flex flex-col gap-1 text-sm font-semibold">
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-xl border border-line bg-white px-3 py-2.5 font-ui text-ink outline-none focus:border-accent"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-semibold">
          Kata sandi
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-xl border border-line bg-white px-3 py-2.5 font-ui text-ink outline-none focus:border-accent"
          />
        </label>

        {error && <p className="text-sm font-medium text-accent-dark">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="mt-2 rounded-xl bg-accent py-3 font-ui font-extrabold text-white shadow-sticker transition-transform active:translate-y-0.5 disabled:opacity-60"
        >
          {loading ? "Masuk..." : "Masuk"}
        </button>
      </form>

      <div className="my-4 flex items-center gap-3 text-xs font-semibold text-ink-soft">
        <span className="h-px flex-1 bg-line" />
        atau
        <span className="h-px flex-1 bg-line" />
      </div>

      <button
        type="button"
        onClick={handleGoogle}
        disabled={googleLoading}
        className="rounded-xl border border-line bg-white py-3 font-ui font-extrabold text-ink shadow-sticker transition-transform active:translate-y-0.5 disabled:opacity-60"
      >
        {googleLoading ? "Membuka..." : "Masuk dengan Google"}
      </button>
    </motion.div>
  );
}
