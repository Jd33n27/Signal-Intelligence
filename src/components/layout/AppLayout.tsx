import { Link, Outlet, useLocation } from "react-router-dom";
import { Activity, BookOpen } from "lucide-react";

// AppLayout acts as the "Frame" or "Template" for the entire application.
// It contains the parts of the website that stay the same on every page (Navbar and Footer).
export function AppLayout() {
  const location = useLocation();
  const isGuidePage = location.pathname === "/guide";

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black overflow-x-hidden">
      {/* The Navigation Bar at the top of the screen */}
      <nav className="sticky top-0 z-50 border-b border-white/5 bg-black/50 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
              <Activity className="w-5 h-5 text-black" />
            </div>
            <span className="font-bold tracking-tighter text-xl uppercase">
              Signal Intelligence
            </span>
          </div>

          {/* Links to switch between pages without reloading the browser */}
          <div className="flex items-center gap-6">
            {/* We only show the link to the OTHER page to save space on mobile */}
            {isGuidePage ? (
              <Link
                to="/"
                className="text-sm font-medium hover:text-neutral-400 transition-colors flex items-center gap-2"
              >
                <Activity className="w-4 h-4" />
                Dashboard
              </Link>
            ) : (
              <Link
                to="/guide"
                className="text-sm font-medium hover:text-neutral-400 transition-colors flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                Guide
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* The Main Content Area */}
      <main className="container mx-auto px-4 py-8">
        {/*
          <Outlet /> is a placeholder provided by React Router.
          This is where the actual page components (like Dashboard or Guide)
          will be injected based on the current URL.
        */}
        <Outlet />
      </main>

      {/* The Footer at the bottom of the screen */}
      <footer className="border-t border-white/5 py-8 mt-auto">
        <div className="container mx-auto px-4 text-center text-sm text-neutral-500">
          © 2026 Signal Intelligence.
        </div>
      </footer>
    </div>
  );
}
