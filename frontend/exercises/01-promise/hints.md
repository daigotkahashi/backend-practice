## ヒント1
`new Promise((resolve, reject) => { ... })` の中に、「いつ resolve を呼ぶか」を書きます。
sleep なら「setTimeout が発火した時に resolve を呼ぶ」だけです。

## ヒント2
withTimeout は「2つのうち先に来た方で決まる」競争です。
1つの `new Promise` の中で、(a) タイムアウト用の setTimeout と (b) `promise.then(成功時, 失敗時)` の両方を仕掛けます。
Promise は一度決着すると、後から resolve / reject を呼んでも無視されます。

## ヒント3
```ts
return new Promise((resolve, reject) => {
  const id = setTimeout(() => reject(new TimeoutError(ms)), ms);
  promise.then(
    (value) => { /* タイマーを止めてから resolve */ },
    (error) => { /* タイマーを止めてから reject */ },
  );
});
```
`Promise.race` でも書けますが、その場合タイマーの止め方を工夫する必要があります。
