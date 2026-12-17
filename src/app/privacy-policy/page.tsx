//src\app\privacy-policy\page.tsx
import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/app/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy - Saturday Workshops",
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    title: "Privacy Policy - Saturday Workshops",
    description: "What personal information Saturday Workshops collects, why, and your choices.",
    url: "/privacy-policy",
    siteName: "Saturday Workshops",
    locale: "en_IN",
    type: "website",
  },
  description: "What personal information Saturday Workshops collects, why, and your choices.",
};

const intro = [
  "Your privacy, and especially the privacy of children, matters to us. This policy explains what information Saturday Workshops collects, why we collect it, who we share it with and what choices you have.",
  "By registering or using the Services, you agree to the practices described here. If a child joins a workshop, we ask that a parent or guardian reads this policy too.",
];

const sections: LegalSection[] = [
  {
    heading: "1. Who we are",
    points: [
      "This Privacy Policy explains how TITO Engineering Products & Services (a proprietorship of Kaniselvam Paraman) (\"Saturday Workshops\", \"we\", \"us\" or \"our\"), based at B4, Lumiers Enclave, #5/1092, Giri Nagar Main Road, Ramapuram, Chennai 600089, India, handles personal information when you use the Saturday Workshops website (saturdayworkshops.com) and attend our workshops (the \"Services\"). For the purposes of Indian data protection law, we are the data fiduciary for the information described here.",
    ],
  },
  {
    heading: "2. Information we collect",
    points: ["We collect only what we need to run the workshops. This includes:"],
    bullets: [
      "Registration details: full name, email address and mobile number, the course and preferred Saturday you choose, and any message you write, entered on the booking form.",
      "Payment details: the order and payment reference, course, amount, status and date, and the email used for payment. Card, UPI and bank details are entered on Razorpay's secure page and are not stored by us.",
      "Your agreement: the date and time at which you accepted our Terms before paying.",
      "Security information: IP address, browser details and the result of our bot-protection (Cloudflare Turnstile) check, used to keep the website secure and to prevent spam.",
    ],
  },
  {
    heading: "3. How we use your information",
    bullets: [
      "To register you, and to check that you are registered when you pay.",
      "To process payments and keep records of them.",
      "To contact you by phone and email about your workshop, including the date, venue and timing.",
      "To respond to your questions and protect the website against spam and misuse.",
      "To comply with legal obligations.",
    ],
    points: ["We do not sell your personal information, and we do not show third-party advertising on the website."],
  },
  {
    heading: "4. Children's privacy",
    points: [
      "Our workshops are for students, including children. We expect a parent or guardian to register a child, or to give consent for a child to join, and we ask for a contact number on which we can reach them.",
      "We collect only the information needed to run the workshop, and we do not use children's information for tracking, behavioural monitoring or targeted advertising. A parent or guardian can contact us at any time to see, correct or delete their child's information, or to withdraw consent.",
    ],
  },
  {
    heading: "5. Who we share information with",
    points: ["We share information only with service providers who help us run the Services, and only as needed for their service:"],
    bullets: [
      "Razorpay: payment processing.",
      "Resend: sending confirmation and notification emails.",
      "Cloudflare: bot protection and security checks on forms.",
      "Our hosting and database providers: running the website and storing registration and payment records.",
      "Google Maps: shown in our contact section. When it loads, Google may collect information such as your IP address under its own privacy policy.",
    ],
  },
  {
    heading: "6. Disclosure and storage outside India",
    points: [
      "We may disclose information if required by law, court order or a government authority. Some of our service providers may store and process information on servers located outside India. By using the Services, you understand that your information may be transferred to and processed in those locations, and we take reasonable steps to keep it protected.",
    ],
  },
  {
    heading: "7. Cookies",
    points: [
      "We use only the cookies and browser storage needed for the website to work, such as security checks and payment. We do not use advertising cookies.",
    ],
  },
  {
    heading: "8. How long we keep information",
    bullets: [
      "Registration details: for as long as needed to run your workshop and keep records of our communication with you.",
      "Payment records: for as long as needed for accounting, tax and legal requirements.",
    ],
    points: ["When information is no longer needed, we delete it or make it anonymous."],
  },
  {
    heading: "9. Your choices and rights",
    points: ["You (or a parent or guardian, for a child) may ask us to:"],
    bullets: [
      "Tell you what personal information we hold and how it is used.",
      "Correct or update inaccurate or incomplete information.",
      "Delete your personal information, subject to information we must keep by law (such as payment records).",
      "Withdraw your consent for any use that relies on consent. This may mean we can no longer provide the workshop.",
    ],
  },
  {
    heading: "10. Security",
    points: [
      "We use reasonable safeguards to protect personal information, including encrypted connections (HTTPS), protection on forms, and payment handling through a certified payment partner. No system is completely secure, so we cannot guarantee absolute security.",
    ],
  },
  {
    heading: "11. Changes to this Privacy Policy",
    points: [
      "We may update this policy from time to time and will change the \"Last updated\" date at the top of this page. By continuing to use the Services after the changes take effect, you accept the updated policy.",
    ],
  },
  {
    heading: "12. Grievance and contact",
    points: [
      "To make a request, or if you have any question or complaint about your personal information, please email or call us using the details below, preferably from your registered email address. We may need to verify your identity first, and we will respond within a reasonable time.",
    ],
  },
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" intro={intro} sections={sections} />;
}