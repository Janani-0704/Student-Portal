import { useState } from "react";
import axios from "axios";

function Enroll() {
  const [formData, setFormData] = useState({
    name: "",email: "",mobile_number: "",address: "",city: "",gender: "",candidate_occupation: "",candidate_education_qualification: "",
    degree: "",course: "",year_of_passing: "",college_name: "",course_interested: "",source_of_reference: ""});

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleEnroll = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5001/enroll", formData); // backend API
      alert("✅ Enrollment successful!");
      setFormData({name: "",email: "",mobile_number: "",address: "",city: "",gender: "",candidate_occupation: "",
        candidate_education_qualification: "",degree: "",course: "",year_of_passing: "",college_name: "",course_interested: "",
        source_of_reference: ""});
    } 
    catch (err) {
      console.error(err);
      alert("❌ Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-100">
      <div className="w-full max-w-3xl bg-white shadow-lg rounded-2xl p-6 md:p-10">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-blue-800 mb-8 font-serif">
          Enroll Now
        </h2>

        <form onSubmit={handleEnroll} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Name */}
          <input type="text" name="name"
            placeholder="Full Name *"
            value={formData.name}
            onChange={handleChange}
            required
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
          />

          {/* Mobile */}
          <input
            type="tel"
            name="mobile_number"
            placeholder="Mobile Number *"
            value={formData.mobile_number}
            onChange={handleChange}
            required
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
          />

          {/* City */}
          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
          />

          {/* Address (full row) */}
          <textarea
            name="address"
            placeholder="Address *"
            value={formData.address}
            onChange={handleChange}
            required
            className="border rounded-lg p-3 col-span-1 md:col-span-2 focus:ring-2 focus:ring-blue-400"
          />

          {/* Gender */}
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
          >
            <option value="">Select Gender *</option>
            <option value="Male">Male ♂</option>
            <option value="Female">Female ♀</option>
            <option value="Other">Other</option>
          </select>

          {/* Occupation */}
          <input
            type="text"
            name="candidate_occupation"
            placeholder="Occupation"
            value={formData.candidate_occupation}
            onChange={handleChange}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
          />

          {/* Education Qualification */}
          <input
            type="text"
            name="candidate_education_qualification"
            placeholder="Education Qualification *"
            value={formData.candidate_education_qualification}
            onChange={handleChange}
            required
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
          />

          {/* Degree */}
          <input
            type="text"
            name="degree"
            placeholder="Degree *"
            value={formData.degree}
            onChange={handleChange}
            required
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
          />

          {/* Course */}
          <input
            type="text"
            name="course"
            placeholder="Course"
            value={formData.course}
            onChange={handleChange}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
          />

          {/* Year of Passing */}
          <input
            type="date"
            name="year_of_passing"
            value={formData.year_of_passing}
            onChange={handleChange}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
          />

          {/* College Name */}
          <input
            type="text"
            name="college_name"
            placeholder="College Name *"
            value={formData.college_name}
            onChange={handleChange}
            required
            className="border rounded-lg p-3 col-span-1 md:col-span-2 focus:ring-2 focus:ring-blue-400"
          />

          {/* Course Interested */}
          <input
            type="text"
            name="course_interested"
            placeholder="Course Interested *"
            value={formData.course_interested}
            onChange={handleChange}
            required
            className="border rounded-lg p-3 col-span-1 md:col-span-2 focus:ring-2 focus:ring-blue-400"
          />

          {/* Source of Reference */}
          <select
            name="source_of_reference"
            value={formData.source_of_reference}
            onChange={handleChange}
            required
            className="border rounded-lg p-3 col-span-1 md:col-span-2 focus:ring-2 focus:ring-blue-400"
          >
            <option value="">Source of Reference *</option>
            <option value="Friend">Friend</option>
            <option value="Website">Website</option>
            <option value="Advertisement">Advertisement</option>
            <option value="Other">Other</option>
          </select>

          {/* Submit button */}
          <button
            type="submit"
            className="col-span-1 md:col-span-2 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Submit Enrollment
          </button>
        </form>
      </div>
    </div>
  );
}

export default Enroll;
