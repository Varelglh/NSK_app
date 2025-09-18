import { icon } from "leaflet";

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
    icon: "bx bx-desktop icon nav-icon",
    url: "/liveMonitoring",
  },
  {
    label: "Patrol Schedule",
    icon: "bx bx-calendar icon nav-icon",
    url: "/patrolSchedule",
  },
  {
    label: "Investigation",
    icon: "bx bx-search-alt icon nav-icon",
    url: "/investigation",
  },
  {
    label: "Report",
    icon: "bx bx-file icon nav-icon",
    subItem: [
      { sublabel: "Live Monitoring", link: "/reportLiveMonitoring" },
      { sublabel: "Patrol Schedule", link: "/reportPatrolSchedule" },
      { sublabel: "Investigation", link: "/reportInvestigation" },
    ],
  },
  {
    label: "Master Data",
    icon: "bx bx-data icon nav-icon",
    subItem: [
      { sublabel: "CCTV", link: "/cctv" },
      { sublabel: "Channel", link: "/channel" },
      { sublabel: "User", link: "/user" },
    ],
  },
];

export default SidebarData;
