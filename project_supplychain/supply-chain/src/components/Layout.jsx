
import NavBar from "./NavBar";
import Sidebar from "./SideBar";

const Layout = ({ children }) => {

    return (
        <div className="flex flex-col lg:flex-row min-h-screen bg-slate-100">

            <Sidebar />

            <div className="flex-1 min-w-0">

                <NavBar />

                <main className="p-4 sm:p-6">
                    {children}
                </main>

            </div>

        </div>
    );
};

export default Layout;
