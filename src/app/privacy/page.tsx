import type { Metadata } from "next";
import LegalPage from "../components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | SK Home Solutions",
  description: "How SK Home Solutions uses the information you share with us.",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 10, 2026">
      <p>
        This page explains, in plain language, what SK Home Solutions (&ldquo;we&rdquo;,
        &ldquo;us&rdquo;) does with the information you give us on this website.
      </p>

      <section>
        <h2>What we collect</h2>
        <ul>
          <li>What you type into our form: the property address, your connection to the property, what&rsquo;s going on with the house, its condition, your timeline, your name and your phone number.</li>
          <li>Whether you checked the box giving us permission to call and text you.</li>
          <li>Basic visit information, such as which ad or link brought you here and the device and browser you used.</li>
          <li>If we talk by phone, notes about the call. Calls may be recorded and summarized so we keep accurate notes.</li>
        </ul>
      </section>

      <section>
        <h2>How we use it</h2>
        <ul>
          <li>To call and text you about your property and a possible cash offer.</li>
          <li>If you checked the permission box, some of those calls may come from an automated assistant or use an artificial or prerecorded voice.</li>
          <li>To review your property and follow up about next steps.</li>
          <li>To see which of our ads work, using tools like the Meta (Facebook) pixel.</li>
        </ul>
      </section>

      <section>
        <h2>We don&rsquo;t sell your data</h2>
        <p>
          We do not sell, rent or trade your personal information. We only share it with the
          companies that help us run this service, such as our website host, our calling and
          texting providers and our customer records system, and only so they can do that work
          for us.
        </p>
      </section>

      <section>
        <h2>How to stop calls and texts</h2>
        <ul>
          <li>Reply <strong>STOP</strong> to any text from us and we&rsquo;ll stop texting you.</li>
          <li>Tell us on any call that you don&rsquo;t want more calls, and we&rsquo;ll stop calling.</li>
          <li>Giving permission to be called is never required to sell your home to us.</li>
        </ul>
      </section>

      <section>
        <h2>Deleting your information</h2>
        <p>
          Ask us on a call or by text and we&rsquo;ll delete the information you gave us, unless
          we have to keep part of it by law (for example, records of a completed sale).
        </p>
      </section>

      <section>
        <h2>Keeping it safe</h2>
        <p>
          Your information is sent over a secure connection and stored with providers that
          protect it. No system is perfect, but we only collect what we need to help you sell
          your house.
        </p>
      </section>

      <section>
        <h2>Changes</h2>
        <p>
          If we change this policy we&rsquo;ll update this page and the date at the top.
        </p>
      </section>
    </LegalPage>
  );
}
