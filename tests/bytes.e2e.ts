import { expect, test } from 'e2e';

const expected = new TextEncoder().encode('right file, longer').buffer;

test('toEqual on a downloaded ArrayBuffer', async ({ request }) => {
  const response = await request.get('/file');
  expect(await response.arrayBuffer()).toEqual(expected);
});

test('toStrictEqual on a downloaded ArrayBuffer', async ({ request }) => {
  const response = await request.get('/file');
  expect(await response.arrayBuffer()).toStrictEqual(expected);
});

test('toEqual on a Uint8Array', async ({ request }) => {
  const response = await request.get('/file');
  expect(new Uint8Array(await response.arrayBuffer())).toEqual(new Uint8Array(expected));
});
