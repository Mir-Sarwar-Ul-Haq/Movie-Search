import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
const Layout = () => {
  return (
    <div className="backdrop-blur-lg bg-blue-200/50 h-auto w-auto font-mono">
      <div className="container mx-auto px-10 ">
        <Navbar />
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
