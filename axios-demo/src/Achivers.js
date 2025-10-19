import axios from "axios"
import { useEffect, useState } from "react"


export default function Achivers()
{
    const [data,setData] = useState([])
    const [errors,setErros] = useState("")
    const url = `http://localhost:5500/employees`

    useEffect(()=>{
        const getData = async ()=>{
            try{
                const fetchData = await axios.get(`${url}`)
                // console.log(fetchData)
                setData(fetchData.data)
                }
                catch(error){
                setErros("Failed to fetch Data....")
                setData("")
            }
        }
            
        getData()
    },[])


    return(
        <div>This is Achivers page......</div>
    )
}