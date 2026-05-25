import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 prose-parents">
      <h1>Privacy Policy</h1>
      <p className="text-text-secondary">Last updated: January 2026</p>

      <h2>1. Information We Collect</h2>
      <p>We collect information you provide when creating an account, posting reviews, or contacting us: name, email address, phone number, and any content you submit.</p>

      <h2>2. How We Use Your Information</h2>
      <p>We use your information to provide our services, improve the platform, send relevant communications, and ensure platform safety.</p>

      <h2>3. Data Protection</h2>
      <p>We implement industry-standard security measures. Your data is stored securely and never sold to third parties.</p>

      <h2>4. Cookies</h2>
      <p>We use essential cookies for platform functionality and analytics cookies to improve user experience.</p>

      <h2>5. Your Rights</h2>
      <p>You can request access to, correction, or deletion of your personal data at any time by contacting us.</p>

      <h2>6. Contact</h2>
      <p>For privacy-related inquiries: <a href="mailto:hello@parents.ng">hello@parents.ng</a></p>
    </div>
  );
}
