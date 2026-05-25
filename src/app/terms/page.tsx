import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 prose-parents">
      <h1>Terms of Service</h1>
      <p className="text-text-secondary">Last updated: January 2026</p>

      <h2>1. Acceptance of Terms</h2>
      <p>By using Parents.ng, you agree to these terms. If you do not agree, please do not use the platform.</p>

      <h2>2. User Accounts</h2>
      <p>You are responsible for maintaining the confidentiality of your account and for all activities under your account.</p>

      <h2>3. Content Guidelines</h2>
      <p>Users may post reviews, comments, and other content. Content must be respectful, truthful, and comply with Nigerian law.</p>

      <h2>4. Prohibited Conduct</h2>
      <p>No spam, harassment, false information, or illegal activity. Violators may be banned.</p>

      <h2>5. Listings & Payments</h2>
      <p>Schools and service providers are responsible for their listing accuracy. Payments are processed securely through Paystack.</p>

      <h2>6. Limitation of Liability</h2>
      <p>Parents.ng provides a platform for information and connection. We are not liable for interactions between users.</p>

      <h2>7. Changes</h2>
      <p>We may update these terms. Continued use after changes constitutes acceptance.</p>

      <h2>8. Contact</h2>
      <p>Questions? <a href="mailto:hello@parents.ng">hello@parents.ng</a></p>
    </div>
  );
}
