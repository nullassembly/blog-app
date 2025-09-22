import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { AppProvider } from "./AppContext";

const AppLayout = () => {
  return (
    <AppProvider>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-1 w-full max-w-5xl mx-auto mb-16">
          <Outlet />
        </div>
        <Footer />
      </div>
    </AppProvider>
  );
};

export default AppLayout;
