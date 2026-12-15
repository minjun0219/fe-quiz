import { describe, expect, it } from "vitest";
import { withBase } from "./site";

describe("withBase", () => {
  it("앱 루트는 끝 슬래시", () => {
    expect(withBase("/")).toBe("/fe-quiz/");
  });
  it("하위 경로 앞에 base를 붙인다", () => {
    expect(withBase("/api/share")).toBe("/fe-quiz/api/share");
    expect(withBase("og.png")).toBe("/fe-quiz/og.png");
  });
});
