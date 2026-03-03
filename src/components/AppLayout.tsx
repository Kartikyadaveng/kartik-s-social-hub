import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import {
  Home,
  Search,
  PlusSquare,
  MessageCircle,
  User,
  Globe,
  LogOut,
  Flame,
} from "lucide-react";

const navItems = [
  { to: "/", icon: Home, label: "Feed" },
  { to: "/explore", icon: Search, label: "Explore" },
  { to: "/create", icon: PlusSquare, label: "Create" },
  { to: "/messages", icon: MessageCircle, label: "Messages" },
  { to: "/online", icon: Globe, label: "Online" },
];

const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-40 flex h-full w-20 flex-col items-center border-r border-border bg-card py-6 lg:w-64">
        <NavLink to="/" className="mb-10 flex items-center gap-2 px-4">
          <Flame className="h-8 w-8 text-primary" />
          <span className="hidden font-display text-xl font-bold gradient-text lg:block">
            Kartik Zone
          </span>
        </NavLink>

        <nav className="flex flex-1 flex-col gap-2 px-2 w-full">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-4 rounded-lg px-4 py-3 transition-all hover-lift ${
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`
              }
            >
              <Icon className="h-6 w-6 shrink-0" />
              <span className="hidden text-sm font-medium lg:block">{label}</span>
            </NavLink>
          ))}

          <NavLink
            to={`/profile/${user?._id || "me"}`}
            className={({ isActive }) =>
              `flex items-center gap-4 rounded-lg px-4 py-3 transition-all hover-lift ${
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`
            }
          >
            <User className="h-6 w-6 shrink-0" />
            <span className="hidden text-sm font-medium lg:block">Profile</span>
          </NavLink>
        </nav>

        <button
          onClick={() => {
            logout();
            navigate("/login");
          }}
          className="flex items-center gap-4 rounded-lg px-4 py-3 text-muted-foreground transition-all hover:text-accent hover:bg-secondary w-full mx-2"
        >
          <LogOut className="h-6 w-6 shrink-0" />
          <span className="hidden text-sm font-medium lg:block">Logout</span>
        </button>
      </aside>

      {/* Main */}
      <main className="ml-20 flex-1 lg:ml-64">
        <div className="mx-auto max-w-2xl px-4 py-6">{children}</div>
      </main>
    </div>
  );
};

export default AppLayout;
