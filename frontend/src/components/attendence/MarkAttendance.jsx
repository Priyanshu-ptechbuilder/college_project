import React, { useState, useRef } from "react";
import Webcam from "react-webcam";
import { useAuth } from "../../../../backend/context/authContext"; 

export default function MarkAttendance() {
  const { user } = useAuth(); 
  console.log("User from context:", user);

  const [openCamera, setOpenCamera] = useState(false);
  const [message, setMessage] = useState("");
  const webcamRef = useRef(null);

  const capturePhoto = async () => {
    if (!user?._id) {
      setMessage("⚠️ User ID not found!");
      return;
    }

    const imageSrc = webcamRef.current.getScreenshot();
    console.log("Captured image:", imageSrc);


    // Get token from localStorage
    const token = localStorage.getItem("token");
    if (!token) {
      setMessage("⚠️ Token not found in localStorage!");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/photo/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, 
        },
        body: JSON.stringify({
          employeeId: user._id,
          photo: imageSrc,
        }),
      });

      const data = await response.json();

      console.log("Server response:", data);

      if (data.success && data.match) {
        setMessage("✅ Attendance confirmed! Photo matched.");
      } else {
        setMessage("❌ Photo does not match! Please retry.");
      }
    } catch (error) {
      console.error(error);
      setMessage("⚠️ Server error! Please try again.");
    }

    setOpenCamera(false);
  };

  return (
    <div className="w-full min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-1">Mark Attendance</h1>
      <p className="text-gray-600 mb-6">
        {new Date().toLocaleDateString("en-US", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </p>

      <div className="w-full max-w-xl p-6 shadow-xl rounded-2xl bg-white flex flex-col items-center space-y-6">
        <h2 className="text-xl font-semibold">Ready to Mark Attendance</h2>

        {/* Avatar */}
        <div
          className="w-32 h-32 rounded-full flex items-center justify-center text-white text-5xl font-bold"
          style={{
            background: "linear-gradient(to bottom right, #00786F, #009689)",
          }}
        >
          {user?.name?.charAt(0)?.toUpperCase() || "A"}
        </div>

        {/* Name */}
        <div className="text-center">
          <h3 className="text-2xl font-semibold">{user?.name || "Employee"}</h3>
          <p className="text-gray-500 text-sm">{user?.email || ""}</p>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 mt-4">
          <button
            className="px-6 py-2 rounded-xl border border-gray-400 text-gray-700 hover:bg-gray-100"
            onClick={() => setOpenCamera(false)}
          >
            Cancel
          </button>
          <button
            className="px-6 py-2 rounded-xl flex gap-2 bg-gradient-to-br from-[#00786F] to-[#009689] text-white"
            onClick={() => setOpenCamera(true)}
          >
            📷 Capture Photo
          </button>
        </div>

        {/* Message */}
        {message && (
          <div className="mt-4 px-4 py-2 rounded bg-gray-200 text-center text-gray-800">
            {message}
          </div>
        )}
      </div>

      {/* Camera Modal */}
      {openCamera && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl flex flex-col items-center space-y-4 relative">
            <h2 className="text-lg font-semibold">Capture Attendance Photo</h2>
            <Webcam
              audio={false}
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              className="w-full rounded-xl"
            />
            <div className="flex gap-4 mt-4">
              <button
                className="px-6 py-2 rounded-xl border border-gray-400 text-gray-700 hover:bg-gray-100"
                onClick={() => setOpenCamera(false)}
              >
                Cancel
              </button>
              <button
                className="px-6 py-2 rounded-xl bg-gradient-to-br from-[#00786F] to-[#009689] text-white"
                onClick={capturePhoto}
              >
                Capture Photo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
