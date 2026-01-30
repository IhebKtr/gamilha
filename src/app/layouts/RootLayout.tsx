import { Outlet, Link, useLocation } from "react-router";
import { Gamepad2, Trophy, Users, GraduationCap, MessageCircle, Video, CreditCard, User } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export function RootLayout() {
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isActive = (path: string) => {
    return location.pathname.startsWith(path);
  };

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/home" className="flex items-center gap-2 text-xl font-bold text-white">
              <img src="/src/assets/gamelha.png" alt="Gamelha Logo" className="w-15 h-15 text-white" />
              <span className="bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
                Gamilha
              </span>
            </Link>

            <nav className="flex items-center gap-4">
              {/* Navigation links */}
              {[
                { path: "/home", icon: Gamepad2, label: "Home" },
                { path: "/home/tournaments", icon: Trophy, label: "Tournaments" },
                { path: "/home/teams", icon: Users, label: "Teams" },
                { path: "/home/coaching", icon: GraduationCap, label: "Coaching" },
                { path: "/home/social", icon: MessageCircle, label: "Social" },
                { path: "/home/streaming", icon: Video, label: "Streaming" },
                { path: "/home/subscription", icon: CreditCard, label: "Abonnements" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-2 transition-colors text-sm ${
                    isActive(link.path) ? "text-violet-500" : "text-slate-400 hover:text-white"
                  }`}
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </Link>
              ))}

              {/* User Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                >
                  <User className="h-5 w-5" />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-40 bg-slate-800 border border-slate-700 rounded-md shadow-lg z-50">
                    <Link
                      to="/home/profile"
                      className="block px-4 py-2 text-sm text-slate-200 hover:bg-slate-700 hover:text-white"
                    >
                      Profile
                    </Link>
                   <Link
                      to="/"
                      className="block px-4 py-2 text-sm text-slate-200 hover:bg-slate-700 hover:text-white"
                    >
                      Déconnexion
                    </Link>
                  </div>
                )}
              </div>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-slate-400 text-sm">
            © 2026 Gamilha. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
