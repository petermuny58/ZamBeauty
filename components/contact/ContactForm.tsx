"use client";

import { Button } from "@/components/ui/Button";
import { contactWhatsappMessage } from "@/lib/messages";
import { whatsappLink } from "@/lib/format";
import { useState } from "react";

const topics = ["General", "Store enquiry", "Lost property", "Advertising", "Feedback"] as const;

export function ContactForm({ mallName, whatsapp }: { mallName: string; whatsapp: string }) {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = "Enter your name.";
    if (!topic) next.topic = "Choose a topic.";
    if (message.trim().length < 10) next.message = "Write at least 10 characters so we know how to help.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const text = contactWhatsappMessage({
      mallName,
      name: name.trim(),
      topic,
      message: message.trim(),
    });
    window.location.href = whatsappLink(whatsapp, text);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-2xl bg-white p-5 shadow-[var(--shadow-card)]">
      <div>
        <label htmlFor="name" className="text-sm font-semibold">
          Name
        </label>
        <input
          id="name"
          name="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          autoComplete="name"
          className="mt-1 w-full min-h-11 rounded-xl border border-line px-3"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name ? (
          <p id="name-error" className="mt-1 text-sm text-secondary">
            {errors.name}
          </p>
        ) : null}
      </div>
      <div>
        <label htmlFor="topic" className="text-sm font-semibold">
          Topic
        </label>
        <select
          id="topic"
          name="topic"
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
          className="mt-1 w-full min-h-11 rounded-xl border border-line bg-white px-3"
          aria-invalid={Boolean(errors.topic)}
          aria-describedby={errors.topic ? "topic-error" : undefined}
        >
          <option value="">Choose a topic</option>
          {topics.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        {errors.topic ? (
          <p id="topic-error" className="mt-1 text-sm text-secondary">
            {errors.topic}
          </p>
        ) : null}
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-semibold">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={5}
          className="mt-1 w-full rounded-xl border border-line px-3 py-2"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message ? (
          <p id="message-error" className="mt-1 text-sm text-secondary">
            {errors.message}
          </p>
        ) : null}
      </div>
      <Button type="submit">Send on WhatsApp</Button>
      <p className="text-sm text-muted">There is no inbox on this website. Sending opens WhatsApp with your message ready to go.</p>
    </form>
  );
}
