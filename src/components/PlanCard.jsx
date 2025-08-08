import React from 'react'
export default function PlanCard({ title, buttonLabel , onClick }) {
  return (
    <div className="bg-white border rounded-lg shadow-sm p-4 flex flex-col justify-between">
      <div>
        <h3 className="text-md font-bold mb-2">{title}</h3>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>✓ Feature A</li>
          <li>✓ Feature B</li>
          <li>✓ Feature C</li>
        </ul>
      </div>
      <button className="mt-4 bg-purple-600 text-white w-full py-2 rounded-full hover:bg-purple-700 transition"
       onClick={onClick}>
        {buttonLabel}
      </button>
    </div>
  );
}



