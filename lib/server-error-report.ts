import { isRouteErrorResponse } from "react-router";

/**
 * 서버 에러를 PostHog로 보낼지 고른다.
 *
 * React Router는 없는 경로(404)나 action 없는 라우트에 보낸 POST(405)도
 * route error response로 만들어 `handleError`에 넘긴다. fe-quiz에서는 이
 * 요청 대부분이 `/.env`, `/.git/config` 같은 스캐너 요청이라, 4xx는 서버 에러가
 * 아닌 정상 응답으로 보고 보내지 않는다. 5xx와 일반 예외는 그대로 보낸다.
 *
 * `cloudflare:workers`를 import하지 않아야 vitest에서 돌릴 수 있어서
 * entry.server에서 분리했다.
 */
export function shouldReportServerError(error: unknown): boolean {
  if (isRouteErrorResponse(error) && error.status < 500) {
    return false;
  }
  return true;
}
