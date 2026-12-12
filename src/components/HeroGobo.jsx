import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { HERO_CARDS } from '../data/originData';
import Sheet, { SheetList } from './Sheet';

// Pillars: six photo tiles; each opens a sheet with the full description
export default function HeroGobo({ onOpenModal }) {
  const [card, setCard] = useState(HERO_CARDS[0]);
  const [open, setOpen] = useState(false);

  return (
    <section data-tone="light" id="models" className="relative scroll-mt-20 bg-mist text-ink py-16 sm:py-24 md:py-36">
      <div className="max-w-[1240px] mx-auto px-5 md:px-10">
        <div className="max-w-[720px] mb-10 sm:mb-12 md:mb-16">
          <h2 className="t-section">Six pillars.</h2>
          <p className="t-lead mt-5 text-[#6e6e73]">
            How ORIGIN works inside a school, from the club itself to safeguarding.
          </p>
        </div>

        <ul className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {HERO_CARDS.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => {
                  setCard(item);
                  setOpen(true);
                }}
                aria-label={`${item.title}: details`}
                className="group relative block w-full aspect-[4/5] sm:aspect-[4/3.4] overflow-hidden rounded-card bg-black text-left text-white transition-transform duration-300 ease-apple-out active:scale-[0.98]"
              >
                <img
                  src={item.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover grayscale-[0.85] group-hover:grayscale-0 group-hover:scale-[1.04] transition-[filter,transform] duration-700 ease-apple-out"
                />
                <span
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0) 30%, rgba(0,0,0,0.4) 62%, rgba(0,0,0,0.86) 100%)' }}
                  aria-hidden="true"
                />
                <span className="absolute inset-x-0 bottom-0 p-3 sm:p-6 flex items-end justify-between gap-2 sm:gap-3">
                  <span className="min-w-0">
                    <span className="hidden sm:block text-[14px] text-white/70 mb-1">{item.tag}</span>
                    <span className="block font-display font-bold text-[15px] min-[400px]:text-[18px] sm:text-[26px] leading-[1.1] tracking-[-0.025em]">
                      {item.title}
                    </span>
                  </span>
                  <span
                    className="shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/90 text-black hidden min-[360px]:flex items-center justify-center group-hover:bg-white transition-colors"
                    aria-hidden="true"
                  >
                    <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title={card.title}
        kicker={card.tag}
        footer={
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              requestAnimationFrame(() => onOpenModal('school'));
            }}
            className="btn btn-accent w-full sm:w-auto"
          >
            Bring ORIGIN to your school
          </button>
        }
      >
        <img src={card.image} alt="" className="w-full aspect-[16/9] object-cover rounded-[20px] mb-6" />
        <p className="text-[17px] leading-relaxed text-white/85 mb-6">{card.summary}</p>
        <SheetList items={card.bullets} />
      </Sheet>
    </section>
  );
}
