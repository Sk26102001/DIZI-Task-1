
import React, { useEffect } from "react";

const features = [
  {
    title: "One Subject Focus",
    description: "Complete, in-depth syllabus for your chosen subject, from basics to advanced.",
    icon: "📘",
  },
  {
    title: "Doubt Support",
    description: "Expert doubt resolution at fixed times and 24×7 post-session support.",
    icon: "❓",
  },
  {
    title: "Practice & Tests",
    description: "Daily homework, weekly practice sheets, and periodic tests.",
    icon: "📝",
  },
  {
    title: "Monthly Progress Report",
    description: "Monthly updates on performance and suggestions to improve.",
    icon: "📈",
  },
  {
    title: "Recording on Request",
    description: "Access class recordings if a session is missed.",
    icon: "🎥",
  },
];

export default function Modal({ onClose }) {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-lg bg-white rounded-xl shadow-xl p-6 mx-4 animate-fade-in">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 text-xl"
        >
          &times;
        </button>

        <h2 className="text-center text-2xl font-semibold text-indigo-600 mb-1">
          Smart Subject Plan
        </h2>
        <p className="text-center text-sm sm:text-base text-gray-600 mb-4">
          One Subject, Full Focus, Strong Base
        </p>

        <div className="space-y-4">
          {features.map((item, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="text-2xl">{item.icon}</div>
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          className="mt-6 w-full bg-purple-600 text-white rounded-full py-2 hover:bg-purple-700 transition"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
}
