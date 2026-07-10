import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with The Blank Edit team.",
};

export default function ContactPage() {
  return (
    <div className="container-prose py-14">
      <h1 className="font-serif text-4xl font-semibold">Contact</h1>
      <div className="prose-edit mt-8">
        <p>
          Have a question, correction, or suggestion? We read everything.
        </p>
        <p>
          Email us at{" "}
          <a
            href={`mailto:${site.email}`}
            className="text-clay hover:text-clay-dark"
          >
            {site.email}
          </a>
        </p>
        <p>
          We are especially interested in hearing from POD sellers and screen printers who
          have real-world experience with blanks we cover — your input makes our
          comparisons better.
        </p>
      </div>
    </div>
  );
}
