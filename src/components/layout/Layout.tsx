import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Layered premium background elements */}
      <div className="fixed inset-0 bg-mesh-gradient pointer-events-none" />
      <div className="fixed inset-0 bg-waves pointer-events-none" />
      <div className="fixed inset-0 bg-geometric opacity-[0.015] pointer-events-none" />
      <div className="fixed inset-0 bg-noise pointer-events-none" />
      
      <Navbar />
      <main className="flex-1 relative">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
