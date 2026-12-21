import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import PageLayout from "@/components/PageLayout";
import FooterPage from "@/components/FooterPage";
import SocialMedia from "@/components/SocialMedia";

const fuente = Roboto({
  style: ["normal"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Clínica Dental Dra. Ingrid Abreu",
  description: "Clínica Dental Dra. Ingrid Abreu",
  icons: {
    icon: "/ClinicaDentalIngrid_Icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${fuente.className} flex flex-col min-h-dvh w-full`}
      >

        <div className="flex flex-col flex-1 w-full min-w-0">
          <PageLayout>
            {children}
          </PageLayout>
        </div>

        <SocialMedia />

        <FooterPage />

      </body>
    </html>
  );
}