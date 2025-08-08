import React from 'react'
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white text-sm py-8 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-6">
        <div>
          <h4 className="font-bold mb-2">TutStar Online Courses</h4>
          <p>All-in-one system to create blogs, websites & more.</p>
        </div>
        {/* Add other sections like Product, Resources, etc. */}
        <div>
          <h5 className="font-semibold mb-1">Contact</h5>
          <p>support@tutstar.com</p>
          <p>+91 9999 8888 77</p>
        </div>
      </div>
    </footer>
  );
}
