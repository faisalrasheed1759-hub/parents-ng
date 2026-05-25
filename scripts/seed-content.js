// Content seeding script for Parents.ng
// Run: node scripts/seed-content.js

const fs = require("fs");
const path = require("path");

const articles = JSON.parse(
  fs.readFileSync(path.join(__dirname, "../content/articles/seed-titles.json"), "utf-8")
);

const categories = {
  "schools": [
    "Best Schools in Lagos", "Best Primary Schools in Lekki", "Affordable Private Schools in Abuja",
    "Montessori Schools in Nigeria", "British Curriculum Schools in Lagos",
    "Top 10 Boarding Schools in Nigeria", "Federal Government Colleges in Nigeria",
    "How to Choose the Best School for Your Child in Nigeria",
    "School Fees in Lagos", "School Fees in Abuja",
    "Nursery School Fees in Nigeria", "Primary School Fees in Nigeria",
    "Secondary School Fees in Nigeria", "International School Fees in Nigeria",
    "Cheapest Private Schools in Lagos",
    "Best Secondary Schools in Port Harcourt", "Best Schools in Ibadan",
    "Best Schools in Enugu", "Best Schools in Kano",
    "Top Schools in Owerri", "Schools in Benin City",
  ],
  "parenting": [
    "First Trimester of Pregnancy", "Second Trimester", "Third Trimester",
    "Best Antenatal Care in Lagos", "Best Antenatal Care in Abuja",
    "Pregnancy Diet", "Foods to Avoid During Pregnancy",
    "Signs of Labour", "Preparing for Childbirth",
    "Caesarean Section in Nigeria", "Postnatal Care in Nigeria",
    "Breastfeeding in Nigeria", "Newborn Care",
    "Baby Sleep Training", "Immunization Schedule",
    "Baby Milestones", "Introducing Solid Foods",
    "Common Baby Illnesses", "Best Pediatricians in Lagos",
    "Toddler Development Milestones", "Dealing with Toddler Tantrums",
  ],
  "education": [
    "JAMB Registration Guide", "WAEC Registration Guide",
    "How to Check JAMB Results", "JAMB Cut-Off Marks",
    "WAEC Timetable", "NECO Registration Guide",
    "Post-UTME Guide", "Scholarships for Nigerian Students",
    "Study Tips for Nigerian Students", "How to Help Your Child Study for Exams",
    "Best Educational Apps for Nigerian Children",
  ],
  "childcare": [
    "Cost of Creche in Lagos", "Cost of Creche in Abuja",
    "Best Daycare Centers in Lagos", "Nanny vs Creche",
    "How to Find a Trusted Nanny", "Nanny Salary in Nigeria",
    "Child Safety at Home", "Child Safety Online",
    "Road Safety for Children", "Childproofing Your Home",
  ],
};

const seoMetadata = {
  title: (article) => `${article} | Parents.ng`,
  description: (article) => `Complete guide: ${article}. Trusted advice for Nigerian parents.`,
  ogType: "article",
};

console.log("Content seeding pipeline ready.");
console.log(`Total article titles: ${articles.length}`);
console.log("\nCategory breakdown:");
Object.entries(categories).forEach(([cat, titles]) => {
  console.log(`  ${cat}: ${titles.length} articles`);
});
console.log("\nSEO metadata template configured.");
console.log("Ready for AI-assisted content generation pipeline.");
