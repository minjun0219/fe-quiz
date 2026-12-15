import { BASE_PATH, CANONICAL_ORIGIN, LEGACY_HOSTS, withBase } from "./site";

/**
 * 옛 호스트(fe-quiz.minjun.dev)로 온 요청을 `https://minjun.kim/fe-quiz/…`로
 * 보낸다. 경로와 쿼리는 그대로 옮긴다 — 이미 퍼진 공유 링크(`/r/:slug`)가
 * 같은 결과 페이지로 간다. 옛 호스트가 아니면 null.
 *
 * GET/HEAD는 301, 그 밖(`POST /api/*`)은 메서드와 본문을 지키는 308이다.
 * 사이트가 또 옮겨도 낡은 캐시가 방문자를 가두지 않게 캐시는 한 시간으로 묶는다
 * (ogpeek과 같은 방식).
 */
export function legacyRedirect(request: Request): Response | null {
  const url = new URL(request.url);
  if (!LEGACY_HOSTS.includes(url.hostname)) {
    return null;
  }
  const path =
    url.pathname === BASE_PATH || url.pathname.startsWith(`${BASE_PATH}/`)
      ? url.pathname
      : withBase(url.pathname);
  const safe = request.method === "GET" || request.method === "HEAD";
  return new Response(null, {
    status: safe ? 301 : 308,
    headers: {
      location: `${CANONICAL_ORIGIN}${path}${url.search}`,
      "cache-control": "max-age=3600",
    },
  });
}

/**
 * 슬래시 없는 앱 루트(`/fe-quiz`)를 정식 주소 `/fe-quiz/`로 보낸다. 쿼리는
 * 유지한다. 그 밖은 null.
 */
export function rootSlash(request: Request): Response | null {
  const url = new URL(request.url);
  if (url.pathname !== BASE_PATH) {
    return null;
  }
  url.pathname = `${BASE_PATH}/`;
  return new Response(null, {
    status: request.method === "GET" || request.method === "HEAD" ? 301 : 308,
    headers: { location: url.toString() },
  });
}
