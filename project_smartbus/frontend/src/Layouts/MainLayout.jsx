import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

/**
 * Shared layout shell across all SmartBus portals.
 */
const MainLayout = ({ children }) => {
  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;
