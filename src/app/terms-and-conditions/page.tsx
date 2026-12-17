//src\app\terms-and-conditions\page.tsx
import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/app/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions - Saturday Workshops",
  alternates: { canonical: "/terms-and-conditions" },
  openGraph: {
    title: "Terms & Conditions - Saturday Workshops",
    description: "The rules for registering, paying and attending Saturday Workshops.",
    url: "/terms-and-conditions",
    siteName: "Saturday Workshops",
    locale: "en_IN",
    type: "website",
  },
  description: "The rules for registering, paying and attending Saturday Workshops.",
};

const intro = [
  "Welcome to Saturday Workshops. Please read these Terms & Conditions carefully before you register for or join a workshop. They explain the rules for using our website and workshops, what you can expect from us and what we expect from you.",
  "If a child joins a workshop, we ask that a parent or guardian reads these Terms together with the child.",
];

const sections: LegalSection[] = [
  {
    heading: "1. Acceptance of these Terms",
    points: [
      "These Terms & Conditions (\"Terms\") govern your use of the Saturday Workshops website (saturdayworkshops.com) and the workshops we offer (together, the \"Services\"). The Services are operated by TITO Engineering Products & Services (a proprietorship of Kaniselvam Paraman) (\"Saturday Workshops\", \"we\", \"us\" or \"our\"), Chennai, India.",
      "By registering, making a payment or otherwise using the Services, you confirm that you have read, understood and agreed to these Terms (including the refund rules in section 6) and our Privacy Policy. If you do not agree, please do not use the Services.",
    ],
  },
  {
    heading: "2. About the workshops",
    points: [
      "Saturday Workshops runs skill-building workshops in Maths and English, held on Saturdays. The courses on offer, and their fees, are shown on the website.",
      "We may reschedule, change or cancel a workshop when needed.",
    ],
  },
  {
    heading: "3. Eligibility and children",
    points: [
      "Our workshops are meant for students. If you are under 18 years of age, you may join only with the knowledge and supervision of a parent or legal guardian. A parent or guardian who registers a child accepts these Terms on the child's behalf and is responsible for the child's participation.",
      "Payments must be made by an adult (or with an adult's permission) using a payment method they are entitled to use.",
    ],
  },
  {
    heading: "4. Registration and payment",
    bullets: [
      "You must register on the website before you can pay for a workshop. Payment is accepted only for a registered email address. If you are not registered, please register first.",
      "Give accurate and current information, including a phone number on which we can reach you.",
      "The fee is shown in Indian Rupees (INR) before you pay. It is a one-time payment, per person, per course. A change in fees applies only to future payments, not to a payment you have already made.",
      "Payments are processed securely by our payment partner, Razorpay. We do not see or store your full card, UPI or bank details.",
      "Your place in a workshop is confirmed once your payment is successful. We will then contact you by phone.",
    ],
  },
  {
    heading: "5. Class date, venue and timing",
    points: [
      "We tell you the date, venue and timing of your class by phone call. The Saturday you choose while registering is only your preference; the final date is confirmed on that call.",
      "By registering and paying, you agree that we may call you for this purpose. Please keep your phone reachable and tell us if your number changes.",
    ],
  },
  {
    heading: "6. Refunds and cancellation",
    points: [
      "All payments are final and non-refundable. This is because a place is reserved for you in a workshop and we plan each batch around the students who register. This applies to change of mind, not attending, being unable to join on the confirmed date, and dissatisfaction with the workshop or with your results.",
      "We will refund a payment only in these cases:",
    ],
    bullets: [
      "Duplicate payment: you were charged more than once for the same course.",
      "Payment error: you were charged an amount different from the price shown, or a payment was taken but we could not confirm your place and cannot fix it.",
      "We cancel: we cancel your workshop and you cannot attend any other date we offer.",
      "Where a refund is required by applicable law.",
    ],
  },
  {
    heading: "7. Payment debited but not confirmed, and how to ask for a refund",
    points: [
      "If your payment was debited but you did not get a confirmation, please contact us with your payment details. If a payment fails or is not completed, the amount is normally returned automatically by your bank or payment provider.",
      "To ask for a refund, email us at eacg.consulting@gmail.com with your name, the email address used for registration and payment, the course, the date and amount of the payment, and your Razorpay payment ID. You can also call us at +91 9499953257.",
      "We will review your request and reply within a reasonable time. Approved refunds are made to the original payment method. The time taken for the money to appear in your account depends on your bank or payment provider.",
    ],
  },
  {
    heading: "8. Conduct",
    points: ["Please behave respectfully towards the trainer and other participants. You agree not to:"],
    bullets: [
      "Give false or misleading information, or use our forms to send spam.",
      "Disrupt a workshop or behave in an abusive or disrespectful way.",
      "Use the website or workshops for any unlawful purpose.",
    ],
  },
  {
    heading: "9. Course material",
    points: [
      "The material we provide in workshops belongs to us or our licensors. You may use it for your own learning, but please do not copy, sell or share it with others without our written permission.",
    ],
  },
  {
    heading: "10. No guarantee of results",
    points: [
      "Workshops are meant to help you build skills, but individual results vary with age, effort and regular practice. We do not promise any particular improvement, marks, exam results or admissions. Workshops are not a substitute for school or professional teaching.",
    ],
  },
  {
    heading: "11. Limitation of liability",
    points: [
      "To the fullest extent permitted by law, the Services are provided \"as is\", and we will not be liable for any indirect or consequential loss arising from your use of the Services. Our total liability for any claim will not exceed the amount you paid us for the workshop in the three (3) months before the claim arose. Nothing in these Terms limits any liability that cannot be limited under applicable law.",
    ],
  },
  {
    heading: "12. Changes to these Terms",
    points: [
      "We may update these Terms from time to time. When we do, we will change the \"Last updated\" date at the top of this page. By continuing to use the Services after the changes take effect, you accept the updated Terms.",
    ],
  },
  {
    heading: "13. Governing law",
    points: [
      "These Terms are governed by the laws of India. Subject to applicable law, the courts at Chennai, Tamil Nadu, will have exclusive jurisdiction over any dispute arising out of these Terms or the Services. We encourage you to contact us first so we can try to resolve any concern informally.",
    ],
  },
  {
    heading: "14. Grievances and contact",
    points: [
      "If you have a question, complaint or feedback about these Terms or the Services, please contact us using the details below. We will acknowledge and respond within a reasonable time.",
    ],
  },
];

export default function TermsPage() {
  return <LegalPage title="Terms & Conditions" intro={intro} sections={sections} />;
}