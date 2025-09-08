const SidebarData = [
  {
    label: "Dashboard",
    icon: "bx bx-tachometer icon nav-icon",
    url: "/dashboard",
    issubMenubadge: true,
    bgcolor: "bg-success",
  },
  {
    label: "Live Monitoring",
    url: "/liveMonitoring",
  },
  {
    label: "Patrol Schedule",
    url: "/patrolSchedule",
  },
  {
    label: "Investigation",
    url: "/investigation",
  },
  {
    label: "Report",
    // icon: "bx bx-envelope icon nav-icon",
    subItem: [
      { sublabel: "Live Monitoring", link: "/reportLiveMonitoring" },
      { sublabel: "Patrol Schedule", link: "/reportPatrolSchedule" },
      { sublabel: "Investigation", link: "/reportInvestigation" },
    ],
  },
  {
    label: "Master Data",
    // icon: "bx bx-envelope icon nav-icon",
    subItem: [
      { sublabel: "CCTV", link: "/cctv" },
      { sublabel: "Channel", link: "/channel" },
      { sublabel: "User", link: "/user" },
    ],
  },
];

export default SidebarData;
