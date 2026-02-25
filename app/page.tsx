"use client";

import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import React from "react";
import { FaUsers, FaCog, FaWallet, FaChartBar, FaLock, FaList } from "react-icons/fa";

export default function HomePage() {
  const { user, loading } = useAuth();
  console.log({ user, loading });
  const cards = [
    { title: "My Account", icon: <FaUsers size={26} /> },
    { title: "Bet List", icon: <FaList size={26} /> },
    { title: "Banking", icon: <FaWallet size={26} /> },
    { title: "Reports", icon: <FaChartBar size={26} /> },
    { title: "Settings", icon: <FaCog size={26} /> },
    { title: "Security", icon: <FaLock size={26} /> },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-emerald-500 text-white p-4 shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-xl md:text-2xl font-bold">
            Velkei Admin
          </h1>

          {
            loading ? "Loading..." : <div>
              {
                user ? <Link href={'/dashboard'} className="bg-white text-emerald-600 px-4 py-2 rounded-xl font-medium shadow">
                  Go to Dashboard
                </Link> :
                  <Link href={'/login'} className="bg-white text-emerald-600 px-4 py-2 rounded-xl font-medium shadow">
                    Authenticate
                  </Link>
              }
            </div>
          }
        </div>
      </div>

      {/* Welcome Section */}
      <div className="max-w-7xl mx-auto p-4 md:p-8">
        <div className="bg-white rounded-2xl shadow p-6 mb-8">
          <h2 className="text-xl md:text-2xl font-semibold mb-2">
            Dashboard Home
          </h2>

          <p className="text-gray-600">
            Welcome to Velkei Admin Management System.
            Manage users, bets, reports and settings.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition cursor-pointer border-t-4 border-emerald-500"
            >
              <div className="flex flex-col items-center gap-3">
                <div className="text-emerald-500">
                  {card.icon}
                </div>

                <h3 className="text-sm md:text-base font-semibold text-center">
                  {card.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Match Section */}
        <div className="mt-10">
          <h2 className="text-lg font-semibold mb-4">
            Match & Bets
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              "Active Matches",
              "Inactive Matches",
              "Rejected Bets",
              "Update Fancy",
              "Suspended Result",
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white p-5 rounded-2xl shadow border-t-4 border-emerald-500 text-center"
              >
                <p className="font-medium text-sm md:text-base">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
