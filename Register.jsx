import React, { useState } from "react";
import "./Register.css";

export default function Register({ onSwitch }) {
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Registered as: ${formData.username}`);
    onSwitch(); // switch back to login after register
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <h2>Register</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={formData.username}
            onChange={(e) =>
              setFormData({ ...formData, username: e.target.value })
            }
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            required
          />
          <input
            type="date"
            placeholder="Date of Birth"
            value={formData.DateOfBirth}
            onChange={(e) =>
              setFormData({ ...formData, DateOfBirth: e.target.value })
            }
            required
          />
          <input
            type="text"
            placeholder="Department e.g., CSE, IT, ECE,..."
            value={formData.department}
            onChange={(e) =>
              setFormData({ ...formData, department: e.target.value })
            }
            required
          />
          <input
            type="text"
            placeholder="Year E.g., I, II, III, IV"
            value={formData.year}
            onChange={(e) =>
              setFormData({ ...formData, year: e.target.value })
            }
            required
          />
           
          <button type="submit">REGISTER</button>
        </form>
        <p>
          Already have an account?{" "}
          <button className="link-btn" onClick={onSwitch}>
            Login
          </button>
        </p>
      </div>
    </div>
  );
}
