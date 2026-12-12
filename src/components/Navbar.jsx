import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { OriginWordmark } from './OriginLogo';
import useDialog from '../hooks/useDialog';
import useGlassTone from '../hooks/useGlassTone';
import useScrollSpy from '../hooks/useScrollSpy';

const NAV_LINKS = [
  { label: 'Story', href: '#story' },
  { label: 'Pillars', href: '#models' },
  { label: 'Pathway', href: '#cycle' },
  { label: 'Schools', href: '#schools' },
  { label: 'Opportunities', href: '#opportunities' },
  { label: 'Join', href: '#join' },
];

const SECTION_IDS = NAV_LINKS.map((item) => item.href.slice(1));

// Three bars that fold into an X (adapted from uiverse.io, Galahhad "old-falcon-43", MIT)
function MenuIcon({ open }) {
  const bar = 'absolute left-0 h-[2px] w-[18px] rounded-full bg-current transition-[top,transform,opacity] duration-300 ease-apple-out';
  return (
    <span className="relative block w-[18px] h-[14px]" aria-hidden="true">
      <span className={`${bar} ${open ? 'top-[6px] rotate-45' : 'top-0'}`} />
      <span className={`${bar} top-[6px] ${open ? 'opacity-0 translate-x-2' : ''}`} />
      <span className={`${bar} ${open ? 'top-[6px] -rotate-45' : 'top-[12px]'}`} />
    </span>
  );
}

export default function Navbar({ onOpenModal, onOpenHiring }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduce = useReducedMotion();
  const closeMenu = () => setMenuOpen(false);
  const menuRef = useDialog(menuOpen, closeMenu);
  // The bar turns light over white sections, like iOS glass adapting to its backdrop
  const light = useGlassTone() === 'light';
  const linkTone = light
    ? 'text-ink/70 hover:text-ink hover:bg-black/5'
    : 'text-white/75 hover:text-white hover:bg-white/10';
  // The section being read is filled in, in the bar and in the menu
  const [activeId, progressRef] = useScrollSpy(SECTION_IDS);
  const currentTone = light ? 'text-ink bg-black/[0.08]' : 'text-white bg-white/[0.16]';
  const isCurrent = (item) => item.href === `#${activeId}`;

  // Close first, so focus returns to the menu button before the next pop-up opens
  const fromMenu = (fn) => () => {
    setMenuOpen(false);
    requestAnimationFrame(fn);
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-5 pt-3 pointer-events-none">
        <div className={`glass-bar ${light ? 'glass-light' : ''} pointer-events-auto mx-auto max-w-[1180px] h-14 rounded-full flex items-center justify-between gap-3 pl-5 pr-1.5`}>
          <a href="#top" className="shrink-0 rounded-full">
            <OriginWordmark className="h-[18px] text-[15px]" color={light ? '#1d1d1f' : '#ffffff'} />
            <span className="sr-only">, back to top</span>
          </a>

          <nav aria-label="Sections" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isCurrent(item) ? 'location' : undefined}
                    className={`block px-3.5 py-2 rounded-full text-[14px] font-medium transition-colors ${isCurrent(item) ? currentTone : linkTone}`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenHiring}
                  className={`px-3.5 py-2 rounded-full text-[14px] font-medium transition-colors ${linkTone}`}
                >
                  Hiring
                </button>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onOpenModal('school')}
              className="btn btn-sm btn-accent hidden sm:inline-flex"
            >
              Start a club
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className={`lg:hidden btn btn-icon ${light ? 'text-ink hover:bg-black/5' : 'text-white hover:bg-white/10'}`}
            >
              <MenuIcon open={menuOpen} />
            </button>
          </div>

          {/* How far down the page: a hairline along the foot of the bar */}
          <span ref={progressRef} className="pointer-events-none absolute left-7 right-7 bottom-0 h-[2px] rounded-full overflow-hidden" aria-hidden="true">
            <span className="block h-full origin-left bg-accent" style={{ transform: 'scaleX(var(--progress, 0))' }} />
          </span>
        </div>
      </header>

      {/* Phone and tablet menu: a glass sheet under the bar */}
      <AnimatePresence>
        {menuOpen && (
          <div className="lg:hidden fixed inset-0 z-40">
            <motion.div
              className="absolute inset-0 bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              aria-hidden="true"
            />
            <motion.div
              id="site-menu"
              ref={menuRef}
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              tabIndex={-1}
              data-lenis-prevent
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: -8 }}
              animate={
                reduce
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 158, damping: 20 } }
              }
              exit={{ opacity: 0, scale: reduce ? 1 : 0.97, transition: { duration: 0.18 } }}
              style={{ transformOrigin: 'top right' }}
              className="glass-sheet absolute top-[76px] left-3 right-3 sm:left-auto sm:right-5 sm:w-[360px] rounded-panel p-3 max-h-[calc(100dvh-92px)] overflow-y-auto focus:outline-none"
            >
              <ul>
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={isCurrent(item) ? 'location' : undefined}
                      className={`flex items-center min-h-[48px] px-4 rounded-[18px] text-[19px] font-semibold tracking-[-0.02em] text-white hover:bg-white/10 transition-colors ${isCurrent(item) ? 'bg-white/[0.14]' : ''}`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={fromMenu(onOpenHiring)}
                    className="w-full flex items-center min-h-[48px] px-4 rounded-[18px] text-[19px] font-semibold tracking-[-0.02em] text-white hover:bg-white/10 transition-colors"
                  >
                    Hiring
                  </button>
                </li>
              </ul>
              <button
                type="button"
                onClick={fromMenu(() => onOpenModal('school'))}
                className="btn btn-lg btn-accent w-full mt-3"
              >
                Start an ORIGIN Club
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
