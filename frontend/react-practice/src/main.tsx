import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./styles.css";

const root = document.getElementById("root");
if (!root) throw new Error("#root が index.html にありません");

// StrictMode は開発中だけ、useEffect を「実行 → 片付け → もう一度実行」する。
// 片付け（AbortController.abort）を書き忘れたバグを早めに見つけるための仕組み。
// Network タブで /users が2回出て1回目が canceled になるのは、これが原因で正常。
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
