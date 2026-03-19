import { ChevronLeft, ChevronRight, Clock, LayoutDashboard, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const MENU_ITEMS = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/history', label: 'History', icon: Clock },
];

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside
      className={`bg-white border-r border-gray-100 transition-all duration-300 ease-in-out flex flex-col z-50 h-screen sticky top-0 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* LOGO — matches Donezo header */}
      <div className="h-16 flex items-center px-5 border-b border-gray-100 gap-3 overflow-hidden flex-shrink-0">
        <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-green-800 flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
        {!isCollapsed && (
          <p className="text-gray-900 font-bold text-base tracking-tight leading-none">
            VenueIQ
          </p>
        )}
      </div>

      {/* MENU SECTION */}
      {!isCollapsed && (
        <p className="text-gray-400 text-[10px] font-semibold uppercase tracking-widest px-5 pt-6 pb-2">
          Menu
        </p>
      )}

      {/* NAV ITEMS */}
      <nav className="flex-1 px-3 py-1 space-y-0.5 overflow-y-auto">
        {MENU_ITEMS.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`
                relative w-full flex items-center gap-3 px-3 py-2.5 rounded-xl
                transition-all duration-150 group outline-none text-left
                ${isActive
                  ? 'bg-green-800 text-white'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
                }
              `}
            >
              {/* ACTIVE LEFT BAR — matching Donezo */}
              {isActive && !isCollapsed && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-green-500 rounded-r-full -ml-3" />
              )}

              <item.icon
                className={`w-4 h-4 flex-shrink-0 ${
                  isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-700'
                }`}
              />

              {!isCollapsed && (
                <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>
              )}

              {/* COLLAPSED TOOLTIP */}
              {isCollapsed && (
                <div className="fixed left-20 ml-3 px-3 py-1.5 bg-gray-900 text-white text-xs font-semibold rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-150 shadow-lg whitespace-nowrap z-50">
                  {item.label}
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* GENERAL SECTION */}
      {!isCollapsed && (
        <p className="text-gray-400 text-[10px] font-semibold uppercase tracking-widest px-5 pb-2">
          General
        </p>
      )}

      {/* COLLAPSE TOGGLE */}
      <div className="p-4 border-t border-gray-100 flex-shrink-0">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-full flex items-center justify-center p-2 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-all duration-150 border border-gray-100 group"
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4 group-hover:scale-110 transition-transform" />
          ) : (
            <div className="flex items-center gap-2">
              <ChevronLeft className="w-4 h-4" />
              <span className="text-xs font-medium">Collapse</span>
            </div>
          )}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
