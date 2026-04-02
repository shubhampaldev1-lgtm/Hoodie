import React from "react";
import { useNavigate } from "react-router-dom";

const MyCart = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      {/* Back Button */}
      <button
        onClick={() => navigate("/")}
        className="mb-6 bg-black text-white px-4 py-2 rounded"
      >
        Back to Home
      </button>

      <h1 className="text-3xl font-bold mb-6">My Cart</h1>

      {/* Cart Items */}
      <div className="bg-white p-4 rounded shadow-md mb-4">
        <h2 className="text-xl font-semibold">Product Name</h2>
        <p>Price: ₹499</p>
      </div>

      {/* Total Section */}
      <div className="bg-white p-4 rounded shadow-md">
        <h2 className="text-xl font-bold">Total: ₹499</h2>
        <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded">
          Checkout
        </button>
      </div>
    </div>
  );
};

export default MyCart;