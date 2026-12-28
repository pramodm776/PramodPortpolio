import { useEffect } from 'react';
import { PROFILE } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="resume-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-sm sm:p-lg bg-surface/85 backdrop-blur-md"
    >
      <div className="max-w-4xl w-full max-h-[92vh] p-md sm:p-lg rounded-xl bg-surface-container border border-outline flex flex-col gap-md overflow-hidden shadow-[0_32px_80px_-20px_rgba(4,4,6,0.95)]">
        {/* Header */}
        <div className="flex items-center justify-between gap-md shrink-0">
          <div className="flex flex-col gap-xs min-w-0">
            <h3
              id="resume-modal-title"
              className="font-headline text-title-md sm:text-title-lg text-on-surface truncate"
            >
              {PROFILE.fullName} — Resume
            </h3>
            <p className="font-label text-label-sm text-on-surface-variant truncate">
              {PROFILE.institution} ({PROFILE.cohort}) · CGPA {PROFILE.cgpa}
            </p>
          </div>
          <button
            id="close-resume-modal"
            type="button"
            aria-label="Close resume preview"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-surface-container-high border border-outline flex items-center justify-center text-on-surface hover:border-cyan hover:text-cyan cursor-pointer shrink-0 transition-colors"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Key Stats Strip */}
        <div className="grid grid-cols-3 gap-sm shrink-0">
          <div className="px-md py-sm rounded-lg bg-surface border border-outline flex items-baseline justify-between gap-xs">
            <span className="font-label text-label-sm text-on-surface-variant">CGPA</span>
            <span className="font-display text-title-md sm:text-title-lg text-cyan tabular-nums">
              {PROFILE.cgpa}
            </span>
          </div>
          <div className="px-md py-sm rounded-lg bg-surface border border-outline flex items-baseline justify-between gap-xs">
            <span className="font-label text-label-sm text-on-surface-variant">DSA</span>
            <span className="font-display text-title-md sm:text-title-lg text-electric-blue tabular-nums">
              {PROFILE.dsaSolved}
            </span>
          </div>
          <div className="px-md py-sm rounded-lg bg-surface border border-outline flex items-baseline justify-between gap-xs">
            <span className="font-label text-label-sm text-on-surface-variant">Amazon ML</span>
            <span className="font-display text-title-md sm:text-title-lg text-on-surface tabular-nums">
              {PROFILE.amazonRank}
            </span>
          </div>
        </div>

        {/* Live Embedded Google Drive PDF Preview */}
        <div className="relative flex-1 min-h-[340px] sm:min-h-[480px] rounded-lg border border-outline bg-surface-container-lowest overflow-hidden">
          <iframe
            src={PROFILE.resumePreviewUrl}
            title={`${PROFILE.fullName} Resume PDF`}
            allow="autoplay"
            className="w-full h-full min-h-[340px] sm:min-h-[480px] border-0 bg-surface-container-lowest"
          />
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-sm shrink-0 pt-xs">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="zenz-btn-secondary inline-flex items-center gap-xs px-md py-sm rounded-DEFAULT bg-surface-container-high border border-outline text-on-surface font-body text-label-lg hover:border-cyan hover:text-cyan transition-colors"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              open_in_new
            </span>
            <span>Open in Google Drive</span>
          </a>

          <div className="flex flex-wrap items-center gap-sm">
            <button
              type="button"
              onClick={onClose}
              className="zenz-btn-secondary px-lg py-sm rounded-DEFAULT bg-surface-container-high border border-outline text-on-surface font-body text-label-lg cursor-pointer"
            >
              Close
            </button>
            <a
              href={PROFILE.resumeDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-component-variant="primary"
              className="inline-flex items-center gap-xs px-lg py-sm rounded-DEFAULT bg-accent-purple text-on-accent-purple font-body text-label-lg hover:bg-cyan hover:text-on-cyan"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                download
              </span>
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
