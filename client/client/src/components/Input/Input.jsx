import { useState } from "react";
import "./Input.css"; 
import { FaEye, FaEyeSlash } from "react-icons/fa";


function Input({ label, type = "text", placeholder, value, onChange, name }) { 

  const [showPassword , setShowPassword] = useState(false) ; 


  const inputType =
    type === "password"
      ? showPassword
        ? "text"
        : "password"
      : type; 



  return (
    <div className="input-group">
      <label>{label}</label>

      <div className="input-wrapper">
        <input
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          name={name}
        />

        {type === "password" && (
            <span
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          )}
      </div>
    </div>
  );
}

export default Input;