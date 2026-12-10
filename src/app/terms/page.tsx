import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "../components/LegalPage";

export const metadata: Metadata = {
  title: "Terms | SK Home Solutions",
  description: "The terms for using the SK Home Solutions website.",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="December 10, 2026">
      <p>
        These are the simple rules for using this website from SK Home Solutions
        (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By using the site or sending us the form, you agree
        to them.
      </p>

      <section>
        <h2>What this site is for</h2>
        <p>
          We buy houses in Colorado. This site lets homeowners tell us about a property they
          might want to sell. It&rsquo;s meant for homeowners and people who inherited a house,
          not for investors, agents or wholesalers.
        </p>
      </section>

      <section>
        <h2>Sending the form is not a contract</h2>
        <p>
          Filling out the form doesn&rsquo;t commit you to selling, and it doesn&rsquo;t commit
          us to buying. Any offer we make is only an offer until we both sign a written
          purchase agreement. We can&rsquo;t promise an offer, a price or a closing date before
          we&rsquo;ve reviewed the property.
        </p>
      </section>

      <section>
        <h2>Calls and texts</h2>
        <ul>
          <li>If you check the permission box, you agree that we may call and text you at the number you gave us about your property and a cash offer.</li>
          <li>Those calls may include calls from an automated assistant or calls that use an artificial or prerecorded voice. Calls may be recorded.</li>
          <li>Giving this permission is not required to sell your home to us.</li>
          <li>Message and data rates may apply. Reply <strong>STOP</strong> to any text to stop texts, or tell us on a call to stop calls.</li>
        </ul>
      </section>

      <section>
        <h2>Please give us accurate information</h2>
        <p>
          Only enter a phone number that belongs to you, and information about a property you
          own or have the right to sell. We may decline any request.
        </p>
      </section>

      <section>
        <h2>Your information</h2>
        <p>
          How we use what you share is explained in our{" "}
          <Link href="/privacy" className="underline underline-offset-2">Privacy Policy</Link>.
          We don&rsquo;t sell your data.
        </p>
      </section>

      <section>
        <h2>The fine print</h2>
        <p>
          This site is provided as is. We aren&rsquo;t responsible for losses from using it, to
          the extent the law allows. These terms are governed by Colorado law. If we change
          them, we&rsquo;ll update this page and the date at the top.
        </p>
      </section>
    </LegalPage>
  );
}
