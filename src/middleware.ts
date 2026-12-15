import createMiddleware from "next-intl/middleware";

import { routing } from "@/i18n/routing";

export default createMiddleware(routing);

export const config = {
  matcher: [
    "/((?!api|_next|_vercel|insights|profile-guide|image-guide|es/profile-guide|es/image-guide|har-trace-viewer|informe-ejemplo|sample-report|.*\\..*).*)",
  ],
};
