import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { uploadProject } from "../api";
import { UploadCloud, Lock, CheckCircle } from "lucide-react";

const UploadForm = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    technologiesUsed: "",
    password: "",
  });
  const [image, setImage] = useState(null);
  const [result, setResult] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleFileChange = (e) => setImage(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("image", image);
    Object.entries(formData).forEach(([key, value]) =>
      data.append(key, value)
    );

    setResult("Uploading...");
    try {
      await uploadProject(data);
      setResult("✅ Project uploaded successfully!");
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 4000);
    } catch (error) {
      setResult(
        "❌ " + (error.response?.data?.error || "An unexpected error occurred.")
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#6C63FF]/10 via-[#00D1FF]/10 to-[#6C63FF]/10 blur-3xl opacity-70 -z-10"></div>

      {/* Header */}
      <section className="text-center pt-28 pb-10 px-6">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#6C63FF] to-[#00D1FF] mb-4">
          Showcase & Collaborate 💡
        </h2>
        <p className="max-w-2xl mx-auto text-gray-400 text-lg leading-relaxed">
          Welcome to the KodeNeurons collaboration platform!  
          Upload your projects and showcase your innovation to the world — or collaborate with others to create something extraordinary.
        </p>
      </section>

      {/* Upload Form */}
      <div className="flex flex-col items-center justify-center pb-24">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-lg bg-[#101016] border border-[#1F1F25] shadow-[0_0_30px_rgba(108,99,255,0.25)] rounded-2xl px-8 py-10 space-y-6 transition-transform duration-300 hover:scale-[1.01]"
        >
          <h2 className="text-2xl font-bold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#6C63FF] to-[#00D1FF]">
            Upload Your Project
          </h2>

          {/* Title */}
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-semibold text-[#00D1FF] mb-2"
            >
              Project Title
            </label>
            <input
              type="text"
              name="title"
              id="title"
              placeholder="Enter project title"
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg bg-[#0B0B0F] border border-[#2A2A33] text-white placeholder-gray-500 focus:border-[#6C63FF] focus:ring-2 focus:ring-[#6C63FF]/50 transition"
            />
          </div>

          {/* Image Upload */}
          <div>
            <label
              htmlFor="image"
              className="block text-sm font-semibold text-[#00D1FF] mb-2"
            >
              Project Thumbnail
            </label>
            <input
              type="file"
              name="image"
              id="image"
              accept="image/*"
              onChange={handleFileChange}
              required
              className="w-full px-4 py-2 rounded-lg bg-[#0B0B0F] border border-[#2A2A33] text-gray-300 focus:border-[#6C63FF] focus:ring-2 focus:ring-[#6C63FF]/50 transition"
            />
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="description"
              className="block text-sm font-semibold text-[#00D1FF] mb-2"
            >
              Project Description
            </label>
            <textarea
              name="description"
              id="description"
              placeholder="Briefly describe your project idea"
              onChange={handleChange}
              required
              rows="4"
              className="w-full px-4 py-3 rounded-lg bg-[#0B0B0F] border border-[#2A2A33] text-white placeholder-gray-500 focus:border-[#6C63FF] focus:ring-2 focus:ring-[#6C63FF]/50 transition"
            ></textarea>
          </div>

          {/* Technologies */}
          <div>
            <label
              htmlFor="technologiesUsed"
              className="block text-sm font-semibold text-[#00D1FF] mb-2"
            >
              Technologies Used
            </label>
            <input
              type="text"
              name="technologiesUsed"
              id="technologiesUsed"
              placeholder="e.g., React, Node.js, Python"
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg bg-[#0B0B0F] border border-[#2A2A33] text-white placeholder-gray-500 focus:border-[#6C63FF] focus:ring-2 focus:ring-[#6C63FF]/50 transition"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-[#00D1FF] mb-2"
            >
              Access Password
            </label>
            <div className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-[#6C63FF]" />
              <input
                type="password"
                name="password"
                id="password"
                placeholder="Enter admin password"
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-[#0B0B0F] border border-[#2A2A33] text-white placeholder-gray-500 focus:border-[#6C63FF] focus:ring-2 focus:ring-[#6C63FF]/50 transition"
              />
            </div>
            <p className="mt-1 text-xs text-gray-500 italic">
              * Contact admin to get the upload password.
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-[#6C63FF] to-[#00D1FF] font-semibold rounded-lg text-white hover:shadow-[0_0_25px_rgba(108,99,255,0.4)] hover:scale-105 transition-all"
          >
            <UploadCloud className="w-5 h-5" />
            {result === "Uploading..." ? "Uploading..." : "Upload Project"}
          </button>

          {result && (
            <p className="text-center mt-3 text-gray-400 text-sm">{result}</p>
          )}
        </form>

        {/* Contact Button */}
        <button
          onClick={() => navigate("/contact")}
          className="mt-8 py-3 px-6 bg-gradient-to-r from-[#6C63FF] to-[#00D1FF] rounded-lg text-white font-semibold shadow-md hover:shadow-[0_0_20px_rgba(108,99,255,0.4)] hover:scale-105 transition"
        >
          Need Help? Contact Admin
        </button>
      </div>

      {/* ✅ Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 flex justify-center items-center bg-black/60 backdrop-blur-sm z-50 animate-fadeIn">
          <div className="bg-[#101016] border border-[#1F1F25] shadow-[0_0_25px_rgba(108,99,255,0.3)] rounded-2xl p-8 w-[90%] sm:w-[400px] text-center animate-scaleIn">
            <div className="flex justify-center mb-4">
              <div className="animate-bounce-slow">
                <CheckCircle className="w-16 h-16 text-[#00D1FF]" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#6C63FF] to-[#00D1FF] mb-2">
              Upload Successful!
            </h3>
            <p className="text-gray-400 mb-6">
              Your project has been uploaded successfully to the KodeNeurons platform.
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className="py-2 px-6 bg-gradient-to-r from-[#6C63FF] to-[#00D1FF] rounded-lg text-white font-semibold hover:shadow-[0_0_20px_rgba(108,99,255,0.4)] transition"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadForm;
