"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, ArrowLeft } from "lucide-react";
import { Button, Input, Card, CardContent } from "@/components/ui";

export default function OtpLoginPage() {
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);

  const sendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setStep("otp"); setLoading(false); }, 1000);
  };

  const verifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 1000);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <span className="text-4xl">📱</span>
          <h1 className="text-2xl font-bold text-text-primary mt-4">
            {step === "phone" ? "Login with Phone" : "Enter OTP"}
          </h1>
          <p className="text-text-secondary mt-2">
            {step === "phone" ? "We'll send you a one-time code" : `Code sent to ${phone}`}
          </p>
        </div>

        <Card>
          <CardContent className="p-6">
            {step === "phone" ? (
              <form onSubmit={sendOtp} className="space-y-6">
                <Input label="Phone Number" type="tel" placeholder="080 1234 5678" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                <Button type="submit" className="w-full" size="lg" loading={loading}>Send OTP</Button>
                <Link href="/auth/login" className="flex items-center justify-center gap-2 text-sm text-text-secondary hover:text-primary">
                  <ArrowLeft className="h-4 w-4" /> Back to email login
                </Link>
              </form>
            ) : (
              <form onSubmit={verifyOtp} className="space-y-6">
                <div className="flex justify-center gap-2">
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => {
                        const newOtp = [...otp];
                        newOtp[i] = e.target.value.replace(/\D/g, "");
                        setOtp(newOtp);
                        if (e.target.value && i < 5) {
                          document.getElementById(`otp-${i + 1}`)?.focus();
                        }
                      }}
                      id={`otp-${i}`}
                      className="w-12 h-14 text-center text-xl font-bold rounded-xl border-2 border-border-dark bg-white text-text-primary focus:outline-none focus:border-primary"
                    />
                  ))}
                </div>
                <Button type="submit" className="w-full" size="lg" loading={loading}>Verify & Login</Button>
                <button type="button" onClick={() => setStep("phone")} className="w-full text-sm text-primary hover:underline">
                  Change phone number
                </button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
