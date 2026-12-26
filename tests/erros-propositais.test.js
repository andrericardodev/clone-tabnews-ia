import { expect, test, vi } from "vitest";

test("usa um mock", () => {
  const naoUsada = 1;
  const mock = vi.fn(() => 200);

  expect(mock()).toBe(200);
});

test("tem um expect que nunca é executado", () => {
  [].forEach((item) => {
    expect(item).toBe(1);
  });
});
