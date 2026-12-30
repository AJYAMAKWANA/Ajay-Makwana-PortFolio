import React, { useState } from "react";
import { Loader2, Mail, Phone, Send } from "lucide-react";
import emailjs from "emailjs-com";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { profile } from "@/data/portfolio";
import SocialLinks from "./SocialLinks";
import WhatsAppIcon from "./WhatsAppIcon";

const emptyForm = { name: "", email: "", subject: "", message: "" };

const fieldClass = "mt-1.5 rounded-xl border-input bg-background text-base";

const ContactSection = () => {
  const { toast } = useToast();
  const [form, setForm] = useState(emptyForm);
  const [sending, setSending] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      await emailjs.send(
        "service_j49xqhl",
        "template_wuvaymi",
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
        },
        "K1eViFmUb8AcjfakW",
      );
      toast({
        title: "Message sent",
        description: "Thank you. I'll reply to your email soon.",
      });
      setForm(emptyForm);
    } catch (error) {
      console.error("Email error:", error);
      toast({
        variant: "destructive",
        title: "Message not sent",
        description: `Please try again, or email me at ${profile.email}.`,
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section grid gap-10 xl:grid-cols-[1fr_1.25fr] xl:gap-14">
      <div>
        <h2 className="heading">Contact</h2>
        <p className="mt-3 max-w-[42ch] text-lg text-muted-foreground">
          Have a project or a role in mind? Message me on WhatsApp, or use the
          form.
        </p>
        <a
          href={profile.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn mt-6 w-full bg-[#25d366] text-side hover:bg-[#1fbd5a] sm:w-auto"
        >
          <WhatsAppIcon className="h-6 w-6" />
          WhatsApp {profile.phone}
        </a>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:hidden">
          <a href={profile.phoneHref} className="btn border bg-card">
            <Phone className="h-5 w-5 text-primary" aria-hidden />
            Call
          </a>
          <a href={`mailto:${profile.email}`} className="btn border bg-card">
            <Mail className="h-5 w-5 text-primary" aria-hidden />
            Email
          </a>
        </div>
        <p className="mt-5">
          <a className="inline-block break-all py-1 text-lg font-semibold hover:text-primary" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </p>
        <p className="text-muted-foreground">{profile.location}</p>
        <SocialLinks className="mt-5" linkClass="bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 rounded-3xl border bg-card p-6 md:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="name" className="text-base">Name</Label>
            <Input id="name" name="name" autoComplete="name" required value={form.name} onChange={handleChange} className={`h-12 ${fieldClass}`} />
          </div>
          <div>
            <Label htmlFor="email" className="text-base">Email</Label>
            <Input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={handleChange} className={`h-12 ${fieldClass}`} />
          </div>
        </div>
        <div>
          <Label htmlFor="subject" className="text-base">Subject</Label>
          <Input id="subject" name="subject" required value={form.subject} onChange={handleChange} className={`h-12 ${fieldClass}`} />
        </div>
        <div>
          <Label htmlFor="message" className="text-base">Message</Label>
          <Textarea id="message" name="message" required value={form.message} onChange={handleChange} className={`min-h-[150px] ${fieldClass}`} />
        </div>
        <button type="submit" disabled={sending} className="btn w-full bg-primary text-primary-foreground hover:bg-primary/85 disabled:opacity-60 sm:w-auto">
          {sending ? "Sending…" : "Send message"}
          {sending ? (
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
          ) : (
            <Send className="h-5 w-5" aria-hidden />
          )}
        </button>
      </form>
    </section>
  );
};

export default ContactSection;
