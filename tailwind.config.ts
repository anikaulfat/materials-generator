import defaultTheme from "tailwindcss/defaultTheme";

const { height, width } = defaultTheme;

/** @type {import('tailwindcss').Config} */
export const content = [
  "./src/**/*.{js,ts,jsx,tsx}",
  "./app/**/*.{js,ts,jsx,tsx,mdx}",
  "./pages/**/*.{js,ts,jsx,tsx,mdx}",
  "./components/**/*.{js,ts,jsx,tsx,mdx}",
  "./src/**/*.{js,ts,jsx,tsx,mdx}",
];
export const theme = {
  extend: {
    boxShadow: {
      "dynamic-buttonshadow": "inset 0 3px 8px 0 #7AB8FF",
    },
    colors: {
      primary: {
        50: "#eff6ff",
      },
      home: {
        primary: "#FFFFFF",
        secondary: "#F1F1F1",
      },
      "mat-gen-primary": "var(--mat-gen-primary)",
      "mat-gen-primary-light": "var(--mat-gen-primary-light)",
      "mat-gen-primary-dark": "var(--mat-gen-primary-dark)",
      "mat-gen-primary-contrast": "var(--mat-gen-primary-contrast)",
      "mat-gen-primary-hover": "var(--mat-gen-primary-hover)",
      "mat-gen-tertiary": "var(--mat-gen-tertiary)",
      "mat-gen-tertiary-light": "var(--mat-gen-tertiary-light)",
      "mat-gen-danger-secondary": "var(--mat-gen-danger-secondary)",
      "mat-gen-toast": "var(--mat-gen-toast)",
      "mat-gen-danger": "var(--mat-gen-danger)",
      "mat-gen-success": "var(--mat-gen-success)",
      "mat-gen-success-Success-tirtiary": "var(--mat-gen-success-tirtiary)",
      "gray-200": "var(--gray-200)",
      "text-primary": "var(--text-primary)",
      btncolor: "#707070",
      text: {
        dark: "#333333",
        light: "#666666",
        gray: "#9AA5B5",
      },
    },
  },
  fontSize: {
    "heading-64px": [
      "64px",
      {
        lineHeight: "96px",
        fontWeight: "700",
      },
    ],
    heading: [
      "52px",
      {
        lineHeight: "100%",
        fontWeight: "600",
      },
    ],
    "heading-42px": [
      "42px",
      {
        lineHeight: "100%",
        fontWeight: "600",
      },
    ],
    "heading-40px": [
      "40px",
      {
        lineHeight: "52px",
        fontWeight: "500",
      },
    ],
    "heading-20px": [
      "20px",
      {
        lineHeight: "20px",
        fontWeight: "400",
      },
    ],
  },
  fontFamily: {
    arial: ["var(--font-arial)"],
    montserrat: ["var(--font-montserrat)"],
    formaDJRDisplay: ["var(--font-formaDJRDisplay)"],
  },
  keyframes: {
    slideDown: {
      from: { height: "0px" },
      to: { height: "var(--accordion-content-height)" },
    },
    slideUp: {
      from: { height: "var(--accordion-content-height)" },
      to: { height: "0px" },
    },
  },
  animation: {
    slideDown: "slideDown 300ms cubic-bezier(0.87, 0, 0.13, 1)",
    slideUp: "slideUp 300ms cubic-bezier(0.87, 0, 0.13, 1)",
  },
  minHeight: {
    ...height,
  },
  minWidth: {
    ...width,
  },
};
export const plugins = [];
export const future = {
  hoverOnlyWhenSupported: true,
};
