## ヒント1（クイズ）
判断の順番: ①その部品だけで完結する？→ local ②兄弟で共有する？→ 共通の親へ lifted
③離れた所で何度も使う？→ context ④URL を送ったら再現してほしい？→ url
⑤サーバーが持ち主で、古くなる？→ server（自分の state にコピーすると、更新し忘れの元）

## ヒント2（Context）
```tsx
const AuthContext = createContext<AuthValue | null>(null);
```
`useAuth` では `const value = useContext(AuthContext); if (value === null) throw new Error(...)`。
初期値を null にしておくと「Provider の外」を見分けられます。

## ヒント3（描き直し）
Provider で `value={{ user, login, logout }}` と書くと、Provider が描き直されるたびに新しいオブジェクトになり、
使う側が全部描き直されます。`login` / `logout` を `useCallback`、value を `useMemo(() => ({ user, login, logout }), [user, login, logout])` で包みます。
