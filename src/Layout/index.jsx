import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header/Header";
import React from "react";
import Footer from "./Footer/footer";

export const Layout = () => {
    const location = useLocation();
    const hidePath = ["/login", "/register"];
    const shouldHide = hidePath.includes(location.pathname);

    return (
        <>
            {!shouldHide && <Header />}
            <div className="min-h-screen">
                <Outlet />
            </div>
            {!shouldHide && <Footer />}
        </>
    );
};
