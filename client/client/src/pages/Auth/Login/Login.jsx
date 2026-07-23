import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import Button from "../../../components/Button/Button";
import Input from "../../../components/Input/Input";
import "./Login.css";
import { login as loginApi } from "../../../api/services/auth.service";
import { toast } from "react-toastify";
import { showError, showSucess } from "../../../utils/toast";
import loginImage from "../../../assets/desk-4.jpg";

import { useAuth } from "../../../utils/hooks/auth.hook";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const submitHandler = async (e) => {
    console.log("submitting");
    e.preventDefault();
    try {
      const response = await loginApi(formData);
      login(response.data.user, response.data.token);
      showSucess(response.data.message);
      if (response.data.user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/user/dashboard");
      }
    } catch (err) {
      showError(err.response.data.message);
    }
  };

  return (
    <div className="login-page">
      <div className="login-form-side">
        <div className="login-card">
          <h2>Welcome Back 👋</h2>
          <p>Login to your Support Desk account</p>

          <form onSubmit={submitHandler}>
            <Input
              label="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter Email"
            />

            <Input
              label="Password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter Password"
            />

            <Button text="Login" type="submit" />
          </form>

          <div className="register-link">
            Don't have an account? <Link to="/register">Create Account</Link>
          </div>
        </div>
      </div>

      <div className="login-image-side">
        <img src={loginImage} alt="Support Desk" />
      </div>
    </div>
  );
}

export default Login;
