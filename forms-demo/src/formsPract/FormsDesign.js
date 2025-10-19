import { useState } from "react"

export default function FormsDesign()
{
    const [formData,setFormData] = useState({
        firstName:"",
    })

    const [errors,setErrors] = useState({})

    const handleChange = (e)=>{
        const {name,value} = e.target

        setFormData({
            ...formData,
            [name]:value,
        });
    }

    const handleSubmit = (e)=>{
        e.preventDefault();
        const isValid = validateForm()
        if(isValid){
            console.log("Form is Validated"+formData)
        }else{
            console.log("Form validations are wrong")
        }
    }

    const validateForm = ()=>{
        let newErrors = {}

        if(!formData.firstName){
            newErrors.firstName = "First name is required"
        }
        setErrors(newErrors)
        return Object.keys(newErrors).length===0
    }


    return(
        <form onSubmit={handleSubmit}>
            This is Forms Design.....<br/>
            <label>First Name</label><br/>
            <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="Enter your First Name"/>
            {errors.firstName && <div className="error">{errors.firstName}</div>}
            <br/>
            
            <button type="submit">Submit</button>
        </form>
    )
}