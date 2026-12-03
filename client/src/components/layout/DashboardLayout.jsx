import { useState } from "react";
import { Outlet } from "react-router-dom";

import Header from "./Header";
import Sidebar from "./Sidebar";

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="relative min-h-screen text-zinc-100">
      {/* Ambient workspace backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 df-grid opacity-60" />
        <div className="absolute -top-40 left-[8%] h-[420px] w-[420px] rounded-full bg-[#6a36fb]/20 blur-[140px] animate-df-drift" />
        <div className="absolute -top-24 right-[2%] h-[360px] w-[360px] rounded-full bg-[#907cff]/16 blur-[130px] animate-df-drift [animation-delay:-8s]" />
        <div className="absolute bottom-[-10%] left-[38%] h-[380px] w-[520px] rounded-full bg-[#cb7bff]/8 blur-[150px] animate-df-drift [animation-delay:-15s]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#907cff]/50 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,transparent_45%,rgba(5,5,7,0.75)_100%)]" />
      </div>

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="lg:pl-72">
        <Header onMenuClick={() => setSidebarOpen(true)} />

        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-10 lg:py-9">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
