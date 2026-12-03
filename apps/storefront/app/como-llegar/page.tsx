import Link from "next/link";

export default function Page() {
  return <main className="wrap info-page"><Link className="info-breadcrumb" href="/">← Volver a la tienda</Link><div className="info-hero"><p className="info-eyebrow">ClavaPalos · Puerto de Mazarrón</p><h1>Encuentra tu ferretería</h1><p>Te esperamos en Puerto de Mazarrón.</p></div><div className="info-grid"><article className="info-card"><h2>Dirección</h2><p><strong>Ferretería ClavaPalos</strong><br />Calle del Martillo, 12<br />30860 Puerto de Mazarrón, Murcia</p><p>Consulta el horario antes de venir.</p><Link className="button" href="/horario">Ver horario</Link></article><article className="info-card"><h2>Recogida en tienda</h2><p>Elige recogida al tramitar tu cesta y consulta las opciones disponibles.</p><Link href="/recogida">Más información sobre la recogida →</Link></article></div><p className="info-note">Proyecto académico: datos de tienda ficticios y compra simulada.</p></main>;
}
