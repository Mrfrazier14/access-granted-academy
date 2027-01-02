import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Access Granted Academy | Help Desk, Networking, Software & Cybersecurity",
  description:
    "Practical help desk, network engineering, software engineering and cybersecurity education. Learn professional communication, ticketing, troubleshooting, AI and more with Access Granted Academy.",
};

export const viewport: Viewport = { themeColor: "#17191d", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
