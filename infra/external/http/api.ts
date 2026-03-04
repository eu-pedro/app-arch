import { getCookie } from "cookies-next";
import type { CookiesFn } from "cookies-next/server";
import ky from "ky";

export const api = ky.create({
  prefixUrl: "http://localhost:3000/api",
  timeout: 60000,
  hooks: {
    beforeRequest: [
      async (request) => {
        let cookieStore: CookiesFn | undefined;

        if (typeof window === "undefined") {
          const { cookies: serverCookies } = await import("next/headers");

          cookieStore = serverCookies;
        }

        const token = await getCookie("kadoo.token", {
          cookies: cookieStore,
        });

        if (token) {
          request.headers.set("Authorization", `Bearer ${token}`);
        }
      },
    ],
  },
});
