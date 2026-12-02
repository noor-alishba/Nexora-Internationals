import LegalPage from "@/components/sections/LegalPage";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Privacy Policy", description: `How ${site.name} collects, uses and protects your information.`, path: "/privacy-policy" });

// NOTE: template text — have it reviewed by a qualified legal professional before launch.
export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      label="Privacy Policy"
      path="/privacy-policy"
      updated="December 2026"
      sections={[
        { h: "Who we are", p: [`${site.name} (“we”, “us”) operates ${site.domain}. This policy explains how we handle personal information collected through this website.`] },
        { h: "Information we collect", p: ["Information you provide through our contact form — such as your name, email address, phone number, the service you are interested in and your message.", "Basic technical information such as browser type and pages visited, if analytics are enabled."] },
        { h: "How we use information", p: ["To respond to your enquiries, provide quotes and deliver services you request.", "To improve our website and services. We do not sell your personal information."] },
        { h: "Sharing", p: ["We share information only with trusted service providers who help us operate (for example email delivery or hosting), and only as needed to provide those services, or where required by law."] },
        { h: "Data retention & security", p: ["We keep enquiry information only as long as needed for the purposes above and use reasonable technical and organisational measures to protect it."] },
        { h: "Your rights", p: [`You may request access to, correction of or deletion of your personal information by contacting ${site.contact.email}.`] },
        { h: "Cookies & storage", p: ["This website uses your browser's session storage to remember interface preferences such as the sound on/off setting during your visit. It does not use advertising cookies."] },
        { h: "Contact", p: [`Questions about this policy? Email ${site.contact.email}.`] },
      ]}
    />
  );
}
