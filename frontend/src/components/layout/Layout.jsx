import { Outlet, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";

// Shared application chrome. Individual pages render only their own content.
export default function Layout() {
    const { pathname } = useLocation();
    return (
        <div className="app-layout">
            <Navbar />
            <motion.div
                key={pathname}
                className="app-layout__content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
            >
                <Outlet />
            </motion.div>
            <Footer />
        </div>
    );
}
