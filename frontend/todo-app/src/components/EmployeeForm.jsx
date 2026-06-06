import { useState } from "react";
import axios from "axios";

function EmployeeForm() {
  const [formData, setFormData] = useState({
    employee_name: "",
    employee_id: "",
    email: "",
    sector: "",
    address: "",
    salary: "",
  });
   const [emailError, setEmailError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
     if (e.target.name === "email") {
    const regex =
      /^[a-zA-Z0-9._%+-]+@(gmail\.com|yahoo\.com)$/;

    if (
      e.target.value &&
      !regex.test(e.target.value)
    ) {
      setEmailError(
        "Only Gmail and Yahoo emails are allowed"
      );
    } else {
      setEmailError("");
    }
  }
  };

  const calculateProgress = () => {
    let filled = 0;

    if (formData.employee_name) filled++;
    if (formData.employee_id) filled++;
    if (formData.email) filled++;
    if (formData.sector) filled++;
    if (formData.address) filled++;
    if (formData.salary) filled++;

    return Math.round((filled / 6) * 100);
  };

  const progress = calculateProgress();

  const handleSubmit = async (e) => {
    e.preventDefault();
     const emailRegex =
    /^[a-zA-Z0-9._%+-]+@(gmail\.com|yahoo\.com)$/;

  if (!emailRegex.test(formData.email)) {
    alert(
      "Please enter a valid Gmail or Yahoo email address."
    );
    return;
  }

    try {
      await axios.post(
        "http://127.0.0.1:8000/api/employees/",
        {
          ...formData,
          progress: progress,
        }
      );

      alert("Employee Added Successfully!");

      setFormData({
        employee_name: "",
        employee_id: "",
        email: "",
        sector: "",
        address: "",
        salary: "",
      });
     
     

    } catch (error) {
        console.log("FULL ERROR:", error);

  if (error.response) {
    console.log("Response Data:", error.response.data);
    console.log("Status:", error.response.status);
  }

  alert("Error adding employee");
    }
  };

  return (
    <div className="container">
      <h1>Employee Form</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="employee_name"
          placeholder="Employee Name"
          required
          value={formData.employee_name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="employee_id"
          placeholder="Employee ID"
          value={formData.employee_id}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
        />
       
        {emailError && (
            <p style={{ color: "red" }}>
            {emailError}
            </p>
        )}

        <select
          name="sector"
          value={formData.sector}
          onChange={handleChange}
        >
          <option value="">
            Select Sector
          </option>

          <option value="IT">
            IT
          </option>

          <option value="HR">
            HR
          </option>

          <option value="Finance">
            Finance
          </option>

          <option value="Marketing">
            Marketing
          </option>
        </select>

        <textarea
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
        />

        <input
          type="number"
          name="salary"
          placeholder="Salary"
          value={formData.salary}
          onChange={handleChange}
        />

        <label>
          Form Completion: {progress}%
        </label>

        <div className="progress-container">
          <div
            className="progress-bar"
            style={{
              width: `${progress}%`,
            }}
          >
            {progress}%
          </div>
        </div>

        <button type="submit">
          Submit Employee
        </button>

      </form>
    </div>
  );
}

export default EmployeeForm;