import { useState } from "react";
import { ChartPanel } from "./ChartPanel";
import { SearchBox } from "./SearchBox";

export default function Preview() {
  const [log, setLog] = useState<string[]>([]);
  return (
    <div>
      <SearchBox onSearch={(q) => setLog((l) => [...l, `onSearch("${q}")`])} />
      <ol>{log.map((l, i) => <li key={i}>{l}</li>)}</ol>
      <hr />
      <ChartPanel />
    </div>
  );
}
