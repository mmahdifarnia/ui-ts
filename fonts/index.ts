import { EB_Garamond, Inter } from "next/font/google";
import localFont from "next/font/local";

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  preload: true,
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  preload: true,
  display: "swap",
});

const bostonian = localFont({
  src: [
    {
      path: "./boston/BostonRegular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./boston/BostonSemiBold.otf",
      weight: "600",
      style: "semibold",
    },
    {
      path: "./boston/BostonBold.otf",
      weight: "700",
      style: "bold",
    },
  ],
  variable: "--font-bostonian",
  display: "swap",
  preload: true,
});

export { ebGaramond, bostonian, inter };
