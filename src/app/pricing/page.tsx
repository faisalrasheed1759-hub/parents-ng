import type { Metadata } from "next";
import { Button, Card, CardContent, Badge } from "@/components/ui";
import { PLANS, SCHOOL_LISTING_PLANS } from "@/lib/constants";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Parents.ng pricing plans for parents, schools, and service providers.",
};

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Simple, Transparent Pricing</h1>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto">
          Choose the plan that works for you. Free access for parents, premium features for those who need more.
        </p>
      </div>

      <h2 className="text-2xl font-bold text-text-primary mb-6">Parent Plans</h2>
      <div className="grid md:grid-cols-3 gap-6 mb-16">
        <Card><CardContent className="p-6 space-y-4">
          <h3 className="font-bold text-xl">Free</h3>
          <div className="text-3xl font-bold">₦0</div>
          <ul className="space-y-2 text-sm">
            {["Browse all schools", "Read articles", "Forum access", "Email newsletter"].map((f) => (
              <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4 text-success" />{f}</li>
            ))}
          </ul>
          <Button variant="outline" className="w-full" disabled>Current Plan</Button>
        </CardContent></Card>

        {PLANS.filter((p) => p.id !== "diaspora").map((plan) => (
          <Card key={plan.id} className="relative border-primary">
            {plan.id === "yearly" && <Badge variant="primary" className="absolute -top-3 left-1/2 -translate-x-1/2">Best Value</Badge>}
            <CardContent className="p-6 space-y-4">
              <h3 className="font-bold text-xl">{plan.name}</h3>
              <div className="text-3xl font-bold">{plan.price_label}</div>
              <ul className="space-y-2 text-sm">
                {["Everything in Free", "School comparison tools", "Price drop alerts", "Priority support", "Ad-free experience"].map((f) => (
                  <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4 text-success" />{f}</li>
                ))}
              </ul>
              <Button className="w-full">Subscribe</Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <h2 className="text-2xl font-bold text-text-primary mb-6">School Listing Plans</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {SCHOOL_LISTING_PLANS.map((plan) => (
          <Card key={plan.id}>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-bold text-xl">{plan.name}</h3>
              <div className="text-3xl font-bold">{plan.price === 0 ? "Free" : plan.price_label}</div>
              <ul className="space-y-2 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4 text-success" />{f}</li>
                ))}
              </ul>
              <Button variant={plan.id === "basic" ? "outline" : "primary"} className="w-full">
                {plan.id === "basic" ? "Claim Listing" : "Upgrade Now"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
