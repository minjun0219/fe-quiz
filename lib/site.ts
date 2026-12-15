/**
 * fe-quiz가 붙는 경로와 옛 호스트.
 *
 * minjun.kim은 개인 사이트(Custom Domain)와 origin을 같이 쓰고, fe-quiz 워커는
 * zone route `minjun.kim/fe-quiz` · `minjun.kim/fe-quiz/*`로 그 앞에서 먼저
 * 실행된다. 경로·슬래시·robots 같은 하위 앱 규칙의 정본은 minjun.kim repo다.
 *
 * `react-router.config.ts`의 `basename`과 `vite.config.ts`의 `base`도 이 값을
 * 쓴다. `<Link>`·`navigate`는 basename을 알아서 붙이지만 날 `fetch()`·`href`
 * 경로와 밖으로 나가는 절대 URL은 `withBase()`로 붙인다.
 */
export const BASE_PATH = "/fe-quiz";

/** 옛 호스트. 워커 엔트리가 경로째 `https://minjun.kim/fe-quiz/…`로 보낸다. */
export const LEGACY_HOSTS = ["fe-quiz.minjun.dev"];

/** 옛 호스트 요청을 보낼 origin. */
export const CANONICAL_ORIGIN = "https://minjun.kim";

/**
 * 루트 기준 경로 앞에 BASE_PATH를 붙인다. 앱 루트는 끝 슬래시("/fe-quiz/")를
 * 유지한다(minjun.kim 하위 앱 규칙).
 */
export function withBase(path: string): string {
  if (path === "/" || path === "") {
    return `${BASE_PATH}/`;
  }
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}
