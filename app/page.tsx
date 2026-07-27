import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Benefits from "@/components/Benefits";
import Process from "@/components/Process";
import Urgency from "@/components/Urgency";
import CTAForm from "@/components/CTAForm";

const headline =
  "Get Your Free Personalized AI Marketing Plan to Generate More Leads and Sales";

const subheadline =
  "In a free one-to-one consultation, discover what's holding your marketing back and receive a customized AI marketing strategy designed specifically for your business.";

const description =
  "If you're a small or medium business owner struggling to get consistent customers, this free consultation is for you. We'll review your current marketing, identify missed opportunities, and show you practical ways AI can help you attract more qualified leads and grow your business.";

const benefits = [
  "Receive a customized AI marketing plan for your business",
  "Discover why your current marketing isn't delivering consistent results",
  "Identify opportunities to generate more qualified leads",
  "Learn practical ways to use AI to save time and improve marketing",
  "Get clear next steps based on your business goals"
];

const steps = [
  "Fill out the booking form with your business details.",
  "Schedule your free one-to-one AI marketing consultation.",
  "Receive your customized AI marketing plan and recommended next steps for your business."
];

const problemCopy = [
  "If you're a small or medium business owner struggling to get consistent customers, this free consultation is for you.",
  "We'll review your current marketing, identify missed opportunities, and show you practical ways AI can help you attract more qualified leads and grow your business."
];

const urgencyCopy =
  "The sooner we review your current marketing, the sooner you can identify missed opportunities and start with a customized AI marketing plan for your business.";

export default function HomePage() {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <Hero
        headline={headline}
        subheadline={subheadline}
        description={description}
        ctaText="Book Free Consultation"
      />
      <Problem copy={problemCopy} />
      <Benefits benefits={benefits} />
      <Process steps={steps} />
      <Urgency copy={urgencyCopy} />
      <CTAForm />
    </main>
  );
}
