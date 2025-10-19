import axios from "axios"
import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"

export default function Read()
{

    const [readId,setReadId] = useState([])
    const {id} =useParams()

    // useEffect(() => {
    //     const fetchData = async () => {
    //         try {
    //         const api = await axios.get(`http://localhost:5500/userdata/` + id);
    //         setReadId(api.data);
    //         console.log(api.data);
    //         } catch (err) {
    //         console.log(err);
    //         }
    //     };
    // fetchData();
    // }, []);

    useEffect(()=>{
        const fetchData =async ()=>{
           try{
             const api = await axios.get(`http://localhost:5500/userdata/`+id)
             setReadId(api.data)
           }catch(err){
            console.log(err)
           }
        }
        fetchData()
    },[])


    return(
        <div className="d-flex w-100 justify-content-center align-items-center bg-light">
            <div className=" w-50 border bg-white shadow px-5 pt-3 pb-5 rounded">
                <h3>Details of User</h3>
                <div className="mb-2">
                    <strong>Name: {readId.name}</strong>
                </div>
                <div className="mb-2">
                    <strong>Email: {readId.email}</strong>
                </div>
                <div className="mb-2">
                    <strong>Phone: {readId.phoneNo}</strong>
                </div>
                <div>
                    <Link to={`/update/${id}`} className="btn btn-primary me-2">Edit</Link>
                    <Link to={'/'} className="btn btn-danger me-2">Back</Link>
                </div>
            </div>
        </div>
    )
}