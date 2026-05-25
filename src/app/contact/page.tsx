"use client";

import { useState } from "react";
import { Button, Input, Card, CardContent } from "@/components/ui";
import { Mail, MessageCircle, MapPin } from "lucide-react";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "@/lib/constants";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Contact Us</h1>
          <p className="text-lg text-text-secondary">We&apos;d love to hear from you.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-10">
          <div className="p-5 rounded-xl bg-surface border border-border text-center space-y-2">
            <Mail className="h-6 w-6 text-primary mx-auto" />
            <h3 className="font-medium text-sm">Email</h3>
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm text-primary">{CONTACT_EMAIL}</a>
          </div>
          <div className="p-5 rounded-xl bg-surface border border-border text-center space-y-2">
            <MessageCircle className="h-6 w-6 text-primary mx-auto" />
            <h3 className="font-medium text-sm">WhatsApp</h3>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} className="text-sm text-primary">Chat with us</a>
          </div>
          <div className="p-5 rounded-xl bg-surface border border-border text-center space-y-2">
            <MapPin className="h-6 w-6 text-primary mx-auto" />
            <h3 className="font-medium text-sm">Location</h3>
            <span className="text-sm text-text-secondary">Lagos, Nigeria</span>
          </div>
        </div>

        <Card>
          <CardContent className="p-6">
            {sent ? (
              <div className="text-center py-8">
                <span className="text-4xl">✅</span>
                <h2 className="text-xl font-bold text-text-primary mt-4">Message Sent!</h2>
                <p className="text-text-secondary mt-2">We&apos;ll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input label="Your Name" placeholder="Your full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                  <Input label="Your Email" type="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                </div>
                <Input label="Subject" placeholder="What's this about?" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required />
                <div className="w-full">
                  <label className="block text-sm font-medium text-text-primary mb-1.5">Message</label>
                  <textarea
                    rows={5}
                    placeholder="Tell us more..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    className="w-full rounded-lg border-2 border-border-dark bg-white px-4 py-3 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-primary transition-colors resize-y"
                  />
                </div>
                <Button type="submit" size="lg" className="w-full">Send Message</Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
