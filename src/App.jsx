import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar/Navbar";
import Dashboard from "./pages/DashBoard";
import Project from "./pages/Project";
import ProjectDetails from "./pages/ProjectDetails";
import Tasks from "./pages/Tasks";
import 'bootstrap/dist/css/bootstrap.min.css';


import "../src/styles/Styles.css"
function App() {
  return(
    <BrowserRouter>
       <Navbar />

        <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/projects" element={<Project />} />
        <Route path="/task" element={<Tasks />} />
        
      </Routes>

    </BrowserRouter>
  );
}

export default App