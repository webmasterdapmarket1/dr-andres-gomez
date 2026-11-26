import React, { useEffect } from 'react';
import { X, Award, ExternalLink, ShieldCheck, FileText, Lock } from 'lucide-react';
import { doctorProfile } from '@/data/doctor';

interface CredentialsModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDocId?: string;
}

export const CredentialsModal: React.FC<CredentialsModalProps> = ({
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/75 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="credentials-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-3xl border border-cream-300 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 bg-cream-50 border-b border-cream-300 flex items-start justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-medical-primary">
              <ShieldCheck className="w-4 h-4" />
              Respaldos Académicos y Gremiales Verificados
            </span>
            <h3
              id="credentials-modal-title"
              className="font-serif text-2xl font-bold text-navy-800"
            >
              Acreditaciones del Dr. Andrés Gómez
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-graphite-muted hover:text-navy-800 hover:bg-cream-200 transition-colors"
            aria-label="Cerrar ventana de acreditaciones"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          {doctorProfile.verifiedDocuments.map((doc) => (
            <div
              key={doc.id}
              className="p-4 rounded-2xl border border-cream-300 bg-cream-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-medical-primary flex-shrink-0" />
                  <h4 className="font-serif text-base font-bold text-navy-800">
                    {doc.title}
                  </h4>
                </div>
                <p className="text-xs font-semibold text-medical-primary">
                  {doc.issuer}
                </p>
                <p className="text-xs text-graphite-body leading-relaxed">
                  {doc.detail}
                </p>
              </div>

              {doc.status === 'available' && doc.pdfUrl ? (
                <a
                  href={doc.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary py-2 px-4 text-xs inline-flex items-center justify-center gap-1.5 flex-shrink-0"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Ver certificado</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-graphite-muted bg-white border border-cream-300 px-3 py-1.5 rounded-full flex-shrink-0">
                  <Lock className="w-3 h-3 text-medical-primary" />
                  <span>Constancia protegida</span>
                </span>
              )}
            </div>
          ))}

          <div className="p-3.5 rounded-xl bg-cream-100 border border-cream-300 text-[11px] text-graphite-body leading-relaxed flex items-start gap-2.5">
            <Lock className="w-4 h-4 text-medical-primary flex-shrink-0 mt-0.5" />
            <span>
              Por protección de datos personales (Ley 1581 de 2012), no se enlaza directamente al portal público de consulta por documento de identidad ni se exhiben documentos con número de cédula visible.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CredentialsModal;
