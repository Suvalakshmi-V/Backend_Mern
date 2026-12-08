
import { Routes, Route, Navigate } from "react-router-dom";

import NavBar from "./components/NavBar";

import Task1 from "./tasks/Task1";
import Task2 from "./tasks/Task2";
import Task3 from "./tasks/Task3"
import Task4 from "./tasks/Task4"
import Task5 from "./tasks/Task5"


const AppContent = () => {

    const { theme } = useTheme();

    return (

        <>
        
        <div className={`min-h-screen ${
            theme === "dark"
                ? "bg-gray-950 text-white"
                : "bg-white text-gray-900"
        }`}>

                <NavBar />

                <main className="p-6">

                    <Routes>

                        <Route path="/" element={<Navigate to="/task1" />} />

                        <Route path="/task1" element={<Task1 />} />

                        <Route path="/task2" element={<Task2 />} />

                        <Route path="/task3" element={<Task3 />} />

                        <Route path="/task4" element={<Task4 />} />

                        <Route path="/task5" element={<Task5 />} />

                        <Route path="*" element={<Navigate to="/task1" />} />

                    </Routes>

                </main>
        </div>

        </>
    );

};
export default AppContent