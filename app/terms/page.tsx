import LegalPage from "@/components/sections/LegalPage";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Terms & Conditions", description: `Terms and conditions for using the ${site.name} website and services.`, path: "/terms" });

// NOTE: template text — have it reviewed by a qualified legal professional before launch.
export default function Terms() {
  return (
    <LegalPage
      title="Terms & Conditions"
      label="Terms & Conditions"
      path="/terms"
      updated="December 2026"
      sections={[
        { h: "Acceptance", p: [`By using ${site.domain} you agree to these terms. If you do not agree, please do not use the website.`] },
        { h: "Use of the website", p: ["You agree to use this website lawfully and not to interfere with its operation or attempt unauthorised access."] },
        { h: "Services", p: ["Information on this website describes our services in general terms. Specific scope, timelines, fees and deliverables are agreed in a separate written proposal or contract."] },
        { h: "Intellectual property", p: [`Website content, branding and the ${site.name} logo belong to ${site.name} unless stated otherwise. Project repositories linked from this site are governed by their own licences.`] },
        { h: "Third-party links", p: ["We link to third-party sites such as GitHub. We are not responsible for their content or policies."] },
        { h: "Disclaimer & liability", p: ["The website is provided “as is”. To the extent permitted by law, we are not liable for losses arising from use of the website."] },
        { h: "Changes", p: ["We may update these terms from time to time. The date above shows the latest revision."] },
        { h: "Contact", p: [`Questions about these terms? Email ${site.contact.email}.`] },
      ]}
    />
  );
}
