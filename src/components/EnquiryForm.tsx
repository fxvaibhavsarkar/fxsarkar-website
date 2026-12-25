"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { InstagramIcon } from "./InstagramIcon";
import { instagramUrl } from "@/lib/portfolio-data";

const topics = [
  "Forex Mastery Program",
  "Market Analysis & XAUUSD",
  "1-on-1 Mentorship Query",
  "General Enquiry",
];

export function EnquiryForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [topic, setTopic] = useState(topics[0]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim() || submitting) return;

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          topic,
          message: message.trim(),
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Unable to submit your enquiry right now.");
        return;
      }

      setSubmitted(true);
    } catch {
      setError("Network error while sending enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setName("");
    setContact("");
    setTopic(topics[0]);
    setMessage("");
    setError(null);
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="luxury-card-gold p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="icon-medallion h-11 w-11 shrink-0">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ebbc4f]">Enquiry Recorded</p>
            <h3 className="mt-1 font-serif text-2xl text-[#f5f2ea]">Thank you, {name.trim()}.</h3>
            <p className="mt-2 text-[0.86rem] leading-6 text-[#cfc8b9]">
              Your enquiry has been recorded. Vaibhav SarKar will get back to you soon — or feel free to connect
              directly on Instagram.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold w-full sm:w-auto"
          >
            <InstagramIcon size={15} /> Follow on Instagram
          </a>
          <button type="button" onClick={handleReset} className="btn-outline w-full sm:w-auto">
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="luxury-card-gold space-y-4 p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#ebbc4f]">
            Your Name
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="mt-2 w-full rounded-[6px] border border-white/12 bg-[#0b0a08] px-4 py-3 text-[0.88rem] text-[#f5f2ea] placeholder:text-[#6f6a61] transition-colors focus:border-[#ebbc4f]/70 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="enquiry-contact" className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#ebbc4f]">
            Email or Instagram
          </label>
          <input
            id="enquiry-contact"
            type="text"
            required
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="@handle or email"
            className="mt-2 w-full rounded-[6px] border border-white/12 bg-[#0b0a08] px-4 py-3 text-[0.88rem] text-[#f5f2ea] placeholder:text-[#6f6a61] transition-colors focus:border-[#ebbc4f]/70 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-topic" className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#ebbc4f]">
          Topic
        </label>
        <select
          id="enquiry-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-2 w-full rounded-[6px] border border-white/12 bg-[#0b0a08] px-4 py-3 text-[0.88rem] text-[#f5f2ea] transition-colors focus:border-[#ebbc4f]/70 focus:outline-none"
        >
          {topics.map((t) => (
            <option key={t} value={t} className="bg-[#0b0a08] text-[#f5f2ea]">
              {t}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="enquiry-message" className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#ebbc4f]">
          Message
        </label>
        <textarea
          id="enquiry-message"
          rows={3}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask about market analysis, course details, or mentorship..."
          className="mt-2 w-full resize-none rounded-[6px] border border-white/12 bg-[#0b0a08] px-4 py-3 text-[0.88rem] text-[#f5f2ea] placeholder:text-[#6f6a61] transition-colors focus:border-[#ebbc4f]/70 focus:outline-none"
        />
      </div>

      {error && (
        <div className="flex items-start gap-2.5 border border-red-400/30 bg-red-950/30 px-4 py-3 text-[0.82rem] text-red-200">
          <AlertCircle size={16} className="mt-0.5 shrink-0 text-red-400" />
          <span>{error}</span>
        </div>
      )}

      <div className="pt-1">
        <button type="submit" disabled={submitting} className="btn-gold w-full disabled:cursor-not-allowed disabled:opacity-60">
          {submitting ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
          {submitting ? "Sending..." : "Send Enquiry"}
        </button>
      </div>
    </form>
  );
}
