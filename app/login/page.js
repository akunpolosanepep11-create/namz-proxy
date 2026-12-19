"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("login");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("Memproses...");

    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { username }
        }
      });

      setMessage(error ? error.message : "Pendaftaran berhasil. Periksa email untuk konfirmasi.");
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      setMessage(error ? error.message : "Login berhasil.");
    }
  }

  return (
    <main style={{ padding: 30, maxWidth: 420, margin: "auto" }}>
      <h1>NAMZ PROXY</h1>
      <h2>{mode === "login" ? "Login" : "Buat Akun"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        {mode === "signup" && (
          <input
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
          />
        )}

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        <button type="submit">
          {mode === "login" ? "Login" : "Daftar"}
        </button>
      </form>

      <button onClick={() => setMode(mode === "login" ? "signup" : "login")}>
        {mode === "login" ? "Buat akun baru" : "Sudah punya akun? Login"}
      </button>

      <p>{message}</p>
    </main>
  );
}
