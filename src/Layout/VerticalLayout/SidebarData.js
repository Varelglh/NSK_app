const SidebarData = [
  {
    label: "Dashboard",
    icon: "bx bx-tachometer icon nav-icon",
    url: "#",
    issubMenubadge: true,
    bgcolor: "bg-success",
    isMainMenu: true,
  },
  {
    label: "Live Monitoring",
    isMainMenu: true,
    // icon: "bx bx-tachometer icon nav-icon",
    // url: "#",
  },
  {
    label: "Patrol Schedule",
    isMainMenu: true,
    // icon: "bx bx-tachometer icon nav-icon",
    // url: "#",
  },
  {
    label: "Investigation",
    isMainMenu: true,
    // icon: "bx bx-tachometer icon nav-icon",
    // url: "#",
  },
  {
    label: "Report",
    // icon: "bx bx-envelope icon nav-icon",
    subItem: [
      { sublabel: "Live Monitoring", link: "#" },
      { sublabel: "Patrol Schedule", link: "#" },
      { sublabel: "Investigation", link: "#" },
    ],
  },
  {
    label: "Master Data",
    // icon: "bx bx-envelope icon nav-icon",
    subItem: [
      { sublabel: "CCTV", link: "#" },
      { sublabel: "Channel", link: "#" },
      { sublabel: "User", link: "#" },
    ],
  },
];

export default SidebarData;
