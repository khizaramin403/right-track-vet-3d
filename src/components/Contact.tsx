"use client";
import { Form, Input, Select, Button, message } from "antd";
import { Phone, Mail, MessageCircle, Send } from "lucide-react";
import { site, areas } from "@/lib/content";
import Section from "./Section";

type Values = { name: string; phone: string; animal: string; area?: string; message: string };

export default function Contact() {
  const [form] = Form.useForm<Values>();
  const [msg, ctx] = message.useMessage();

  // No backend yet: opens the user's email app with a prefilled enquiry. Swap for an API route / Resend later.
  const onFinish = (v: Values) => {
    const body = `Name: ${v.name}\nPhone: ${v.phone}\nAnimal: ${v.animal}\nArea: ${v.area ?? "-"}\n\n${v.message}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Enquiry — ${v.animal}`)}&body=${encodeURIComponent(body)}`;
    msg.success("Opening your email app…");
    form.resetFields();
  };

  const channels = [
    { icon: Phone, label: site.phone, href: site.phoneHref },
    { icon: MessageCircle, label: "WhatsApp", href: site.whatsapp },
    { icon: Mail, label: site.email, href: `mailto:${site.email}` },
  ];

  return (
    <Section id="contact" eyebrow="Get in touch" title="Book a session or ask a question" intro="Abigail is always happy to chat.">
      {ctx}
      <div className="grid gap-6 md:grid-cols-5 md:gap-10">
        <div className="flex flex-col gap-3 md:col-span-2">
          {channels.map(({ icon: I, label, href }) => (
            <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined}
              className="flex items-center gap-3 rounded-xl border border-ink/5 bg-white p-4 text-sm font-semibold break-all transition hover:border-brand/40">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand/10 text-brand"><I size={18} /></span>{label}
            </a>
          ))}
        </div>

        <div className="rounded-2xl border border-ink/5 bg-white p-5 shadow-sm md:col-span-3 md:p-7">
          <Form form={form} layout="vertical" requiredMark={false} onFinish={onFinish}>
            <div className="grid gap-x-4 sm:grid-cols-2">
              <Form.Item name="name" label="Your name" rules={[{ required: true, message: "Please enter your name" }]}>
                <Input placeholder="Jane Smith" autoComplete="name" />
              </Form.Item>
              <Form.Item name="phone" label="Phone" rules={[{ required: true, message: "Please enter a phone number" }]}>
                <Input placeholder="07…" inputMode="tel" autoComplete="tel" />
              </Form.Item>
              <Form.Item name="animal" label="Animal" rules={[{ required: true, message: "Please choose one" }]}>
                <Select placeholder="Select" options={[{ value: "Dog", label: "Dog" }, { value: "Horse", label: "Horse" }, { value: "Other", label: "Other" }]} />
              </Form.Item>
              <Form.Item name="area" label="Area">
                <Select placeholder="Select region" allowClear options={areas.map((a) => ({ value: a.region, label: a.region }))} />
              </Form.Item>
            </div>
            <Form.Item name="message" label="Message" rules={[{ required: true, message: "Tell us a little about your animal" }]}>
              <Input.TextArea rows={4} placeholder="Tell us about your animal and what you need help with" />
            </Form.Item>
            <Button type="primary" htmlType="submit" block icon={<Send size={15} />}>Send enquiry</Button>
          </Form>
        </div>
      </div>
    </Section>
  );
}
