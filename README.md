# e2e: toEqual passes for ArrayBuffers with different bytes

`server.mjs` answers every request with `wrong file`. The tests in `tests/bytes.e2e.ts` compare that response with `right file, longer`.

```sh
npm install
node server.mjs
```

In a second terminal:

```sh
npx e2e run
```

All three tests should fail. The first one, which uses `toEqual` on the `ArrayBuffer`, passes.
