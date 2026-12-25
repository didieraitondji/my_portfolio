"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sent");
  }

  return (
    <form
      className="relative z-10 space-y-6"
      onSubmit={handleSubmit}
      noValidate
    >
      <div>
        <label
          htmlFor="contact-name"
          className="mb-2 block font-label text-xs uppercase tracking-widest text-on-surface-variant"
        >
          Nom complet
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          placeholder="Jean Dupont"
          className="w-full rounded-xl border-none bg-surface-container-highest p-4 text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:ring-2 focus:ring-secondary/50"
        />
      </div>
      <div>
        <label
          htmlFor="contact-email"
          className="mb-2 block font-label text-xs uppercase tracking-widest text-on-surface-variant"
        >
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="jean@exemple.com"
          className="w-full rounded-xl border-none bg-surface-container-highest p-4 text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:ring-2 focus:ring-secondary/50"
        />
      </div>
      <div>
        <label
          htmlFor="contact-message"
          className="mb-2 block font-label text-xs uppercase tracking-widest text-on-surface-variant"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={4}
          placeholder="Décrivez votre projet..."
          className="w-full rounded-xl border-none bg-surface-container-highest p-4 text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:ring-2 focus:ring-secondary/50"
        />
      </div>
      {status === "sent" ? (
        <p className="text-center text-sm text-secondary" role="status">
          Merci — branche bientôt un envoi réel (API, Formspree, etc.).
        </p>
      ) : null}
      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-primary to-secondary py-4 font-headline font-bold text-on-primary-container shadow-[0_10px_20px_rgba(43,74,203,0.18)] transition-all hover:scale-[1.02] hover:shadow-[0_10px_30px_rgba(43,74,203,0.28)] active:scale-95 dark:shadow-[0_10px_20px_rgba(173,198,255,0.2)] dark:hover:shadow-[0_10px_30px_rgba(173,198,255,0.4)]"
      >
        Envoyer le message
        <span className="material-symbols-outlined" aria-hidden>
          arrow_forward
        </span>
      </button>
    </form>
  );
}
