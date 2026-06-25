import { useState } from "react";
import {
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiChevronUp,
  FiEdit,
  FiHelpCircle,
  FiLogOut,
} from "react-icons/fi";
import { NavLink, useLocation } from "react-router-dom";
import { appRoutesObj } from "src/app.paths";

interface NavItem {
  label: string;
  icon: JSX.Element;
  path?: string;
  children?: { label: string; path: string }[];
}

const NAV_SECTIONS: { title: string; items: NavItem[] }[] = [
  {
    title: "Maker Actions",
    items: [
      {
        label: "RM Code Update",
        icon: <FiEdit className="w-5 h-5 shrink-0" />,
        path: appRoutesObj.getRmCodeUpdatePagePath(),
      },
    ],
  },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const location = useLocation();

  const toggleGroup = (label: string) => {
    setOpenGroups((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const isActive = (path?: string) =>
    path !== undefined && location.pathname === path;

  return (
    <aside
      className={`relative flex flex-col h-screen bg-primary transition-all duration-300 shrink-0 ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      {/* Header image */}
      <div className="shrink-0 overflow-hidden">
        <img
          src="/assets/images/header.jpg"
          alt="Alinma"
          className="w-full h-[72px] object-contain"
        />
      </div>

      {/* Toggle button */}
      <button
        onClick={() => setCollapsed((c) => !c)}
        className="absolute -right-3 top-[60px] z-10 w-6 h-6 bg-primary-600 border border-primary-400 rounded-full flex items-center justify-center text-white hover:bg-primary-400 transition-colors"
        aria-label="Toggle sidebar"
      >
        {collapsed ? (
          <FiChevronRight className="w-3 h-3" />
        ) : (
          <FiChevronLeft className="w-3 h-3" />
        )}
      </button>

      {/* Nav sections */}
      <nav className="flex-1 overflow-y-auto py-4 px-2">
        {NAV_SECTIONS.map((section) => (
          <div key={section.title} className="mb-4">
            {!collapsed && (
              <p className="text-primary-200 text-xs font-semibold tracking-widest px-3 mb-2">
                {section.title}
              </p>
            )}
            {collapsed && (
              <div className="border-t border-primary-600 mx-2 mb-3" />
            )}

            {section.items.map((item) => {
              const hasChildren = !!item.children?.length;
              const open = openGroups[item.label];
              const active = isActive(item.path);

              return (
                <div key={item.label}>
                  {hasChildren ? (
                    <button
                      onClick={() => toggleGroup(item.label)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors mb-0.5 ${
                        open
                          ? "bg-primary-600 text-white"
                          : "text-primary-200 hover:bg-primary-700 hover:text-white"
                      }`}
                    >
                      {item.icon}
                      {!collapsed && (
                        <>
                          <span className="flex-1 text-left">{item.label}</span>
                          {open ? (
                            <FiChevronUp className="w-4 h-4 shrink-0" />
                          ) : (
                            <FiChevronDown className="w-4 h-4 shrink-0" />
                          )}
                        </>
                      )}
                    </button>
                  ) : item.path ? (
                    <NavLink
                      to={item.path}
                      end={item.path === "/"}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors mb-0.5 ${
                        active
                          ? "bg-primary-600 text-white"
                          : "text-primary-200 hover:bg-primary-700 hover:text-white"
                      }`}
                    >
                      {item.icon}
                      {!collapsed && <span>{item.label}</span>}
                    </NavLink>
                  ) : (
                    <button
                      disabled
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-primary-200 transition-colors mb-0.5"
                    >
                      {item.icon}
                      {!collapsed && <span>{item.label}</span>}
                    </button>
                  )}

                  {/* Sub-items */}
                  {hasChildren && open && !collapsed && (
                    <div className="ml-8 mt-0.5 mb-1 flex flex-col gap-0.5 border-l border-primary-600 pl-3">
                      {(item.children ?? []).map((child) => (
                        <NavLink
                          key={child.path}
                          to={child.path}
                          className={({ isActive: ia }) =>
                            `block px-3 py-2 rounded-lg text-sm transition-colors ${
                              ia
                                ? "bg-primary-600 text-white font-semibold"
                                : "text-primary-200 hover:bg-primary-700 hover:text-white"
                            }`
                          }
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-primary-600 py-3 px-2 flex flex-col gap-0.5">
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-primary-200 hover:bg-primary-700 hover:text-white transition-colors">
          <FiHelpCircle className="w-5 h-5 shrink-0" />
          {!collapsed && <span>Help</span>}
        </button>
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-danger hover:bg-primary-700 transition-colors">
          <FiLogOut className="w-5 h-5 shrink-0" />
          {!collapsed && <span>Logout Account</span>}
        </button>
      </div>
    </aside>
  );
}
