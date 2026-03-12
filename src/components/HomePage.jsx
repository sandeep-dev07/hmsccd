import React from "react";
import { useLocation } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Pbody from "./Pbody";
import Footer from "./Footer";

const HomePage = () => {
  const location = useLocation();

  // Pages where sidebar should NOT appear
  const hideSidebarRoutes = ["/login", "/signup"];

  const shouldHideSidebar = hideSidebarRoutes.includes(location.pathname);

  return (
    <div className="container">
      <Header />
      {!shouldHideSidebar && <Sidebar />}
      <Pbody />
      <Footer />
    </div>
  );
};

export default HomePage;
