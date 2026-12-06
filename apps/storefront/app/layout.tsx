import Link from "next/link";
import type { Metadata } from "next";
import { storeConfig } from "@clavapalos/commerce";
import "../../../config/theme.css";
import "./globals.css";

export const metadata: Metadata = {
  title: `Tienda · ${storeConfig.name}`,
  description: `Tienda online de ${storeConfig.legalName}`,
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body>{children}<footer><div className="wrap"><strong>{storeConfig.name}</strong><p>Ferretería en Puerto de Mazarrón</p><nav aria-label="Información de la tienda" className="footer-links"><Link href="/horario">Horario</Link><Link href="/como-llegar">Cómo llegar</Link><Link href="/recogida">Recogida</Link><Link href="/aviso-legal">Aviso legal</Link><Link href="/privacidad">Privacidad</Link><Link href="/cookies">Cookies</Link><Link href="/condiciones-de-venta">Condiciones de venta</Link></nav></div></footer></body>
    </html>
  );
}
