export type SignupValues = { email: string; password: string };

type Props = {
  onSubmit: (values: SignupValues) => Promise<void>;
};

export function SignupForm({ onSubmit }: Props) {
  // TODO
  void onSubmit;
  return (
    <form>
      <p>TODO: SignupForm を実装する</p>
    </form>
  );
}
