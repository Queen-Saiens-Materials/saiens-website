import { describe, expect, it } from "vitest";
import { shouldHideChatwoot } from "./chatwootVisibility";

describe("Chatwoot route visibility", () => {
  it.each(["/jp", "/jp/news", "/visit-us-jp", "/visit-us-jp/details", "/japan-guarantees-and-warranties", "/concept", "/concept/story"])(
    "hides on %s",
    (path) => expect(shouldHideChatwoot(path)).toBe(true),
  );

  it.each(["/", "/visit-us", "/news", "/japanese", "/jpxxx", "/visit-us-jpxxx", "/conceptual", null])(
    "stays available on %s",
    (path) => expect(shouldHideChatwoot(path)).toBe(false),
  );
});
