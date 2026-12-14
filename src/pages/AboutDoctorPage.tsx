import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  GraduationCap,
  ShieldCheck,
  Calendar,
  ExternalLink,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Clock,
  HeartHandshake,
  FileText,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import CredentialsModal from '@/components/ui/CredentialsModal';
import { doctorProfile } from '@/data/doctor';
import { siteConfig } from '@/data/siteConfig';

export const AboutDoctorPage: React.FC = () => {
  const [showAllCongresses, setShowAllCongresses] = useState(false);
  const [isCredentialsOpen, setIsCredentialsOpen] = useState(false);

  const displayedCongresses = showAllCongresses
    ? doctorProfile.congressTimeline
    : doctorProfile.congressTimeline.slice(0, 12);

  return (
    <div className="py-10 lg:py-16 space-y-16 lg:space-y-24">
      {/* =========================================================================
          HERO & BIOGRAPHY OVERVIEW
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading, Bio & Authority Numbers */}
          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              align="left"
              kicker="Trayectoria Quirúrgica y Formación Especializada"
              title="Dr. Andrés Gómez — Cirugía Plástica con *rigor* médico y calidez humana"
              subtitle={doctorProfile.shortBio}
            />

            <div className="space-y-4 text-sm text-graphite-body leading-relaxed">
              {doctorProfile.fullBio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Authority Numbers Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-cream-300">
              <div className="p-3 rounded-xl bg-white border border-cream-300 text-center">
                <span className="font-serif text-3xl font-bold text-medical-primary block">+16</span>
                <span className="text-[11px] font-semibold text-navy-800 block">Años Especialista</span>
              </div>
              <div className="p-3 rounded-xl bg-white border border-cream-300 text-center">
                <span className="font-serif text-3xl font-bold text-medical-primary block">29</span>
                <span className="text-[11px] font-semibold text-navy-800 block">Procedimientos</span>
              </div>
              <div className="p-3 rounded-xl bg-white border border-cream-300 text-center">
                <span className="font-serif text-3xl font-bold text-medical-primary block">+90%</span>
                <span className="text-[11px] font-semibold text-navy-800 block">Satisfacción</span>
              </div>
              <div className="p-3 rounded-xl bg-white border border-cream-300 text-center">
                <span className="font-serif text-3xl font-bold text-medical-primary block">100%</span>
                <span className="text-[11px] font-semibold text-navy-800 block">Quirófanos Habilitados</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link to="/agendar" className="btn-primary py-3 px-6 text-sm inline-flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Agendar Valoración con el Dr. Gómez</span>
              </Link>
              <button
                type="button"
                onClick={() => setIsCredentialsOpen(true)}
                className="btn-secondary py-3 px-5 text-sm inline-flex items-center gap-2"
              >
                <FileText className="w-4 h-4 text-medical-primary" />
                <span>Ver Certificados Oficiales</span>
              </button>
            </div>
          </div>

          {/* Right Column: Doctor Portrait & Official Badge */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-lg">
              <div className="relative flex justify-center">
                <div
                  className="absolute inset-x-6 top-6 bottom-8 rounded-full bg-medical-soft/35 blur-3xl pointer-events-none"
                  aria-hidden="true"
                />
                <img
                  src="/images/dr-gomez-hero-scrubs.png"
                  alt="Dr. Andrés Gómez, Especialista en Cirugía Plástica Corpas y SACPER"
                  className="relative z-10 w-full h-auto object-contain object-bottom drop-shadow-[0_18px_32px_rgba(20,30,50,0.12)] [mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)]"
                />
              </div>

              <div className="relative z-20 -mt-6 p-4 rounded-2xl bg-white border border-cream-300 shadow-sm space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-navy-800">
                    <ShieldCheck className="w-4 h-4 text-medical-primary" />
                    <span>Acreditaciones Oficiales</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsCredentialsOpen(true)}
                    className="text-[11px] font-bold text-medical-primary hover:underline"
                  >
                    Ver documentos →
                  </button>
                </div>
                <ul className="text-xs text-graphite-muted space-y-1">
                  <li>• Miembro de Número — Sociedad Colombiana de Cirugía Plástica (SCCP)</li>
                  <li>• Especialista SACPER — Buenos Aires, Argentina</li>
                  <li>• Miembro FILACP — Federación Ibero Latinoamericana</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          ACADEMIC FORMATION & TITLES
          ========================================================================= */}
      <section className="bg-white py-16 border-y border-cream-300/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Formación Académica"
            title="Títulos universitarios y *membresías* científicas acreditadas"
            subtitle="Formación médica y quirúrgica respaldada por instituciones académicas y sociedades científicas de Colombia e Iberoamérica."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {/* Degree 1 */}
            <div className="p-6 rounded-2xl bg-cream-50 border border-cream-300 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-medical-soft text-medical-primary flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div className="space-y-1 text-sm">
                <span className="text-xs font-bold text-medical-primary uppercase tracking-wider block">Pregrado Médico • 1999</span>
                <h3 className="font-serif text-xl font-bold text-navy-800">Médico y Cirujano General</h3>
                <p className="text-graphite-body font-medium">Escuela de Medicina Juan N. Corpas</p>
                <p className="text-xs text-graphite-muted">Bogotá D.C., Colombia • Formación médico-quirúrgica integral con enfoque humanístico y rigor bioético.</p>
                <a
                  href="/certificates/diploma-medico-cirujano-corpas-1999.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 pt-1 text-xs font-bold text-medical-primary hover:underline"
                >
                  Ver Diploma Juan N. Corpas (PDF) →
                </a>
              </div>
            </div>

            {/* Degree 2 */}
            <div className="p-6 rounded-2xl bg-cream-50 border border-cream-300 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-medical-soft text-medical-primary flex items-center justify-center flex-shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div className="space-y-1 text-sm">
                <span className="text-xs font-bold text-medical-primary uppercase tracking-wider block">Especialidad Quirúrgica • 2011</span>
                <h3 className="font-serif text-xl font-bold text-navy-800">Especialista en Cirugía Plástica y Reparadora</h3>
                <p className="text-graphite-body font-medium">SACPER — Asociación Médica Argentina</p>
                <p className="text-xs text-graphite-muted">Buenos Aires, Argentina • Especialización intensiva en cirugía reconstructiva, contorno corporal y armonización facial.</p>
                <a
                  href="/certificates/diploma-especialista-sacper.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 pt-1 text-xs font-bold text-medical-primary hover:underline"
                >
                  Ver Diploma SACPER (PDF) →
                </a>
              </div>
            </div>
          </div>

          {/* Memberships Wall */}
          <div className="mt-8 p-6 rounded-2xl bg-white border border-cream-300">
            <h4 className="font-serif text-lg font-bold text-navy-800 mb-4 text-center">
              Sociedades Científicas y Afiliaciones Profesionales
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              {doctorProfile.memberships.map((membership, idx) => (
                <div key={idx} className="flex items-center gap-2 p-3 rounded-xl bg-cream-50 border border-cream-200">
                  <CheckCircle2 className="w-4 h-4 text-medical-primary flex-shrink-0" />
                  <span className="font-medium text-navy-800">{membership}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SURGICAL PHILOSOPHY: MINIMAL SURGICAL TRAUMA
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Filosofía Médica"
          title="El principio del *mínimo* trauma quirúrgico y armonía natural"
          subtitle="La cirugía estética de excelencia no busca imponer formas artificiales, sino realzar la anatomía individual con el menor estrés tisular posible."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-12">
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md flex flex-col items-center">
              <div
                className="absolute inset-x-6 top-6 bottom-8 rounded-full bg-medical-soft/30 blur-3xl pointer-events-none"
                aria-hidden="true"
              />
              <img
                src="/images/dr-adndres-gomez-cirujano-plastico-ccoym-2017-min.webp"
                alt="Dr. Andrés Gómez en indumentaria quirúrgica CCOM"
                className="relative z-10 w-full max-w-[360px] h-auto object-contain object-bottom drop-shadow-[0_18px_32px_rgba(20,30,50,0.12)] [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)]"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {doctorProfile.philosophy.pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-cream-300 shadow-sm hover:shadow-elevated transition-all space-y-3"
              >
                <div className="w-10 h-10 rounded-full bg-medical-soft text-medical-primary flex items-center justify-center font-bold text-sm">
                  0{idx + 1}
                </div>
                <h3 className="font-serif text-lg font-bold text-navy-800">
                  {pillar.title}
                </h3>
                <p className="text-xs text-graphite-body leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          TIMELINE OF CONGRESSES & SCIENTIFIC UPDATES
          ========================================================================= */}
      <section className="bg-cream-50 py-16 border-y border-cream-300/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Actualización Continua"
            title="Congresos, simposios y *entrenamientos* internacionales"
            subtitle="Participación activa en congresos nacionales e internacionales de cirugía plástica, contorno corporal, trasplante capilar y cirugía íntima."
          />

          <div className="mt-12 space-y-4">
            {displayedCongresses.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-white border border-cream-300/80 shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <span className="font-serif text-lg font-bold text-medical-primary flex-shrink-0 w-16 text-right">
                    {item.year}
                  </span>
                  <div className="border-l border-cream-300 pl-4 space-y-0.5">
                    <h4 className="font-semibold text-xs text-navy-800">
                      {item.title}
                    </h4>
                    <span className="text-[11px] text-graphite-muted block">
                      {item.location}
                    </span>
                  </div>
                </div>
                {item.certificateUrl && (
                  <a
                    href={item.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold text-medical-primary hover:text-medical-hover bg-medical-soft/40 px-3 py-1.5 rounded-full flex-shrink-0 self-end sm:self-center"
                  >
                    <FileText className="w-3 h-3" />
                    <span>Certificado</span>
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button
              type="button"
              onClick={() => setShowAllCongresses(!showAllCongresses)}
              className="btn-secondary py-2.5 px-6 text-xs inline-flex items-center gap-2"
            >
              <span>{showAllCongresses ? 'Mostrar menos eventos' : 'Ver historial completo de congresos y entrenamientos'}</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showAllCongresses ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          INSTITUTIONAL BACKING: CCOM & ACCREDITED SURGICAL THEATER
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Operating Room / Clinic Infrastructure Video (Desktop & Mobile) */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border border-cream-300 shadow-elevated bg-navy-900">
              <video
                src="https://clinicacolombianaobesidad.com/wp-content/uploads/2025/01/Espacios-Clinica-Horizontal-17-01-2025.mp4"
                poster="/images/quirofano-acreditado.png"
                aria-label="Video de la infraestructura hospitalaria y espacios de la Clínica Colombiana de Obesidad y Metabolismo"
                className="hidden md:block w-full h-auto object-cover"
                autoPlay
                muted
                loop
                playsInline
                controls
                preload="metadata"
              />
              <video
                src="https://clinicacolombianaobesidad.com/wp-content/uploads/2024/12/Espacios-clinica-de-la-obesidad_vertical.mp4"
                poster="/images/quirofano-acreditado.png"
                aria-label="Video de la infraestructura hospitalaria y espacios de la Clínica Colombiana de Obesidad y Metabolismo"
                className="block md:hidden w-full h-auto object-cover"
                autoPlay
                muted
                loop
                playsInline
                controls
                preload="metadata"
              />
            </div>
          </div>

          {/* CCOM Backing Copy */}
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              align="left"
              kicker="Infraestructura Hospitalaria"
              title="Respaldo institucional de la Clínica Colombiana de *Obesidad* y Metabolismo"
              subtitle="Con 29 años de trayectoria institucional, toda intervención se lleva a cabo en quirófanos certificados bajo estrictas normas de bioseguridad y esterilización."
            />

            <div className="space-y-3 text-xs text-graphite-body leading-relaxed">
              <p>
                En articulación con la{' '}
                <a
                  href={siteConfig.contact.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-medical-primary hover:underline"
                  title="Ver ubicación de la Clínica Colombiana de Obesidad y Metabolismo en Google Maps"
                >
                  Clínica Colombiana de Obesidad y Metabolismo (CCOM)
                </a>
                , el Dr. Andrés Gómez vela por una infraestructura de salud de nivel hospitalario para cada paciente, evitando cualquier procedimiento en consultorios no autorizados.
              </p>
              <p>
                Cada cirugía cuenta con la presencia permanente de un médico especialista en Anestesiología y Reanimación, sala de recuperación monitorizada y tecnología médica de marcas líderes mundiales.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={siteConfig.contact.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-medical-primary hover:text-medical-hover"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Ver ubicación de la Clínica CCOM en Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={siteConfig.institutional.clinicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-navy-800 hover:text-medical-primary"
              >
                <span>Conocer más sobre el respaldo institucional de la Clínica CCOM</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SURGICAL NURSING TEAM: CONTINUOUS 1-ON-1 CARE
          ========================================================================= */}
      <section className="bg-cream-50 py-16 border-y border-cream-300/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <SectionHeading
                align="left"
                kicker="Acompañamiento Postquirúrgico 1 a 1"
                title="Enfermería especializada para una recuperación *segura* y confortable"
                subtitle="El cuidado postoperatorio es determinante para la evolución clínica. Nuestro equipo de enfermería te acompaña en cada etapa."
              />

              <div className="space-y-3 text-xs text-graphite-body leading-relaxed">
                <p>
                  Desde la salida de quirófano hasta los controles ambulatorios, el seguimiento es brindado por nuestro equipo de profesionales y auxiliares de enfermería, quienes aplican protocolos individualizados con drenajes linfáticos asistidos por radiofrecuencia Tensamax, ajuste ergonómico de fajas y control de cicatrización.
                </p>
                <p>
                  Nuestros pacientes disponen de una línea directa de guardia postquirúrgica activa 24 horas al día, 7 días a la semana, para resolver cualquier inquietud y brindar tranquilidad durante todo su proceso de recuperación.
                </p>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-navy-800">
                  <HeartHandshake className="w-4 h-4 text-medical-primary" />
                  <span>Trato humano cercano</span>
                </div>
                <span className="text-graphite-muted">•</span>
                <div className="flex items-center gap-2 text-xs font-semibold text-navy-800">
                  <Clock className="w-4 h-4 text-medical-primary" />
                  <span>Guardia 24/7</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-cream-300 shadow-sm space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-medical-primary">Etapa 1 • Quirófano y Recuperación Inmediata</span>
                <h4 className="font-serif text-lg font-bold text-navy-800">Monitorización Postanestésica</h4>
                <p className="text-xs text-graphite-body leading-relaxed">
                  Vigilancia continua por personal de enfermería entrenado durante las primeras horas posteriores al procedimiento.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-cream-300 shadow-sm space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-medical-primary">Etapa 2 • Postoperatorio Ambulatorio</span>
                <h4 className="font-serif text-lg font-bold text-navy-800">Drenajes, Tensamax y Control Clínico</h4>
                <p className="text-xs text-graphite-body leading-relaxed">
                  Sesiones asistidas por profesionales y auxiliares de enfermería enfocadas en desinflamación confortable y prevención de fibrosis.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          FINAL CTA: BOOK APPOINTMENT
          ========================================================================= */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <SectionHeading
          kicker="Comienza Hoy"
          title="Agenda tu cita de valoración con el *Dr. Gómez*"
          subtitle="Consulta de valoración presencial en Bogotá o teleconsulta virtual guiada si resides fuera de la ciudad."
        />

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Link to="/agendar" className="btn-primary py-3.5 px-8 text-sm inline-flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>Reserva tu cita de valoración</span>
          </Link>
          <Link to="/contacto" className="btn-secondary py-3.5 px-7 text-sm inline-flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>Ver Ubicación del Consultorio</span>
          </Link>
        </div>
      </section>

      <CredentialsModal
        isOpen={isCredentialsOpen}
        onClose={() => setIsCredentialsOpen(false)}
      />
    </div>
  );
};

export default AboutDoctorPage;
