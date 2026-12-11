import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";

// Shared application chrome. Individual pages render only their own content.
export default function Layout() {
    return (
        <div className="app-layout">
            <Navbar />
            <div className="app-layout__content">
                <Outlet />
            </div>
            <Footer />
        </div>
    );
}
