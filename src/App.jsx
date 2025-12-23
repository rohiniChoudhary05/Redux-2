import React from "react";
import Navbar from "./componetns/Navbar";
import AppRouter from "./router/AppRouter";
import { useLocation } from "react-router";

const App = () => {
   let {pathname}  = useLocation()
  return (
    <div>
     {
      pathname ===  "/" ? null :  <Navbar />
     }
      <div>
        <AppRouter/>
      </div>
    </div>
  );
};

export default App;
