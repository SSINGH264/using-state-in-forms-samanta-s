import { useState } from "react";
import "./FeedbackForm.css";

function FeedbackForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    feedback: "",
  });

  // handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

// creating the form & preview

  return (
    <div className="container-form">
      <h2>Feedback Form</h2>
    <form className = "input-form">

      <label>Name:</label>

      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
      />
      <label>Email:</label>

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
        
        <label>Feedback:</label>
        <textarea
          name="feedback"
          value={formData.feedback}
          onChange={handleChange}
          maxLength={200}
        />

        <button type="submit">Submit</button>

      </form>

       <h3>Feedback Preview</h3>
      <p><strong>Name:</strong> {formData.name}</p>
      <p><strong>Email:</strong> {formData.email}</p>
      <p><strong>Feedback:</strong> {formData.feedback}</p>
    </div>
  );
}

export default FeedbackForm;
