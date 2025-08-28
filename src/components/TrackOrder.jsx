import { useState, useEffect } from "react";
import {
  FaCheck,
  FaBox,
  FaShippingFast,
  FaTruck,
  FaHome,
  FaCreditCard,
  FaPhone,
  FaComments,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

const TrackOrder = () => {
  const steps = [
    {
      title: "Order Placed",
      date: "Jan 10, 2025 – 2:00 PM",
      status: "completed",
      icon: <FaCheck className="text-white" />,
      description: " Your orders have been successfully placed and confirmed.",
      bgColor:"bg-green-100",
    },
    {
      title: "Packed",
      date: "Jan 10, 2025 – 2:15 PM",
      status: "completed",
      icon: <FaBox className="text-white" />,
      description: "Your items have been carefully packed and ready for shipment.",
      bgColor:"bg-green-100",
    },
    {
      title: "Shipped",
      date: "Jan 10, 2025 – 2:20 PM",
      status: "completed",
      icon: <FaShippingFast className="text-white" />,
      description:
        "Package is on its way to the delivery center.",
        bgColor:"bg-green-100",
    },
    {
      title: "Out for Delivery",
      date: "Jan 10, 2025 – 2:30 PM",
      status: "inProgress",
      icon: <FaTruck className="text-white" />,
      description:
        "Your package is out for delivery and will arrive soon! Estimated: Today by 3:00 PM",
        bgColor:"bg-yellow-100",
    },
    {
      title: "Delivered",
      date: "Pendling",
      status: "avoiding",
      icon: <FaHome className="text-white" />,
      description: "Your package will be delivered in 30 Mins.",
      bgColor:"bg-gray-100",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      {/* Header */}
      <div className="w-full max-w-3xl bg-white p-6 rounded-2xl shadow-xl mb-6">
        <h1 className="text-2xl font-bold">Track Your Order</h1>
        <div className="flex justify-between text-sm text-gray-600 mt-2">
          <p className="text-sm">
            Order ID:{" "}
            <span className="font-semibold rounded-md text-fuchsia-300 bg-fuchsia-100">#SLY240806001</span>
          </p>
          <div className="flex items-center mt-2 sm:mt-0">
            <FaClock className="mr-1" />
            <span className="text-sm">
              Last updated:1 Minutes ago
            </span>
          </div>
        </div>
        <div className="mt-4 p-3  rounded-lg">
          <p className="text-sm font-medium">
            Expected Delivery: 3:00 PM, Jan 10, 2025
          </p>
        </div>
      </div>

      {/* Progress Tracking */}
      <div className="w-full max-w-3xl bg-white p-6 rounded-2xl shadow-xl">
  <div className="relative">
    {steps.map((step, index) => (
      <div key={index} className="relative z-10">
        <div className="flex md:flex-row flex-col gap-4">
        
          <div
            className={`core-info flex gap-2.5 items-start md:flex-1 pb-4 ${
              index % 2 === 0 ? 'md:order-1 md:justify-end' : 'md:order-3'
            }`}
          >
            <div
              className={`flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl 
              ${
                step.status === 'completed'
                  ? 'bg-green-500'
                  : step.status === 'inProgress'
                  ? 'bg-amber-300'
                  : 'bg-gray-300'
              }`}
            >
              {step.icon}
            </div>
            <div>
              <h3 className="text-lg font-medium">{step.title}</h3>
              <p className="text-sm text-gray-500">{step.date}</p>

              {step.status === 'completed' && (
                <p className="text-green-600 mt-1">✓ Completed</p>
              )}
              {step.status === 'inProgress' && (
                <span className="flex items-center text-amber-500 mt-1 font-semibold">
                  <FaTruck className="mr-1" /> In Progress
                </span>
              )}
              {step.status === 'avoiding' && (
                <span className="text-gray-400 mt-1">✗ Avoiding</span>
              )}
            </div>
          </div>

          <div className="hidden md:flex justify-center order-2 bg-gray-300 w-0.5 relative ml-4 mr-4">
            <div className="w-4 h-4 bg-white rounded-full absolute z-20 top-8 flex justify-center items-center">
              <div className="w-2 h-2 bg-green-500 z-10 rounded-full absolute"></div>
            </div>
          </div>

          {/* Description */}
          <div
            className={`description md:flex-1 text-center md:text-left ${
              index % 2 === 0 ? 'md:order-3' : 'md:order-1'
            }`}
          >
            {step.description && (
              <p
                className={`text-gray-600 rounded-md mb-5 ${step.bgColor} p-2`}
              >
                {step.description}
              </p>
            )}
          </div>
        </div>
      </div>
    ))}
  </div>

  <div className="mt-8 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-md">
    <p className="text-yellow-700 font-medium">
      Your package will be delivered in 30 Mins.
    </p>
  </div>
</div>

      {/* Delivery Address and Payment */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl rounded-2xl mt-6">
        <div className="bg-white rounded-2xl shadow-md p-4">
          <div>
            <h2 className="text-lg font-semibold mb-3 flex items-center">
              <FaMapMarkerAlt className="mr-2 text-pink-300" />
              Delivery Address
            </h2>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="font-medium">Sarah Johnson</p>
              <p className="text-gray-600">123 Fashion Street, Apr 48</p>
              <p className="text-gray-600">Lucknow</p>
              <p className="text-gray-600">India</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-4">
          <div>
            <h2 className="text-lg font-semibold mb-3 flex items-center">
              <FaCreditCard className="mr-2 text-gray-600" />
              Payment Method
            </h2>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="font-mono">**** **** **** 4532</p>
              <p className="text-green-600 font-medium mt-1">
                Paid successfully
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Support Section */}
      <div className="w-full max-w-3xl bg-gradient-to-r from-pink-400 via-indigo-800 to-blue-600 text-white p-6 rounded-2xl mt-6 text-center shadow-xl">
        <h2 className="text-xl font-bold mb-2">Need Help?</h2>
        <p className="mb-4">Our support team is here to assist you 24/7</p>

        <div className="flex justify-center gap-4">
          <a
            href="tel:"
            className="flex items-center justify-center font-bold px-4 py-3 bg-purple-500 text-fuchsia-00 rounded-lg hover:bg-blue-700 transition"
          >
            <FaPhone className="mr-2" />
            Call Support
          </a>
          <a
            href="#"
            className="flex items-center justify-center px-4 py-3 bg-amber-50 text-pink-400 font-bold rounded-lg hover:bg-gray-200 transition"
          >
            <FaComments className="mr-2" />
            Live Chat
          </a>
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;














