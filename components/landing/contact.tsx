"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { api } from "@/convex/_generated/api";
import { errorMessage } from "@/lib/errors";

export function ContactForm() {
  const submit = useMutation(api.contact.submit);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    try {
      await submit({ email, message });
      toast.success("Message sent. We'll be in touch!");
      setEmail("");
      setMessage("");
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-md flex-col gap-3">
      <Input type="email" required placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email" />
      <Textarea required minLength={3} maxLength={2000} placeholder="Say hello, report a bug, share an idea…" value={message} onChange={(e) => setMessage(e.target.value)} aria-label="Message" />
      <Button type="submit" disabled={busy} className="self-end">
        <Send /> {busy ? "Sending…" : "Send"}
      </Button>
    </form>
  );
}
