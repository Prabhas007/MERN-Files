import { BrowserRouter as Router,Link,Routes,Route,Navigate } from "react-router-dom"
import Read from "./Read"
import Home from "./Home"
import Create from "./Create"
import Update from "./Update"
export default function RoutingCrud(){

    return(
        <Router>
            {/* <nav>
                <Link to=''></Link>
            </nav> */}
            <Routes>
                <Route path='/' element={<Navigate to="/home"/>}/>
                <Route path="/home" element={<Home/>}/><Route/>
                <Route path="/create" element={<Create/>}/>
                <Route path="/update/:id" element={<Update/>}/>
                <Route path="/read/:id" element={<Read/>}/>
            </Routes>
        </Router>
    )
}