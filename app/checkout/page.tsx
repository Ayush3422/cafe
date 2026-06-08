"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import Image from "next/image";
import Link from "next/link"; // maybe not needed but keep
import { ArrowRight } from "lucide-react"; // optional for consistency

export default function CheckoutPage() {
  const { register, handleSubmit } = useForm();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("UPI"); // default method

  const onSubmit = (data: any) => {
    setIsProcessing(true);
    console.log("Submitting payment via", paymentMethod, data);
    // Simulate processing delay
    setTimeout(() => {
      // In a real app, integrate payment SDKs here based on paymentMethod
      window.location.href = "/success";
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-coffee-900 pt-24 px-8 pb-12 flex justify-center">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Form */}
        <div className="bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10">
          <h2 className="font-playfair text-3xl text-softGold mb-6">Customer Details</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <input {...register("name")} placeholder="Full Name" className="w-full bg-black/20 border border-white/10 rounded-xl p-4 text-cream focus:outline-none focus:border-warmOrange" />
            <input {...register("email")} placeholder="Email Address" type="email" className="w-full bg-black/20 border border-white/10 rounded-xl p-4 text-cream focus:outline-none focus:border-warmOrange" />
            <textarea {...register("address")} placeholder="Delivery Address" className="w-full bg-black/20 border border-white/10 rounded-xl p-4 text-cream focus:outline-none focus:border-warmOrange h-32" />

            <h3 className="font-playfair text-xl mt-8 mb-4">Payment Method</h3>
            <div className="grid grid-cols-3 gap-4 mb-8">
              {["Reception", "UPI", "Card", "Net Banking"].map((method) => (
                <div
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  className={`bg-black/20 border border-white/10 rounded-xl p-4 text-center cursor-pointer hover:border-warmOrange transition-colors ${paymentMethod === method ? "border-warmOrange" : ""}`}
                >
                  {method}
                </div>
              ))}
            </div>

            {/* Conditional UI based on selected payment method */}
            {paymentMethod === "UPI" && (
              <div className="flex flex-col items-center space-y-4 mb-6">
                <p className="text-cream text-sm">Scan the QR code below to pay via UPI.</p>
                <Image src="/qr-placeholder.png" alt="UPI QR Code" width={200} height={200} className="rounded-lg" />
              </div>
            )}
            {paymentMethod === "Reception" && (
              <p className="text-cream text-sm mb-6">Pay at the reception when your order is ready.</p>
            )}
            {paymentMethod === "Card" && (
              <div className="space-y-2 mb-6">
                <input placeholder="Card Number" className="w-full bg-black/20 border border-white/10 rounded-xl p-3 text-cream" />
                <div className="flex gap-2">
                  <input placeholder="MM/YY" className="flex-1 bg-black/20 border border-white/10 rounded-xl p-3 text-cream" />
                  <input placeholder="CVC" className="flex-1 bg-black/20 border border-white/10 rounded-xl p-3 text-cream" />
                </div>
              </div>
            )}
            {paymentMethod === "Net Banking" && (
              <div className="space-y-2 mb-6">
                <input placeholder="Bank Username" className="w-full bg-black/20 border border-white/10 rounded-xl p-3 text-cream" />
                <input placeholder="Password" type="password" className="w-full bg-black/20 border border-white/10 rounded-xl p-3 text-cream" />
              </div>
            )}

            <button
              disabled={isProcessing}
              className="w-full bg-warmOrange text-coffee-900 py-4 rounded-xl font-bold text-lg hover:bg-softGold transition-all flex justify-center items-center"
            >
              {isProcessing ? (
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-6 h-6 border-2 border-coffee-900 border-t-transparent rounded-full" />
              ) : (
                "Pay Now"
              )}
            </button>
          </form>
          <p className="text-center text-xs text-cream/40 mt-6 flex justify-center items-center gap-2">🔒 256-bit SSL Secured Payment</p>
        </div>

        {/* Right: Summary (placeholder) */}
        <div className="hidden lg:block">
          {/* Order Summary Component can be placed here */}
        </div>
      </div>
    </div>
  );
}