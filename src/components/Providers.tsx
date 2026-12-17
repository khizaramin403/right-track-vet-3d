"use client";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { App, ConfigProvider, FloatButton } from "antd";
import { WhatsAppOutlined } from "@ant-design/icons";
import { antdTheme } from "@/lib/theme";
import { site } from "@/lib/content";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AntdRegistry>
      <ConfigProvider theme={antdTheme}>
        <App>
          {children}
          <FloatButton href={site.whatsapp} target="_blank" type="primary" icon={<WhatsAppOutlined />} tooltip="Message on WhatsApp" aria-label="Message on WhatsApp" style={{ insetInlineEnd: 20, insetBlockEnd: 20, width: 52, height: 52 }} />
        </App>
      </ConfigProvider>
    </AntdRegistry>
  );
}
