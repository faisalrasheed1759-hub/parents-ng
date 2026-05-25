import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Parents.ng",
  description: "Parents.ng is Nigeria's trusted platform for parenting, school discovery, and family services. Learn about our mission, team, and values.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 prose-parents">
      <h1>About Parents.ng</h1>
      <p className="text-lg text-text-secondary">
        Parents.ng is Nigeria&apos;s most trusted platform for parenting, school discovery, and family services.
        We help Nigerian parents make confident decisions for their children&apos;s future.
      </p>

      <h2>Our Mission</h2>
      <p>
        To empower every Nigerian parent with the information, tools, and community they need
        to raise happy, confident, and successful children.
      </p>

      <h2>What We Do</h2>
      <ul>
        <li><strong>School Discovery</strong> — Find and compare schools across Nigeria by location, curriculum, fees, and ratings.</li>
        <li><strong>Parenting Guides</strong> — Expert advice on pregnancy, toddler care, discipline, nutrition, and family life.</li>
        <li><strong>Community</strong> — Connect with thousands of Nigerian parents. Share advice, ask questions, and find support.</li>
        <li><strong>Tutors & Nannies</strong> — Find trusted caregivers and educators in your area.</li>
        <li><strong>Education Resources</strong> — Admissions guides, WAEC/JAMB prep, scholarships, and study tips.</li>
      </ul>

      <h2>Our Values</h2>
      <ul>
        <li><strong>Trust</strong> — Every school and service provider is verified before listing.</li>
        <li><strong>Transparency</strong> — Honest reviews, clear pricing, and no hidden agendas.</li>
        <li><strong>Community</strong> — Built by Nigerian parents, for Nigerian parents.</li>
        <li><strong>Excellence</strong> — We hold ourselves to the highest standards of quality and usefulness.</li>
      </ul>

      <h2>Our Story</h2>
      <p>
        Parents.ng was born from a simple observation: Nigerian parents spend countless hours
        researching schools, comparing options, and seeking advice — with no single trusted source
        to turn to. We built Parents.ng to be that source.
      </p>

      <h2>Contact Us</h2>
      <p>
        Have questions, suggestions, or want to partner with us? We&apos;d love to hear from you.
        Email us at <a href="mailto:hello@parents.ng">hello@parents.ng</a>.
      </p>
    </div>
  );
}
