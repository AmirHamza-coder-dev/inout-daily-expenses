import { Outlet } from "react-router";
import Sidebar from "../Sidebar";
import SummaryBox from "../SummaryBox";
import Dashboard from "../../Pages/Dashboard";


const Layout = () => {
  return (
    <>
    
  <Outlet />
    </>
  );
};

export default Layout;
