import React from 'react'

export default function Newsletter() {
  return (
    <div className="bg-gradient-to-r from-purple-200 to-pink-200 py-6 px-4 rounded-lg text-center">
      <h3 className="text-lg font-bold mb-2">Let's do it —</h3>
      <div className="flex flex-col sm:flex-row justify-center gap-2 max-w-md mx-auto">
        <input
          type="email"
          placeholder="Enter your email address"
          className="flex-1 px-4 py-2 rounded-full border border-gray-300 focus:outline-none"
        />
        <button className="bg-black text-white px-6 py-2 rounded-full hover:bg-gray-900">
          Subscribe
        </button>
      </div>
    </div>
  );
}

