import { useEffect, useState } from "react";

export default function SlideUpAlert({ visible, message = "", type = "error", duration = 4000, onClose }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (visible) {
      setShow(true); // trigger animation
      const timer = setTimeout(() => {
        setShow(false);
        setTimeout(() => onClose && onClose(), 300); // allow animation to finish
      }, duration);
      return () => clearTimeout(timer);
    } else {
      setShow(false);
    }
  }, [visible, duration, onClose]);

  if (!visible && !show) return null;

  let bgColor = "bg-red-500";
  if (type === "success") bgColor = "bg-green-500";
  else if (type === "warning") bgColor = "bg-gradient-to-r from-blue-900 to-blue-600"; 

  return (
    <div
      className={`fixed bottom-5 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-md text-white shadow-lg min-w-[250px] flex items-center justify-between
        ${bgColor}
        transition-all duration-300
        ${show ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
    >
      <span>{message}</span>
      <button className="ml-4 font-bold cursor-pointer" onClick={() => setShow(false)}>
        ×
      </button>
    </div>
  );
}
