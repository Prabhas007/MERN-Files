import { useState } from "react";

export default function FormPractice() {

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
    age: "",
    gender: "",
    interests: [],
    birthDate: "",
  });

  const [errors,setErrors] = useState({})

  const isValidEmail = (email)=>{
    const emailRegex = /^\S+@\S+\.\S+$/;
    return emailRegex.test(email)

  }

  const isValidPhoneNumber = (phoneNumber) =>{
    const phoneRegex = /^\d{10}$/
    return phoneRegex.test(phoneNumber)
  }

  const isValidPassword = (password)=>{
    const symbolRegex = /[!@#$%^&*()<>"{}|<>]/
    const numberRegex = /[0-9]/
    const upperCaseRegex = /[A-z]/
    const lowerCaseRegex = /[a-z]/

    return (
        password.length >=8 &&
        symbolRegex.test(password)&&
        numberRegex.test(password)&&
        upperCaseRegex.test(password)&&
        lowerCaseRegex.test(password)
    )
  }

  const isValidAge = ()=>{
    return parseInt(formData.age)>=18 && parseInt<=100
  }


  const validateForm = ()=>{
    let newErrors = {}
    if(!formData.firstName){
        newErrors.firstName = "First name is required"
    }

    if(!formData.firstName){
        newErrors.lastName = "Last name is required"
    }

    if(!formData.email){
        newErrors.email = "Email is required"
    }else if(!isValidEmail(formData.email)){
        newErrors.email = "Invalid email format"
    }

    if(!formData.phoneNumber){
        newErrors.phoneNumber = "Phone number is required"
    }else if(!isValidPhoneNumber(formData.phoneNumber)){
        newErrors.phoneNumber = "Phone number must be 10 digits"
    }

    if(!formData.password){
        newErrors.password = "Password is required"
    }else if(!isValidPassword(formData.password)){
        newErrors.password = "Password must be atleast 8 characters long and contain oatleast one symbole,one number,one lowercase and one uppercase alphabet "
    }
    
    if(!formData.confirmPassword){
        newErrors.confirmPassword = "Password is required"
    }else if(formData.confirmPassword!==formData.password){
        newErrors.confirmPassword = "Password must Match "
    }

    if(!formData.age){
        newErrors.age = "Age is Required";
    }else if(!isValidAge(formData.age)){
        newErrors.age = "You must have 18 years old and not more than 100 years"
    }

    if(!formData.gender){
        newErrors.gender="Gender is required"
    }

    if(formData.interests.length===0){
        newErrors.interests="Select at least one interest"
    }

    if(!formData.birthDate){
        newErrors.birthDate = "Date of birth is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length===0; //checking whether there is error or not atlest one error is present it will return false
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const isValid = validateForm();
    if(isValid){
        console.log("Form Submitted",formData)
    }else{
        console.log("Form validations are wrong")
    }
    
  };

  const handleChange = (e) => {
    const { name, value } = e.target; // Here name is what you enter in the input tag and that should match with the actual key
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleCheckBoxChange = (e) => {
    const { name, checked } = e.target;
    let updateInterests = [...formData.interests];
    if (checked) {
      updateInterests.push(name);
    } else {
      updateInterests = updateInterests.filter(
        (interest) => interest !== name
      );
    }

    setFormData({
      ...formData,
      interests: updateInterests,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>First Name:</label><br />
      <input
        type="text"
        name="firstName"
        value={formData.firstName}
        placeholder="Enter your First Name"
        onChange={handleChange}
      />
      {errors.firstName && <div className="error"> {errors.firstName}</div>}
      <br />
      <label>Last Name</label><br />
      <input
        type="text"
        name="lastName"  
        value={formData.lastName}
        placeholder="Enter Last Name"
        onChange={handleChange}
      />
      {errors.lastName && <div className="error"> {errors.lastName}</div>}
      <br />
      <label>Email:</label><br />
      <input
        type="email"
        name="email"
        value={formData.email}
        placeholder="Enter Email"
        onChange={handleChange}
      />
      {errors.email && <div className="error"> {errors.email}</div>}
      <br />
      <label>Phone No</label><br />
      <input
        type="text"
        name="phoneNumber"
        value={formData.phoneNumber}
        placeholder="Enter Phone Number"
        onChange={handleChange}
      />
      {errors.phoneNumber && <div className="error"> {errors.phoneNumber}</div>}
      <br />
      <label>Password</label><br />
      <input
        type="password"
        name="password"
        value={formData.password}
        placeholder="Enter Password"
        onChange={handleChange}
      />
      {errors.password && <div className="error"> {errors.password}</div>}
      <br />
      <label>Confirm Password</label><br />
      <input
        type="password"
        name="confirmPassword"
        value={formData.confirmPassword}
        placeholder="Confirm Passord"
        onChange={handleChange}
      />
      {errors.confirmPassword && <div className="error"> {errors.confirmPassword}</div>}
      <br />
      <label>Age:</label><br />
      <input
        name="age"
        type="number"
        placeholder="Enter Age"
        value={formData.age}
        onChange={handleChange}
      />
      {errors.age && <div className="error"> {errors.age}</div>}
      <br />
      <label>Gender:</label><br />
      <select name="gender" value={formData.gender} onChange={handleChange}>
        <option value="male">Male</option>
        <option value="female">Female</option>
        <option value="others">Others</option>
      </select>
      {errors.gender && <div className="error"> {errors.gender}</div>}
      <br />
      <label>Interests</label><br />
      <input type="checkbox" name="coding" value={formData.interests.includes("coding")} onChange={handleCheckBoxChange} /> Coding
      <input type="checkbox" name="sports" value={formData.interests.includes("sports")} onChange={handleCheckBoxChange} />Sports
      <input type="checkbox" name="reading" value={formData.interests.includes("reading ")} onChange={handleCheckBoxChange} />reading<br />
      <label>Date of Birth</label>
      {errors.interests && <div className="error"> {errors.interests}</div>}
      <br />
      <input
        type="date"
        value={formData.birthDate}
        name="birthDate"  
        onChange={handleChange}
      />
      {errors.birthDate && <div className="error"> {errors.birthDate}</div>}
      <br />
      <button type="submit">Submit</button>
    </form>
  );
}
