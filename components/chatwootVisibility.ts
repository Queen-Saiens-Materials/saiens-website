export function shouldHideChatwoot(pathname: string | null): boolean {
  if (!pathname) return false;

  return pathname === "/jp" || pathname.startsWith("/jp/")
    || pathname === "/visit-us-jp" || pathname.startsWith("/visit-us-jp/")
    || pathname.startsWith("/japan-")
    || pathname === "/concept" || pathname.startsWith("/concept/");
}
