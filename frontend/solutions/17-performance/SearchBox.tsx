import { useEffect, useId, useMemo, useRef, useState } from "react";
import { debounce } from "./debounce";

export function SearchBox({ onSearch }: { onSearch: (query: string) => void }) {
  const id = useId();
  const [text, setText] = useState("");
  const onSearchRef = useRef(onSearch);
  useEffect(() => {
    onSearchRef.current = onSearch;
  });

  // 1回だけ作る。作り直すと前のタイマーを見失う
  const debouncedSearch = useMemo(() => debounce((q: string) => onSearchRef.current(q), 300), []);
  useEffect(() => () => debouncedSearch.cancel(), [debouncedSearch]);

  return (
    <div>
      <label htmlFor={id}>検索</label>
      <input
        id={id}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          debouncedSearch(e.target.value);
        }}
      />
    </div>
  );
}
