interface NavItem {
  href: string;
  title: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    href: "/",
    title: "Dashboard",
  },
  {
    href: "/search",
    title: "Search",
  },
  {
    href: "/watchlist",
    title: "Watchlist",
  },
];

export default NAV_ITEMS;
