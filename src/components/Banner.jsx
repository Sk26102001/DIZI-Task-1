import React from 'react'

export function SubscriptionBanner() {
  return (
    <div className="bg-blue-50 rounded-lg p-4 flex flex-col md:flex-row justify-between items-center max-w-5xl mx-auto">
      <div className="text-gray-700">
        <h3 className="text-lg font-semibold">
          Have questions about CBSE Class 12 subscription?
        </h3>
        <p className="text-sm">Our expert team can answer all your questions</p>
      </div>
      <button className="mt-3 md:mt-0 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
        Get a Call Back
      </button>
    </div>
  );
}

export function ValuePlanBanner() {
  return (
    <div className="bg-orange-100 text-orange-800 p-4 text-center rounded-lg font-semibold max-w-4xl mx-auto">
      Need both core and scoring subjects?{" "}
      <span className="text-orange-900 font-bold">
        Go for the Best Value Plan
      </span>{" "}
      to unlock all premium benefits
    </div>
  );
}
