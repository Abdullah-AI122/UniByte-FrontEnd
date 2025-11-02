import { useState } from "react";
import SlideUpAlert from "../Components/Popup";

export default function AdminSection() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [alert, setAlert] = useState({ visible: false, message: "", type: "error" });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1️⃣ Client-side validation
    if (!username || !password) {
      return setAlert({
        visible: true,
        message: "Please fill all fields!",
        type: "warning",
      });
    }

    try {
      const res = await fetch(
        "https://vestally-perforative-reita.ngrok-free.dev/api/admin/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: username, password }), // send as expected by your endpoint
        }
      );

      const data = await res.json();

      // 2️⃣ Show alert based on response
      if (data.success) {
        setAlert({
          visible: true,
          message: "Login successful!",
          type: "success",
        });
        // Optional: redirect after login
        // window.location.href = "/admin/dashboard";
      } else {
        setAlert({
          visible: true,
          message: "Invalid credentials!",
          type: "error",
        });
      }
    } catch (err) {
      setAlert({
        visible: true,
        message: "Server error! Try again later.",
        type: "error",
      });
    }
  };

  return (
    <section className="bg-black/80 w-full h-screen flex justify-center items-center relative">
      <form onSubmit={handleSubmit} className="bg-white py-10 px-8 rounded-xl w-1/3">
        <h1 className="text-center font-bold text-2xl">Unibyte Admin Gateway</h1>
        <p className="text-center text-zinc-700 mb-6">Restricted Access. Authorized Personnel Only.</p>

        <div className="flex flex-col gap-4">
          <label className="uppercase text-sm font-bold">User Name*</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="focus:outline-none border border-gray-900 px-2 py-2 rounded-md"
          />

          <label className="uppercase text-sm font-bold">Password*</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="focus:outline-none border border-gray-900 px-2 py-2 rounded-md"
          />

          <button className="bg-blue-900 px-2 py-2 rounded-md text-white mt-4 hover:bg-blue-800 transition cursor-pointer">
            Submit
          </button>
        </div>
      </form>

      {/* Animated slide-up alert */}
      <SlideUpAlert
        visible={alert.visible}
        message={alert.message}
        type={alert.type}
        onClose={() => setAlert({ ...alert, visible: false })}
      />
    </section>
  );
}
