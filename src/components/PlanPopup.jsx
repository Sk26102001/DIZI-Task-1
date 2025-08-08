
import React, { useState } from "react";
import Modal from "./Modal";

export default function PlanPopup() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center px-4">
      <h1 className="text-2xl font-bold mb-4 text-center">
        Choose the Right Learning Plan for Your Class
      </h1>
      <button
        className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
        onClick={() => setShowModal(true)}
      >
        Show Smart Plan
      </button>

      {showModal && <Modal onClose={() => setShowModal(false)} />}
    </div>
  );
}
