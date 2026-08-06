import { Routes, Route,BrowserRouter } from "react-router-dom";

import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Login from "./Login";
import Dashboardstudent from "./DashboardStudent";
import Dashboardcourse from "./DashboardCourse";
import Mynavbar from "./Mynavbar";
import Dashboardteacher from "./DashboardTeacher";



function App() {
  return (
    <>
    <BrowserRouter>p
      <Mynavbar />

      <Routes>
      <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboardstudent" element={<Dashboardstudent />} />
        <Route path="/dashboardcourse" element={<Dashboardcourse/>} />
        <Route path="/dashboardteacher" element={<Dashboardteacher />} />
      </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;