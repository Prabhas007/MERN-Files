import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Create() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNo: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`http://localhost:5500/userdata`, formData);
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="d-flex w-100 vh-100 justify-content-center align-items-center bg-light">
      <div className="w-50 border bg-white shadow px-5 pt-3 pb-5 rounded">
        <h1>Add a user</h1>
        <form onSubmit={handleSubmit}>
          <div className="mb-2 form-group">
            <label htmlFor="name" className="form-label">
              Name:
            </label>
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Ex. John Doe"
              onChange={handleChange}
              value={formData.name}
            />
          </div>

          <div className="mb-2 form-group">
            <label htmlFor="email" className="form-label">
              Email:
            </label>
            <input
              className="form-control"
              name="email"
              type="email"
              placeholder="Ex. johndoe@gmail.com"
              onChange={handleChange}
              value={formData.email}
            />
          </div>

          <div className="form-group mb-2">
            <label htmlFor="phoneNo" className="form-label">
              Phone:
            </label>
            <input
              className="form-control"
              name="phoneNo"
              type="text"
              placeholder="Ex. 6307843359"
              onChange={handleChange}
              value={formData.phoneNo}
            />
          </div>

          <button type="submit" className="btn btn-success">
            Submit
          </button>
          <Link to="/" className="btn btn-primary ms-3">
            Back
          </Link>
        </form>
      </div>
    </div>
  );
}
