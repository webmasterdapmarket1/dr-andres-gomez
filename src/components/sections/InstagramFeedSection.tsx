import React from 'react';
import { Instagram, ExternalLink, Image as ImageIcon } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { siteConfig } from '@/data/siteConfig';

const FEED_SLOTS = [
  { id: 'ig-slot-1', label: 'Educación Médica' },
  { id: 'ig-slot-2', label: 'Tecnología Láser' },
  { id: 'ig-slot-3', label: 'Resultados Clínicos' },
  { id: 'ig-slot-4', label: 'Acompañamiento 24/7' },
];

export const InstagramFeedSection: React.FC = () => {
  const instagramUrl = siteConfig.social.instagram;

  return (
    <section
      id="instagram-feed"
      className="bg-cream-100 py-16 lg:py-24"
      data-wp-instagram-feed="@clinicaobesidadymetabolismo"
      data-wp-instagram-url={instagramUrl}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Instagram Oficial"
          title="Acompaña nuestro día a día en *Instagram*"
          subtitle="Contenido educativo, avances en tecnología láser, cuidados postoperatorios y novedades de la clínica directamente desde @clinicaobesidadymetabolismo."
        />

        {/* Contenedor referenciado para conexión futura con plugin de WordPress */}
        <div className="mt-12 bg-white rounded-2xl border border-cream-300 shadow-sm p-6 sm:p-8">
          {/* Encabezado de perfil */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-cream-300/70">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-medical-soft text-medical-primary flex items-center justify-center flex-shrink-0">
                <Instagram className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-lg font-bold text-navy-800 hover:text-medical-primary transition-colors block"
                >
                  @clinicaobesidadymetabolismo
                </a>
                <span className="text-xs text-graphite-muted block">
                  Clínica Colombiana de Obesidad y Metabolismo • Bogotá, Colombia
                </span>
              </div>
            </div>

            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary py-2.5 px-5 text-xs inline-flex items-center justify-center gap-2 self-start sm:self-auto"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
              <span>Ver perfil oficial</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Grilla de referencia del Feed (reemplazable por shortcode/widget del plugin en WordPress) */}
          <div
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-6"
            aria-label="Referencia del feed de Instagram de @clinicaobesidadymetabolismo"
          >
            {FEED_SLOTS.map((slot) => (
              <a
                key={slot.id}
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square rounded-xl bg-cream-50 border border-dashed border-cream-300 hover:border-medical-primary/60 transition-colors flex flex-col items-center justify-center p-4 text-center"
              >
                <div className="w-10 h-10 rounded-full bg-white border border-cream-300 text-medical-primary flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <ImageIcon className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold text-navy-800 group-hover:text-medical-primary transition-colors">
                  {slot.label}
                </span>
                <span className="text-[11px] text-graphite-muted mt-1">
                  @clinicaobesidadymetabolismo
                </span>
              </a>
            ))}
          </div>

          <p className="text-[11px] text-graphite-muted text-center mt-6">
            Espacio referenciado para el feed dinámico de Instagram (conexión mediante plugin en WordPress).
          </p>
        </div>

        <div className="text-center mt-8">
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-bold text-medical-primary hover:text-medical-hover transition-colors"
          >
            <span>Seguir a @clinicaobesidadymetabolismo en Instagram</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default InstagramFeedSection;
