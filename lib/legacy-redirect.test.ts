import { describe, expect, it } from "vitest";
import { legacyRedirect, rootSlash } from "./legacy-redirect";

const req = (url: string, method = "GET") => new Request(url, { method });

describe("legacyRedirect", () => {
  it("옛 호스트 루트는 앱 루트(끝 슬래시)로 301", () => {
    const res = legacyRedirect(req("https://fe-quiz.minjun.dev/"));
    expect(res?.status).toBe(301);
    expect(res?.headers.get("location")).toBe("https://minjun.kim/fe-quiz/");
  });

  it("공유 링크와 쿼리를 그대로 옮긴다", () => {
    const res = legacyRedirect(
      req("https://fe-quiz.minjun.dev/r/abc123?utm=x"),
    );
    expect(res?.headers.get("location")).toBe(
      "https://minjun.kim/fe-quiz/r/abc123?utm=x",
    );
  });

  it("POST는 308로 메서드를 지킨다", () => {
    const res = legacyRedirect(
      req("https://fe-quiz.minjun.dev/api/share", "POST"),
    );
    expect(res?.status).toBe(308);
    expect(res?.headers.get("location")).toBe(
      "https://minjun.kim/fe-quiz/api/share",
    );
  });

  it("새 주소와 프리뷰는 건드리지 않는다", () => {
    expect(legacyRedirect(req("https://minjun.kim/fe-quiz/"))).toBeNull();
    expect(
      legacyRedirect(req("https://abc-fe-quiz.minjun.workers.dev/fe-quiz/")),
    ).toBeNull();
  });
});

describe("rootSlash", () => {
  it("/fe-quiz 는 /fe-quiz/ 로, 쿼리 유지", () => {
    const res = rootSlash(req("https://minjun.kim/fe-quiz?level=normal"));
    expect(res?.status).toBe(301);
    expect(res?.headers.get("location")).toBe(
      "https://minjun.kim/fe-quiz/?level=normal",
    );
  });

  it("그 밖은 null", () => {
    expect(rootSlash(req("https://minjun.kim/fe-quiz/"))).toBeNull();
    expect(rootSlash(req("https://minjun.kim/fe-quiz/play"))).toBeNull();
  });
});
