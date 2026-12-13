// The frame around every page: header at the top, footer at the bottom.
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "IFRS 18 Ready — moving from IAS 1 to IFRS 18",
  description:
    "A practice site to help a finance team in Pakistan prepare for the move from IAS 1 to IFRS 18.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
