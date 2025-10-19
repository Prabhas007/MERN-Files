import axios from "axios"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

export default function Home(){
    const [data,setData] = useState([])
    const [error,setError] = useState("")
    
    useEffect(()=>{
        const fetchData = async ()=>{
            try{
                const api = await axios.get(`http://localhost:5500/userdata`)
                console.log(api.data)
                setData(api.data)
            }
            catch(error){
                // console.log("No data Found")
                setError(error.message)
                console.log(error.message)
            }
        }
        fetchData()
    },[])
    const dispalyTableData = data.map((item)=>{
        return(<tr key={item.id}>
            <td>{item.id}</td>
            <td>{item.name}</td>
            <td>{item.email}</td>
            <td>{item.phoneNo}</td>
            <td>
                <Link to={`/read/${item.id}`} className="btn btn-info btn-sm me-2">Read</Link>
                <Link className="btn btn-primary btn-sm me-2" to={`/update/${item.id}`}>Edit</Link>
                <Link className="btn btn-danger btn-sm">Delete</Link>
            </td>
        </tr>)
    })
    return(
       <div className="d-flex flex-column justify-content-center align-items-center bg-light vh-100">
            <h1>List of Users</h1>
            <div className="w-75 rounded bg-white border p-4">
                <div className="d-flex justify-content-end mb-2">
                    <Link to="/create" className="btn btn-success">Add+</Link>
                 </div>
                {error ? < div className="text-danger">{error}</div>:""}
                <table className="table border table-striped">
                    <thead>
                       <tr>
                         <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Action</th>
                       </tr>
                    </thead>
                    <tbody>
                        {dispalyTableData}
                    </tbody>
                </table>
            </div>
       </div>
    )
}