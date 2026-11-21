import { useState } from "react";
import { AuthProvider, useAuth } from "./auth";

function Header() {
  const { user, logout } = useAuth();
  return (
    <header style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <strong>ヘッダー</strong>
      {user ? (
        <>
          <span>{user.name} さん</span>
          <button onClick={logout}>ログアウト</button>
        </>
      ) : (
        <span>未ログイン</span>
      )}
    </header>
  );
}

function LoginBox() {
  const { user, login } = useAuth();
  const [name, setName] = useState("");
  if (user) return <p>マイページ: ようこそ {user.name} さん</p>;
  return (
    <form onSubmit={(e) => { e.preventDefault(); if (name) login(name); }}>
      <label>名前 <input value={name} onChange={(e) => setName(e.target.value)} /></label>
      <button>ログイン</button>
    </form>
  );
}

export default function Preview() {
  return (
    <AuthProvider>
      <Header />
      <hr />
      <LoginBox />
    </AuthProvider>
  );
}
