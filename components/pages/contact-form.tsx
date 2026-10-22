"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/config/site.config";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const projectType = String(data.get("projectType") ?? "").trim();
    const details = String(data.get("details") ?? "").trim();
    const subject = `Project enquiry from ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Project type: ${projectType || "Not specified"}`,
      "",
      details,
    ].join("\n");

    window.location.href = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setMessage("Your email draft is ready. Please review and send it from your email application.");
  }

  return (
    <form onSubmit={handleSubmit} className="glass space-y-5 rounded-2xl p-6 sm:p-8">
      <div>
        <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-foreground">
          Your name
        </label>
        <input
          id="contact-name"
          name="name"
          autoComplete="name"
          required
          maxLength={100}
          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none placeholder:text-muted-foreground focus:border-secondary"
          placeholder="Name"
        />
      </div>
      <div>
        <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-foreground">
          Work email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none placeholder:text-muted-foreground focus:border-secondary"
          placeholder="you@company.com"
        />
      </div>
      <div>
        <label htmlFor="contact-project-type" className="mb-2 block text-sm font-medium text-foreground">
          What do you need help with?
        </label>
        <select
          id="contact-project-type"
          name="projectType"
          defaultValue=""
          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none focus:border-secondary"
        >
          <option value="">Choose a service (optional)</option>
          <option>AI automation or AI solution</option>
          <option>ERP, CRM or business system</option>
          <option>Web, mobile or SaaS product</option>
          <option>Cloud, data or integration</option>
          <option>Not sure yet</option>
        </select>
      </div>
      <div>
        <label htmlFor="contact-details" className="mb-2 block text-sm font-medium text-foreground">
          Tell us a little about the project
        </label>
        <textarea
          id="contact-details"
          name="details"
          required
          minLength={20}
          maxLength={5000}
          rows={6}
          className="w-full resize-y rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none placeholder:text-muted-foreground focus:border-secondary"
          placeholder="What are you trying to improve, and what would a successful outcome look like?"
        />
      </div>
      <Button type="submit" variant="gradient" size="lg" className="w-full sm:w-auto">
        Prepare email
      </Button>
      <p aria-live="polite" className="text-sm text-muted-foreground">
        {message || "This form opens an email draft on your device; it does not send your details automatically."}
      </p>
    </form>
  );
}
