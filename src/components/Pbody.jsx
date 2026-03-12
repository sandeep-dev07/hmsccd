import React from "react";
import { Outlet } from "react-router-dom";

const Pbody = () => {
  return (
    <main className="pbody">
      <div className="pbody-content">
        <Outlet />
      </div>
    </main>
  );
};

export default Pbody;
