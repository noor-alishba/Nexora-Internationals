export const metadata = { title: "Page Not Found" };
import Button from "@/components/ui/Button";
import NetworkCanvas from "@/components/animations/NetworkCanvas";

export default function NotFound() {
  return (
    <section className="noise relative flex min-h-[90vh] items-center overflow-hidden bg-navy-950 pt-28 text-white">
      <div aria-hidden className="bg-grid-dark absolute inset-0" />
      <NetworkCanvas className="absolute inset-0 h-full w-full" density={0.7} />
      <div className="container-site relative">
        <p className="eyebrow text-blue-300">Error 404</p>
        <h1 className="mt-6 text-[clamp(6rem,22vw,18rem)] font-bold leading-[0.85] tracking-[-0.06em]">4<span className="text-red">0</span>4</h1>
        <p className="mt-6 max-w-md text-lg text-white/70">This page lost its connection. Let's get you back on the network.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/">Back to Home</Button>
          <Button href="/contact" variant="outline-light">Contact Us</Button>
        </div>
      </div>
    </section>
  );
}
