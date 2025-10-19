import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function Update() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNo: "",
  });

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const api = await axios.get(`http://localhost:5500/userdata/${id}`);
        setFormData(api.data); // ✅ fill formData directly
      } catch (err) {
        console.log(err);
      }
    };
    fetchData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5500/userdata/${id}`, formData);
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="d-flex w-100 vh-100 justify-content-center align-items-center bg-light">
      <div className="w-50 border bg-white shadow px-5 pt-3 pb-5 rounded">
        <h1>Update User</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group mb-2">
            <label htmlFor="name" className="form-label">Name:</label>
            <input
              className="form-control"
              name="name"
              onChange={handleChange}
              value={formData.name}
              required
            />
          </div>

          <div className="form-group mb-2">
            <label htmlFor="email" className="form-label">Email:</label>
            <input
              className="form-control"
              name="email"
              onChange={handleChange}
              value={formData.email}
              type="email"
              required
            />
          </div>

          <div className="form-group mb-3">
            <label htmlFor="phoneNo" className="form-label">Phone Number:</label>
            <input
              className="form-control"
              name="phoneNo"
              onChange={handleChange}
              value={formData.phoneNo}
              required
            />
          </div>

          <button type="submit" className="btn btn-success me-2">
            Update
          </button>
          <Link className="btn btn-danger" to="/">
            Back
          </Link>
        </form>
      </div>
    </div>
  );
}
