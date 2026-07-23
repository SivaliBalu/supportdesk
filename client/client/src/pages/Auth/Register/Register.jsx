import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import Input from "../../../components/Input/Input";
import Button from "../../../components/Button/Button";

import { register } from "../../../api/services/auth.service"; 
import authIllustration from "../../../assets/auth-illustration.png" ; 

import "./Register.css";
import { showError, showSucess } from "../../../utils/toast";

function Register() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      return showError("Please fill all fields");
    }

    if (formData.password !== formData.confirmPassword) {
      return showError("Passwords do not match");
    }

    try {
      setLoading(true);

      const payload = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      };

      const response = await register(payload);

      showSucess(response.data.message);

      navigate("/login");

    } catch (error) {
      showError(
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-form-side">
        <div className="register-card">
          <h2>Create Account 🚀</h2>
          <p>Create your Support Desk account</p>

          <form onSubmit={submitHandler}>
            <Input label="Name" name="name" placeholder="Enter Name" value={formData.name} onChange={handleChange} />
            <Input label="Email" name="email" placeholder="Enter Email" value={formData.email} onChange={handleChange} />
            <Input label="Password" type="password" name="password" placeholder="Enter Password" value={formData.password} onChange={handleChange} />
            <Input label="Confirm Password" type="password" name="confirmPassword" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange} />

            <Button text={loading ? "Creating..." : "Create Account"} type="submit" disabled={loading} />
          </form>

          <div className="login-link">
            Already have an account? <Link to="/login">Login</Link>
          </div>
        </div>
      </div>

      <div className="register-image-side">
        <img src={authIllustration} alt="Support Desk" />
      </div>
    </div>
);
}

export default Register;