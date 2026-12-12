import React, { useId } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import useDialog from '../hooks/useDialog';
import { useMediaQuery } from '../hooks/useViewport';

// Apple spring (duration 0.5s, bounce 0.2) in framer-motion terms
const SPRING = { type: 'spring', stiffness: 158, damping: 20, mass: 1 };
const EXIT = { duration: 0.22, ease: [0.4, 0, 1, 1] };

/**
 * The one pop-up shape for "view details": a bottom sheet on phones and a
 * centred panel from 640px up, in thick Liquid Glass over a dim scrim.
 * Escape, focus trap, scroll lock and focus return come from useDialog.
 */
export default function Sheet({
  open,
  onClose,
  title,
  kicker,
  children,
  footer,
  size = 'md',
  closeLabel = 'Close',
}) {
  const titleId = useId();
  const reduce = useReducedMotion();
  const phone = useMediaQuery('(max-width: 639px)');
  const dialogRef = useDialog(open, onClose);

  const width = size === 'lg' ? 'sm:max-w-[860px]' : size === 'sm' ? 'sm:max-w-[480px]' : 'sm:max-w-[640px]';

  const panelMotion = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : phone
    ? {
        initial: { y: '100%' },
        animate: { y: 0, transition: SPRING },
        exit: { y: '100%', transition: EXIT },
      }
    : {
        initial: { opacity: 0, scale: 0.94, y: 12 },
        animate: { opacity: 1, scale: 1, y: 0, transition: SPRING },
        exit: { opacity: 0, scale: 0.97, transition: EXIT },
      };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center sm:p-6">
          <motion.div
            className="absolute inset-0 scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            data-lenis-prevent
            {...panelMotion}
            className={`glass-sheet relative w-full ${width} max-h-[90dvh] sm:max-h-[86vh] flex flex-col rounded-t-sheet sm:rounded-sheet focus:outline-none`}
          >
            {/* Grabber: a visual cue that this is a sheet (phones) */}
            <div className="sm:hidden flex justify-center pt-2" aria-hidden="true">
              <span className="w-9 h-1.5 rounded-full bg-white/30" />
            </div>

            <motion.div
              initial={reduce ? false : { opacity: 0, filter: 'blur(8px)' }}
              animate={{
                opacity: 1,
                filter: 'blur(0px)',
                transition: { duration: 0.24, ease: [0.23, 1, 0.32, 1] },
                transitionEnd: { filter: 'none' },
              }}
              exit={
                reduce
                  ? { opacity: 0 }
                  : { opacity: 0, filter: 'blur(4px)', transition: { duration: 0.16, ease: [0.4, 0, 1, 1] } }
              }
              className="flex flex-col min-h-0 flex-1"
            >
              <div className="flex items-start justify-between gap-4 px-6 sm:px-8 pt-4 sm:pt-7 pb-4">
                <div className="min-w-0">
                  {kicker && <p className="text-[15px] font-medium text-white/60 mb-1">{kicker}</p>}
                  <h2
                    id={titleId}
                    className="font-display font-bold text-[26px] sm:text-[32px] leading-[1.1] tracking-[-0.03em] text-white text-balance"
                  >
                    {title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={closeLabel}
                  className="btn btn-icon well text-white shrink-0 -mr-2 hover:bg-white/15"
                >
                  <X />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto overscroll-contain px-6 sm:px-8 pb-8">
                {children}
              </div>

              {footer && (
                <div className="px-6 sm:px-8 py-4 border-t border-white/10 flex flex-wrap items-center gap-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
                  {footer}
                </div>
              )}
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/** A plain list with a small vermilion tick, for facts inside a sheet */
export function SheetList({ items }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[16px] leading-relaxed text-white/85">
          <span className="mt-[0.6em] w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Label and value pairs, for metadata inside a sheet */
export function SheetFacts({ facts }) {
  return (
    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 rounded-card well p-5">
      {facts.map(([label, value]) => (
        <div key={label}>
          <dt className="text-[13px] font-medium text-white/55">{label}</dt>
          <dd className="mt-0.5 text-[15px] text-white">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
