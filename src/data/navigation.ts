export const navigationItems = [
  { href: "/", label: { en: "Overview", zh: "概览" } },
  { href: "/software", label: { en: "Software", zh: "软件" } },
  { href: "/architecture", label: { en: "Architecture", zh: "架构" } },
  { href: "/applications", label: { en: "Applications", zh: "应用" } },
  { href: "/research", label: { en: "Research", zh: "研发成果" } },
  { href: "/about", label: { en: "About", zh: "关于" } },
] as const;

export function isNavigationActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}
