import { useEffect, useState } from "react";
import { UserList } from "./step1/UserList";
import { UserListContainer } from "./step2/UserListContainer";

type Step = "step1" | "step2";

function readStep(): Step {
  return window.location.hash === "#step2" ? "step2" : "step1";
}

export function App() {
  const [step, setStep] = useState<Step>(readStep);

  useEffect(() => {
    const onHash = () => setStep(readStep());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return (
    <main>
      <header>
        <h1>React 実践ドリル</h1>
        <nav aria-label="ステップ">
          <a href="#step1" aria-current={step === "step1" ? "page" : undefined}>
            STEP1 非同期と型
          </a>
          <a href="#step2" aria-current={step === "step2" ? "page" : undefined}>
            STEP2 分割と再描画
          </a>
        </nav>
      </header>
      {/* key を変えると中身が作り直され、useEffect が最初から走る */}
      {step === "step1" ? <UserList key="s1" /> : <UserListContainer key="s2" />}
    </main>
  );
}
