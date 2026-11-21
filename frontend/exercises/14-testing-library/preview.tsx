import { TagInput } from "./TagInput";

export default function Preview() {
  return <TagInput max={5} onChange={(tags) => console.log("onChange", tags)} />;
}
