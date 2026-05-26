import { FiHome, FiUsers, FiFileText, FiUser } from "react-icons/fi";

export const ROLE_CONFIG = {
  admin: {
    menu: [
      {
        name: "Dashboard",
        path: "/admin",
        icon: FiHome,
      },
      {
        name: "Users",
        path: "/users",
        icon: FiUsers,
      },
    ],
  },

  manager: {
    menu: [
      {
        name: "Dashboard",
        path: "/manager",
        icon: FiHome,
      },
      {
        name: "Reports",
        path: "/reports",
        icon: FiFileText,
      },
    ],
  },

  user: {
    menu: [
      {
        name: "Dashboard",
        path: "/user",
        icon: FiHome,
      },
      {
        name: "Profile",
        path: "/profile",
        icon: FiUser,
      },
    ],
  },
};
