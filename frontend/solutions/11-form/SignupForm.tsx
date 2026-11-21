import { useId, useRef, useState, type FormEvent } from "react";

export type SignupValues = { email: string; password: string };

type Props = {
  onSubmit: (values: SignupValues) => Promise<void>;
};

type Errors = Partial<Record<keyof SignupValues, string>>;
type SubmitState = { status: "idle" } | { status: "submitting" } | { status: "success" } | { status: "error"; message: string };

function validate(values: SignupValues): Errors {
  const errors: Errors = {};
  if (values.email.trim() === "") errors.email = "メールアドレスを入力してください";
  else if (!values.email.includes("@")) errors.email = "メールアドレスの形式が正しくありません";
  if (values.password.length < 8) errors.password = "パスワードは8文字以上にしてください";
  return errors;
}

export function SignupForm({ onSubmit }: Props) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [submit, setSubmit] = useState<SubmitState>({ status: "idle" });
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const submitting = submit.status === "submitting";

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (submitting) return;
    const values = { email, password };
    const next = validate(values);
    setErrors(next);
    if (next.email) return emailRef.current?.focus();
    if (next.password) return passwordRef.current?.focus();

    setSubmit({ status: "submitting" });
    try {
      await onSubmit(values);
      setSubmit({ status: "success" });
    } catch (error) {
      setSubmit({ status: "error", message: error instanceof Error ? error.message : "送信に失敗しました" });
    }
  }

  const field = (name: keyof SignupValues) => ({
    id: `${id}-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
  });

  return (
    <form noValidate onSubmit={handleSubmit}>
      <div>
        <label htmlFor={`${id}-email`}>メールアドレス</label>
        <input ref={emailRef} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} {...field("email")} />
        {errors.email && <p id={`${id}-email-error`}>{errors.email}</p>}
      </div>
      <div>
        <label htmlFor={`${id}-password`}>パスワード</label>
        <input ref={passwordRef} type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} {...field("password")} />
        {errors.password && <p id={`${id}-password-error`}>{errors.password}</p>}
      </div>
      <button type="submit" disabled={submitting}>{submitting ? "送信中…" : "登録する"}</button>
      {submit.status === "success" && <p role="status">登録しました</p>}
      {submit.status === "error" && <p role="alert">{submit.message}</p>}
    </form>
  );
}
