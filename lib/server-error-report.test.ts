import { describe, expect, it } from "vitest";
import { shouldReportServerError } from "./server-error-report";

// isRouteErrorResponse는 모양으로 판별하므로 같은 필드를 가진 객체로 흉내 낸다.
const routeErrorResponse = (status: number) => ({
  status,
  statusText: "",
  internal: true,
  data: "",
  error: new Error(`status ${status}`),
});

describe("shouldReportServerError", () => {
  it("404·405 route error response는 보내지 않는다", () => {
    expect(shouldReportServerError(routeErrorResponse(404))).toBe(false);
    expect(shouldReportServerError(routeErrorResponse(405))).toBe(false);
  });

  it("5xx route error response는 보낸다", () => {
    expect(shouldReportServerError(routeErrorResponse(500))).toBe(true);
  });

  it("일반 예외와 Error가 아닌 값은 보낸다", () => {
    expect(shouldReportServerError(new Error("boom"))).toBe(true);
    expect(shouldReportServerError("boom")).toBe(true);
    expect(shouldReportServerError({ status: 404 })).toBe(true);
  });
});
