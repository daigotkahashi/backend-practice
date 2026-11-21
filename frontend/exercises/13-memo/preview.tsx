import { sampleUsers } from "../../shared/users";
import { Dashboard } from "./Dashboard";

export default function Preview() {
  return <Dashboard users={sampleUsers} />;
}
