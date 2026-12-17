import type { ThemeConfig } from "antd";

// Brand colours from righttrackvetphysio.co.uk, used in a lighter, editorial way.
export const brand = {
  primary: "#239079",
  mint: "#94DBC8",
  teal: "#06555E",
  ink: "#0B1613",
  cream: "#F5F4EF",
  offwhite: "#FAFAF7",
};

const font = '"Nunito Variable", system-ui, -apple-system, "Segoe UI", sans-serif';

export const antdTheme: ThemeConfig = {
  token: {
    colorPrimary: brand.primary,
    colorLink: brand.primary,
    colorInfo: brand.teal,
    colorSuccess: brand.primary,
    colorText: brand.ink,
    colorTextSecondary: "rgba(11,22,19,.6)",
    colorBorder: "rgba(11,22,19,.12)",
    colorBorderSecondary: "rgba(11,22,19,.07)",
    colorBgLayout: brand.offwhite,
    borderRadius: 14,
    borderRadiusLG: 28,
    fontFamily: font,
    fontSize: 15,
    fontWeightStrong: 500,
    controlHeight: 44,
    controlHeightLG: 52,
    boxShadowTertiary: "0 1px 2px rgba(11,22,19,.04)",
  },
  components: {
    // Dark, fully rounded buttons — a clear departure from the current site's green blocks
    Button: {
      colorPrimary: brand.ink,
      colorPrimaryHover: brand.teal,
      colorPrimaryActive: brand.teal,
      borderRadius: 999,
      borderRadiusLG: 999,
      borderRadiusSM: 999,
      fontWeight: 500,
      primaryShadow: "none",
      defaultShadow: "none",
      paddingInlineLG: 26,
      contentFontSizeLG: 15,
    },
    Drawer: { colorBgElevated: brand.offwhite },
    Menu: {
      itemBg: "transparent",
      itemColor: "rgba(11,22,19,.68)",
      itemHoverColor: brand.ink,
      itemHoverBg: "rgba(11,22,19,.04)",
      itemSelectedColor: "#fff",
      itemSelectedBg: brand.ink,
      horizontalItemSelectedColor: "#fff",
      horizontalItemSelectedBg: brand.ink,
      horizontalItemHoverColor: brand.ink,
      itemBorderRadius: 999,
      horizontalItemBorderRadius: 999,
      itemHeight: 52,
      fontSize: 14,
      activeBarHeight: 0,
      activeBarBorderWidth: 0,
    },
    Card: { headerFontSize: 17, bodyPadding: 28, headerBg: "transparent" },
    Form: { labelFontSize: 13, labelColor: "rgba(11,22,19,.6)", verticalLabelPadding: "0 0 6px", itemMarginBottom: 20 },
    Input: { activeShadow: "0 0 0 4px rgba(148,219,200,.35)", paddingInlineLG: 16 },
    Select: { optionSelectedBg: "rgba(148,219,200,.25)" },
    Tag: { defaultBg: "transparent", defaultColor: brand.ink },
    Carousel: { dotActiveWidth: 26, dotWidth: 8, dotHeight: 4 },
    Alert: { withDescriptionPadding: "20px 24px" },
    FloatButton: { colorPrimary: brand.ink },
    Typography: { titleMarginBottom: 0, titleMarginTop: 0, fontWeightStrong: 500 },
  },
};
