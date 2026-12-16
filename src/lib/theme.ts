import type { ThemeConfig } from "antd";

export const brand = {
  primary: "#239079",
  mint: "#94DBC8",
  teal: "#06555E",
  ink: "#0B1613",
  cream: "#F5F4EF",
  offwhite: "#F7F9F7",
};

export const antdTheme: ThemeConfig = {
  token: {
    colorPrimary: brand.primary,
    colorLink: brand.primary,
    colorText: brand.ink,
    borderRadius: 10,
    fontFamily: '"Nunito Variable", system-ui, sans-serif',
    fontSize: 15,
    controlHeight: 42,
  },
  components: {
    Button: { fontWeight: 600, primaryShadow: "none" },
    Drawer: { colorBgElevated: brand.ink },
    Collapse: { headerBg: "transparent" },
  },
};
