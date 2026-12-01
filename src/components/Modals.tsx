import React from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { WorkProject } from '../i18n/dictionary';
import { buildServiceWhatsAppMessage, formatWhatsAppDirectUrl } from '../utils/maksabLogic';
import { WhatsAppIcon } from './WhatsAppIcon';

interface WorkModalProps {
  project: WorkProject | null;
  onClose: () => void;
}

export const WorkModal: React.FC<WorkModalProps> = ({ project, onClose }) => {
  const { lang, t } = useLanguage();
  if (!project) return null;

  const waHref = formatWhatsAppDirectUrl(
    buildServiceWhatsAppMessage(project.title, lang)
  );

  return (
    <div
      className="fixed inset-0 z-[110] bg-black/90 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-modal-title"
    >
      <div className="w-full max-w-xl bg-[#0D0D0D] border border-white/25 p-6 sm:p-8 text-white">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/15">
          <div>
            <div className="font-mono-label text-xs text-[#FFDD00] mb-1">
              {project.market} · {project.year}
            </div>
            <h2 id="work-modal-title" className="font-display-en text-4xl text-white">
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.work.closeLabel}
            className="p-2 rounded-full border border-white/20 text-neutral-300 hover:border-[#FFDD00] hover:text-[#FFDD00] cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="mt-6 space-y-5">
          <div className="p-4 bg-black border border-[#FFDD00]">
            <div className="font-display-en text-3xl text-[#FFDD00]">{project.metric}</div>
            <div className="text-xs text-neutral-400 mt-1">{project.category}</div>
          </div>

          <p className="text-base text-neutral-200 leading-relaxed">
            {project.summary}
          </p>

          <div>
            <div className="font-mono-label text-[11px] text-neutral-400 mb-2">
              {lang === 'ar' ? 'الخدمات المتكاملة المنفذة' : 'INTEGRATED SERVICES DEPLOYED'}
            </div>
            <div className="flex flex-wrap gap-2 text-xs text-neutral-300">
              {project.servicesUsed.map((s) => (
                <span key={s} className="inline-flex items-center gap-1.5">
                  <span className="text-[#FFDD00]">·</span>
                  <span>{s}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-full border border-white/25 text-xs font-semibold text-white hover:border-white cursor-pointer"
          >
            {t.work.closeLabel}
          </button>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="whatsapp"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#FFDD00] text-black text-xs sm:text-sm font-bold hover:bg-white transition-colors cursor-pointer"
          >
            <WhatsAppIcon className="w-4 h-4" strokeWidth={1.5} />
            <span>{t.work.startSimilar}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
