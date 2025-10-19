import { useEffect } from "react";
import {BrowserRouter as Router,Link,Route,Routes, Navigate} from 'react-router-dom'
import DisplayData from "./DisplayData";
import AddEmployee from "./AddEmployee";
import Achivers from "./Achivers";

export default function FrontEnd(){

    return(
        <Router>
        <nav className="navbar navbar-expand-lg navbar-dark bg-warning d-flex justify-content-start">
            <Link to="/" className="navbar-brand">HR Portal </Link>
            <Link to="/add" className="text-decoration-none text-dark navbar-text">AddEmployee </Link> &nbsp;&nbsp;
            <Link to="/employeeTable" className="text-decoration-none text-dark">ViewEmployees </Link> &nbsp;&nbsp;
            <Link to="/achivers" className="text-decoration-none text-dark">Achivers </Link>
        </nav>
        <br/>
        <Routes>
            <Route path="/" element={<Navigate to="/employeeTable"/>}/>
            <Route path="/add" element={<AddEmployee/>}/>
            <Route path="/employeeTable" element={<DisplayData/>}/>
            <Route path="/achivers" element={<Achivers/>}/>
        </Routes>

    </Router>
    )
}