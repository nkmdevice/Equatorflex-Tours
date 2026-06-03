"use client";
import { motion } from "framer-motion";
import { CreditCard, Shield } from "lucide-react";

interface PaymentButtonsProps {
  amount: number;
  packageName: string;
  onBookNow?: () => void;
}

export default function PaymentButtons({ amount, packageName, onBookNow }: PaymentButtonsProps) {
  const formatted = new Intl.NumberFormat("en-ZA", { style: "currency", currency: "ZAR", maximumFractionDigits: 0 }).format(amount);

  const handlePayment = (provider: string) => {
    alert(`${provider} integration ready. This will process payment of ${formatted} for "${packageName}". Connect your ${provider} account to enable live payments.`);
  };

  return (
    <div className="space-y-2">
      {/* Book Now */}
      <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        onClick={onBookNow}
        className="w-full py-3 bg-[#D4AF37] text-black text-xs font-bold tracking-widest uppercase hover:bg-[#F0D060] transition-all duration-300"
      >
        Book Now
      </motion.button>

      {/* Pay via providers */}
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => handlePayment("PayFast")}
          className="py-2.5 border border-white/10 hover:border-[#D4AF37]/40 bg-[#1a1a1a] hover:bg-[#D4AF37]/5 text-white/70 hover:text-white text-xs font-medium tracking-wide transition-all duration-300 flex items-center justify-center gap-1.5"
        >
          <CreditCard size={12} /> PayFast
        </button>
        <button
          onClick={() => handlePayment("Peach Payments")}
          className="py-2.5 border border-white/10 hover:border-[#D4AF37]/40 bg-[#1a1a1a] hover:bg-[#D4AF37]/5 text-white/70 hover:text-white text-xs font-medium tracking-wide transition-all duration-300 flex items-center justify-center gap-1.5"
        >
          <Shield size={12} /> Peach Pay
        </button>
        <button
          onClick={() => handlePayment("PayPal")}
          className="py-2.5 border border-white/10 hover:border-[#D4AF37]/40 bg-[#1a1a1a] hover:bg-[#D4AF37]/5 text-white/70 hover:text-white text-xs font-medium tracking-wide transition-all duration-300 flex items-center justify-center gap-1.5"
        >
          <span className="text-[10px] font-bold text-blue-400">Pay</span>
          <span className="text-[10px] font-bold text-blue-600">Pal</span>
        </button>
        <button
          onClick={() => handlePayment("Credit Card")}
          className="py-2.5 border border-white/10 hover:border-[#D4AF37]/40 bg-[#1a1a1a] hover:bg-[#D4AF37]/5 text-white/70 hover:text-white text-xs font-medium tracking-wide transition-all duration-300 flex items-center justify-center gap-1.5"
        >
          <CreditCard size={12} /> Card
        </button>
      </div>

      <p className="text-center text-[10px] text-white/20 tracking-wider">
        SSL Encrypted · Secure Payments
      </p>
    </div>
  );
}
