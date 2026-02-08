import Header from "@/components/header";
import Footer from "@/components/footer/Footer"
import "./globals.css";
import { Dancing_Script, Cormorant_Garamond, Poppins } from "next/font/google";

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-heading",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: "Restaurant | Fine Dining Experience",
  description: "Experience the best in fine dining with exquisite dishes and a warm, inviting atmosphere.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dancingScript.variable} ${cormorant.variable} ${poppins.variable}`}>
      <body>
        <Header/>
        <main>{children}</main>
        <Footer/>
      </body>
    </html>
  );
}
