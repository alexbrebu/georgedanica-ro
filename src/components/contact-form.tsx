"use client";

import { useState } from "react";
import { site } from "@/data/site";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export function ContactForm({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(dict.contact.mailSubject(name));
    const body = encodeURIComponent(
      `${message}\n\n— ${name}${email ? ` (${email})` : ""}`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}&cc=${site.emailTechnical}`;
  }

  const field =
    "w-full rounded border border-gray-700 bg-space-800 px-4 py-3 text-white placeholder:text-gray-500 outline-none transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-300">
          {dict.contact.name}
        </label>
        <input
          id="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={dict.contact.namePlaceholder}
          className={field}
        />
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-300">
          {dict.contact.email}
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={dict.contact.emailPlaceholder}
          className={field}
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-gray-300">
          {dict.contact.message}
        </label>
        <textarea
          id="message"
          required
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={dict.contact.messagePlaceholder}
          className={`${field} resize-none`}
        />
      </div>
      <button
        type="submit"
        className="nasa-button w-full"
      >
        {dict.contact.send}
      </button>
      <p className="text-center text-xs text-gray-500">{dict.contact.note}</p>
    </form>
  );
}
