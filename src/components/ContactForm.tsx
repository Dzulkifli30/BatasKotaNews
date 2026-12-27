"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setSent(true); }
  if (sent) return <p className="rounded-lg border border-accent bg-surface p-4 text-sm">Terima kasih. Silakan kirim pesan Anda melalui email yang tersedia.</p>;
  return <form onSubmit={submit} className="space-y-5 rounded-lg border bg-surface p-6"><div><label htmlFor="name" className="text-sm font-medium">Nama</label><input id="name" name="name" required className="mt-2 w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:border-accent" /></div><div><label htmlFor="email" className="text-sm font-medium">Email</label><input id="email" name="email" type="email" required className="mt-2 w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:border-accent" /></div><div><label htmlFor="message" className="text-sm font-medium">Pesan</label><textarea id="message" name="message" required minLength={10} rows={5} className="mt-2 w-full resize-y rounded-md border bg-background px-3 py-2 text-sm outline-none focus:border-accent" /></div><button type="submit" className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-background hover:bg-accent-soft">Kirim pesan</button></form>;
}
