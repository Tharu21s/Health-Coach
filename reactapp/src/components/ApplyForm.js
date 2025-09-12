import React, { useState } from "react";

function ApplyForm() {
  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    certification: "",
    experience: "",
    phoneNumber: "",
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const validate = () => {
    const errs = {};
    if (!formData.name?.trim()) errs.name = "Name is required";
    if (!formData.specialization?.trim()) errs.specialization = "Specialization is required";
    if (!formData.certification?.trim()) errs.certification = "Certification is required";
    if (!formData.experience?.toString().trim()) errs.experience = "Experience is required";
    if (!formData.phoneNumber?.trim()) errs.phoneNumber = "Phone Number is required";
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    const v = validate();
    if (Object.keys(v).length) {
      setErrors(v);
      return;
    }
    setErrors({});

    // Choose URL: use REACT_APP_API_URL if provided, otherwise relative path.
    const base = process.env.REACT_APP_API_URL || "";
    const url = `${base}/apply`;

    try {
      const payload = {
        name: formData.name,
        specialization: formData.specialization,
        certification: formData.certification,
        // backend expects numeric experience
        experience: Number(formData.experience),
        phoneNumber: formData.phoneNumber,
      };

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setMessage("Application submitted successfully!");
        // reset fields if you want
        setFormData({ name: "", specialization: "", certification: "", experience: "", phoneNumber: "" });
      } else {
        // try to parse backend message if exists
        let text = "Failed to submit application.";
        try {
          const json = await res.json();
          if (json && typeof json === "string") text = json;
          else if (json && json.message) text = json.message;
        } catch (_) {
          // not json
          try {
            const t = await res.text();
            if (t) text = t;
          } catch (_) {}
        }
        setMessage(text || "Failed to submit application.");
      }
    } catch (err) {
      console.error(err);
      setMessage("Failed to submit application.");
    }
  };

  return (
    <div>
      <h2>Apply to Become a Health Coach</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input name="name" value={formData.name} onChange={handleChange} aria-label="Name:" />
          {errors.name && <p>{errors.name}</p>}
        </div>

        <div>
          <label>Specialization:</label>
          <input name="specialization" value={formData.specialization} onChange={handleChange} aria-label="Specialization:" />
          {errors.specialization && <p>{errors.specialization}</p>}
        </div>

        <div>
          <label>Certification:</label>
          <input name="certification" value={formData.certification} onChange={handleChange} aria-label="Certification:" />
          {errors.certification && <p>{errors.certification}</p>}
        </div>

        <div>
          <label>Experience (in years):</label>
          <input name="experience" value={formData.experience} onChange={handleChange} aria-label="Experience (in years):" />
          {errors.experience && <p>{errors.experience}</p>}
        </div>

        <div>
          <label>Phone Number:</label>
          <input name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} aria-label="Phone Number:" />
          {errors.phoneNumber && <p>{errors.phoneNumber}</p>}
        </div>

        <div>
          <button type="submit">Submit Application</button>
        </div>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default ApplyForm;
