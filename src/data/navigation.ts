export const navigationItems = [
  { href: "/", label: "Overview" },
  { href: "/software", label: "Software" },
  { href: "/architecture", label: "Architecture" },
  { href: "/applications", label: "Applications" },
  { href: "/research", label: "Research" },
  { href: "/about", label: "About" },
] as const;

export function isNavigationActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}
