import { normalizeBaseUrl } from "./url";

describe("normalizeBaseUrl", () => {
  it.each([
    ["localhost:3000", "http://localhost:3000"],
    [" 127.0.0.1:8080/app ", "http://127.0.0.1:8080/app"],
    ["host.docker.internal:5173", "http://host.docker.internal:5173"],
    ["shop.test", "http://shop.test"],
    ["staging.example.com", "https://staging.example.com"],
    ["http://localhost:3000", "http://localhost:3000"],
    ["https://staging.example.com/", "https://staging.example.com/"],
    ["", ""],
  ])("%s → %s", (input, expected) => {
    expect(normalizeBaseUrl(input)).toBe(expected);
  });
});
