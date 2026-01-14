import type { Metadata } from "next";
import "./globals.css";
import { CarouselProvider } from "@/contexts/CarouselContext";

export const metadata: Metadata = {
  title: "Instagram Carousel Generator",
  description: "Create beautiful Instagram carousels with ease",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <CarouselProvider>{children}</CarouselProvider>
      </body>
    </html>
  );
}
