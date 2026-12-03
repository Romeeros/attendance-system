
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Image from "next/image";
import Link from "next/link";
import styles from "./login.module.css";

const getDashboardPath = (role: string) =>
  role === "owner" ? "/owner/dashboard" :
  role === "admin" ? "/admin/dashboard" : "/dashboard";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function checkSession() {
      const { data: { session } } = await supabase.auth.getSession();

      if (!active) return;
      if (!session?.user) {
        setChecking(false);
        return;
      }

      const { data } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", session.user.id)
        .single();

      if (!active) return;
      if (data?.role) router.replace(getDashboardPath(data.role));
      else setChecking(false);
    }

    checkSession();
    return () => { active = false; };
  }, [router]);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setError("");

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error || !data.user) {
        setError(error?.message || "Gagal login.");
        return;
      }

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", data.user.id)
        .single();

      if (profileError || !profile?.role) {
        await supabase.auth.signOut();
        setError("Profil pengguna tidak ditemukan.");
        return;
      }

      router.replace(getDashboardPath(profile.role));
    } catch {
      setError("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  if (checking) {
    return (
      <main className={styles.loadingPage}>
        <p className={styles.loadingText}>Memeriksa sesi login...</p>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className={styles.card}>

        <div className={styles.heading}>
          <Link href="/">
            <Image src="/svara.png" alt="SVARA" width={150} height={50}
              priority className={styles.logo} />
          </Link>
          <h1 className={styles.title}>
            Welcome Back
          </h1>
          <p className={styles.subtitle}>
            Silakan masuk ke akun SVARA Anda.
          </p>
        </div>

        {error && (
          <div className={styles.error}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className={styles.form}>
          <div>
            <label htmlFor="email" className={styles.label}>
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="email@example.com"
              className={styles.input}
            />
          </div>

          <div>
            <label htmlFor="password" className={styles.label}>
              Password
            </label>
            <div className={styles.passwordField}>
              <input
                id="password"
                type={show ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Masukkan password"
                className={`${styles.input} ${styles.passwordInput}`}
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                className={styles.showPassword}
              >
                {show ? "Sembunyi" : "Lihat"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={styles.submitButton}
          >
            {loading ? "Memproses..." : "Sign In →"}
          </button>
        </form>

        <div className={styles.footer}>
          <Link href="/" className={styles.backLink}>
            ← Kembali ke Homepage
          </Link>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} SVARA INNOVATION
          </p>
        </div>
      </div>
    </main>
  );
}
