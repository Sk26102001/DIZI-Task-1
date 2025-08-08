
import React, { useState } from "react";
import Navbar from "../components/Navbar";
import PlanCard from "../components/PlanCard";
import { SubscriptionBanner, ValuePlanBanner } from "../components/Banner";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";
import Modal from "../components/Modal";

export default function PlanPage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col">
      <Navbar />

      <main className="flex-1 px-4 py-6 space-y-6">
        <h1 className="text-center text-lg sm:text-2xl font-semibold">
          Choose the Right Learning Plan for Your Class
        </h1>

        <div className="grid md:grid-cols-3 gap-4 max-w-6xl mx-auto">
          <PlanCard title="Smart Plan" buttonLabel="Get Smart Plan Now" onClick={() => setShowModal(true)} />
          <PlanCard title="Combo Plan" buttonLabel="Get Combo Advantage Now" onClick={() => setShowModal(true)} />
          <PlanCard title="Star Achiever" buttonLabel="Get Star Achiever Now" onClick={() => setShowModal(true)} />
        </div>

        <SubscriptionBanner />
        <ValuePlanBanner />
        <Newsletter />
      </main>

      <Footer />

      {showModal && <Modal onClose={() => setShowModal(false)} />}
    </div>
  );
}
