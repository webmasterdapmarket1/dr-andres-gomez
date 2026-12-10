import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PlayCircle } from 'lucide-react';
import type { VideoResultCase } from '@/data/cases';

interface VideoResultCardProps {
  item: VideoResultCase;
}

export const VideoResultCard: React.FC<VideoResultCardProps> = ({ item }) => {
  return (
    <article className="bg-white rounded-2xl overflow-hidden border border-cream-300 shadow-sm hover:shadow-elevated transition-all flex flex-col justify-between">
      <div>
        {/* Vertical 9:16 Video Container */}
        <div className="relative aspect-[9/16] bg-navy-950 overflow-hidden">
          <video
            src={item.videoUrl}
            controls
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
            aria-label={`Video testimonio de ${item.patientName} sobre ${item.procedureName}`}
          >
            Tu navegador no soporta la reproducción de video HTML5.
          </video>

          <div className="pointer-events-none absolute top-3 left-3 bg-navy-900/85 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 rounded-full inline-flex items-center gap-1 shadow-sm">
            <PlayCircle className="w-3 h-3 text-medical-soft" aria-hidden="true" />
            <span>Testimonio en Video</span>
          </div>

          <div className="pointer-events-none absolute top-3 right-3 bg-medical-primary/95 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
            {item.badge}
          </div>
        </div>

        {/* Card Content */}
        <div className="p-5 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs text-graphite-muted">
            <span className="font-semibold text-navy-800">{item.patientName}</span>
            <span className="text-[11px] font-medium text-medical-primary text-right">
              {item.patientMeta}
            </span>
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-graphite-muted block mb-0.5">
              Procedimiento realizado
            </span>
            <h4 className="font-serif text-lg font-bold text-navy-800 leading-snug">
              {item.procedureName}
            </h4>
          </div>

          <p className="text-xs text-graphite-body leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>

      <div className="p-5 pt-0">
        <Link
          to={`/procedimientos/${item.categorySlug}/${item.procedureSlug}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-medical-primary hover:text-medical-hover transition-colors"
        >
          <span>Conocer este procedimiento</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
};

export default VideoResultCard;
