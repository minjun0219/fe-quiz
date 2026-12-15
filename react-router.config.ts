import type { Config } from "@react-router/dev/config";
import { BASE_PATH } from "./lib/site";

export default {
  ssr: true,
  // minjun.kim/fe-quiz/ 아래에서 서빙한다(lib/site.ts). Vite `base`로 시작해야 해서 끝 슬래시를 붙인다.
  basename: `${BASE_PATH}/`,
} satisfies Config;
