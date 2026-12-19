import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "La Correspondencia de Santa | Buzón del Polo Norte",
  description:
    "Escribe tu carta para Santa Claus, envíala al Polo Norte y recibe una postal navideña de respuesta.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#061021] text-[#f6efe2]">
        {children}
      </body>
    </html>
  );
}
