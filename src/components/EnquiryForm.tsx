"use client";
import Link from "next/link";
import { App, AutoComplete, Button, Checkbox, Col, Form, Input, Row, Select } from "antd";
import { SendOutlined, WhatsAppOutlined, UserOutlined, PhoneOutlined, MailOutlined } from "@ant-design/icons";
import { areas, site } from "@/lib/content";

type Values = { name?: string; phone: string; email?: string; animal?: string; area?: string; message?: string; consent: boolean };

const towns = areas.flatMap((a) => a.towns.map((t) => ({ value: t, label: `${t} · ${a.region}` })));

/**
 * One form for every page.
 *  - "booking": the short form on the canine/equine pages (name, phone*, message)
 *  - "contact": the full form on the Contact page (adds email, animal, area)
 * No backend yet: it opens the visitor's email app with the enquiry filled in.
 * To send from the server instead, replace `submit` with a fetch to an API route.
 */
export default function EnquiryForm({ variant = "booking", animal }: { variant?: "booking" | "contact"; animal?: "Dog" | "Horse" }) {
  const [form] = Form.useForm<Values>();
  const { message } = App.useApp();
  const full = variant === "contact";

  const submit = (v: Values) => {
    const a = v.animal ?? animal ?? "General";
    const lines = [
      `Name: ${v.name || "-"}`,
      `Phone: ${v.phone}`,
      full && `Email: ${v.email || "-"}`,
      `Animal: ${a}`,
      full && `Area: ${v.area || "-"}`,
      "",
      v.message || "",
    ].filter((l) => l !== false);
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Enquiry — ${a}`)}&body=${encodeURIComponent(lines.join("\n"))}`;
    message.success("Opening your email app to send your enquiry…");
    form.resetFields();
  };

  const req = (msg: string) => [{ required: true, message: msg }];

  return (
    <Form form={form} layout="vertical" onFinish={submit} requiredMark size="large" scrollToFirstError>
      <Row gutter={16}>
        <Col xs={24} sm={12}>
          <Form.Item name="name" label="Your name" rules={full ? req("Please enter your name") : undefined}>
            <Input prefix={<UserOutlined className="text-ink/40" />} placeholder="Your name" autoComplete="name" />
          </Form.Item>
        </Col>
        <Col xs={24} sm={12}>
          <Form.Item name="phone" label="Phone number" rules={[...req("Please enter your phone number"), { pattern: /^[+\d][\d\s()-]{6,}$/, message: "Please enter a valid phone number" }]}>
            <Input prefix={<PhoneOutlined className="text-ink/40" />} placeholder="07…" inputMode="tel" autoComplete="tel" />
          </Form.Item>
        </Col>

        {full && (
          <>
            <Col xs={24}>
              <Form.Item name="email" label="Email address" rules={[{ type: "email", message: "Please enter a valid email" }]}>
                <Input prefix={<MailOutlined className="text-ink/40" />} placeholder="you@example.com" autoComplete="email" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item name="animal" label="Animal" rules={req("Please select an animal")}>
                <Select placeholder="Select…" options={[{ value: "Dog", label: "Dog" }, { value: "Horse", label: "Horse" }, { value: "Other", label: "Other" }]} />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item name="area" label="Your area" rules={req("Please enter your area")}>
                <AutoComplete
                  options={towns}
                  placeholder="Start typing your town…"
                  filterOption={(input, o) => String(o?.value).toLowerCase().includes(input.toLowerCase())}
                />
              </Form.Item>
            </Col>
          </>
        )}

        <Col xs={24}>
          <Form.Item name="message" label="Your message">
            <Input.TextArea rows={4} showCount maxLength={1000} placeholder="Tell Abigail a little about your animal and what you need help with" />
          </Form.Item>
        </Col>
        <Col xs={24}>
          <Form.Item
            name="consent"
            valuePropName="checked"
            rules={[{ validator: (_, v) => (v ? Promise.resolve() : Promise.reject(new Error("Please accept to continue"))) }]}
          >
            <Checkbox className="text-sm text-ink/70">
              I confirm I have read and agree to the <Link href="/privacy">Privacy Policy</Link> and <Link href="/terms">Terms &amp; Conditions</Link>, and I consent to Right Track Vet Physio contacting me regarding my enquiry.
            </Checkbox>
          </Form.Item>
        </Col>
      </Row>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="primary" htmlType="submit" icon={<SendOutlined />} className="sm:flex-1">Send Message</Button>
        {!full && (
          <Button href={site.whatsapp} target="_blank" icon={<WhatsAppOutlined />} className="sm:flex-1">Message on WhatsApp</Button>
        )}
      </div>
    </Form>
  );
}
