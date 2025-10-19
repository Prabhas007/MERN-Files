import axios from 'axios';
import { useEffect, useState } from 'react';
import { BASE_URL } from './data';
export default function DisplayData()
{
    const [empData,setEmpData] = useState([])
    useEffect(()=>{
        const data = async()=>{
        try{
            const getData = await axios.get(BASE_URL)
            setEmpData(getData.data)
        }
        catch{
            console.log("No data is logged")
        }
    }
    
    // axios.get(`http://localhost:5500/employees`)
    // .then(function(response){
        //     console.log(response)
        // })
        // .catch(function(error){
            //     console.log(error)
            // })
            data()
    },[])
        
    console.log(empData)
    // const {id,name,age,salary,achievements,image} = item?.data
    const display = empData.map((item) =>{
        return(
            <tr key={item.id} className='border border-danger'>
                <td className='border border-danger'>{item.id}</td>
                <td className='border border-danger'>{item.name}</td>
                <td className='border border-danger'>{item.age}</td>
                <td className='border border-danger'>{item.achievements}</td>
                <td className='border border-danger'>{item.salary}</td>
                {/* <td className='border border-danger'>{item.image}</td> */}
            </tr>
        )
    })

    
    return(
        <div className='div-responsive'>
            <table className='table table-sm table-responsive table-striped'>
                <thead className='table-primary'>
                    <tr className='border border-danger'>
                    <th className='border border-danger'>Id</th>
                    <th className='border border-danger'>Name</th>
                    <th className='border border-danger'>Age</th>
                    <th className='border border-danger'>achievements</th>
                    <th className='border border-danger'>Salary</th>
                    {/* <th className='border border-danger'>Image</th> */}
                </tr>
                </thead>
                <tbody>
                    {display}
                </tbody>
            </table>
        </div>
    )

}