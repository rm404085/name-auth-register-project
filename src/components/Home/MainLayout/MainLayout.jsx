import { createContext } from "react";
import { Outlet } from "react-router-dom";

export const authContext = createContext();
const MainLayout = () => {
    return (
        <div>
            <authContext.Provider value = {{name:"Rasel"}}>
            <Outlet></Outlet>
            </authContext.Provider>
        </div>
    );
};

export default MainLayout;