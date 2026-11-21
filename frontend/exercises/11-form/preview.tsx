import { SignupForm } from "./SignupForm";

// 1秒待って、"fail@example.com" なら失敗する偽物のサーバー
async function fakeServer(values: { email: string }) {
  await new Promise((r) => setTimeout(r, 1000));
  if (values.email === "fail@example.com") throw new Error("このメールアドレスは登録済みです");
}

export default function Preview() {
  return <SignupForm onSubmit={fakeServer} />;
}
