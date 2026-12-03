import { ContactForm } from "@/components/ContactForm";
import { createPageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = createPageMetadata(
  `Contact ${SITE.name}`,
  `Get in touch with ${SITE.name} about creator tools, feedback, or support.`,
  "/contact",
);

export default function ContactPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="text-3xl font-semibold tracking-tight text-white">Contact Us</h1>
      <p className="mt-3 text-[15px] leading-7 text-zinc-300">
        This form never posts to a backend. It opens a mailto draft to{" "}
        <a className="text-cyan-300 underline" href={`mailto:${SITE.email}`}>
          {SITE.email}
        </a>{" "}
        so we can reply to your message.
      </p>
      <ContactForm />
    </article>
  );
}
