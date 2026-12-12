import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronRight, Search, Shuffle } from 'lucide-react';
import Sheet, { SheetFacts } from './Sheet';
import { BUILDER_CYCLE } from '../data/originData';
import { IDEA_CATEGORIES, IDEAS_CHECKED } from '../data/ideas';

/**
 * Idea Box: built-in idea starters by category, real funded companies as examples, and an
 * optional AI helper for out-of-the-box ideas.
 *
 * Props
 * - onAskAI(prompt, { signal }): optional. Returns a promise of { ideas: [...] } or throws.
 *   Each idea may be a string or { title, problem | description | summary, firstStep }.
 *   Without it, the out-of-the-box box says the AI helper is coming soon.
 * - id: the section's id (default "ideas").
 */

const MAX_PROMPT = 300;
const SLOW_MS = 8000; // after this, say the AI is taking longer than usual
const PREVIEW_STARTERS = 8;
const PREVIEW_FUNDED = 4;

const STAGE_NAME = Object.fromEntries(BUILDER_CYCLE.map((s) => [s.id, s.title]));
const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const formatDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return dateFormat.format(new Date(y, m - 1, d));
};

// Round-robin across categories, so the first cards under "All" are all different
function roundRobin(key) {
  const out = [];
  const longest = Math.max(...IDEA_CATEGORIES.map((c) => c[key].length));
  for (let i = 0; i < longest; i += 1) {
    for (const c of IDEA_CATEGORIES) {
      if (c[key][i]) out.push({ ...c[key][i], categoryId: c.id, categoryLabel: c.label });
    }
  }
  return out;
}
const STARTERS = roundRobin('starters');
const FUNDED = roundRobin('funded');

// Lower case, with every dash typed or printed the same
const plain = (text) => text.toLowerCase().replace(/[–—]/g, '-');
const matches = (text, query) =>
  plain(query)
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => text.includes(word));
const starterText = (s) => plain(`${s.title} ${s.problem} ${s.who} ${s.tags.join(' ')} ${s.categoryLabel}`);
const fundedText = (f) => plain(`${f.name} ${f.what} ${f.categoryLabel}`);

// Looks like an email address or a phone number: the AI box will not send it
const CONTACT_DETAILS = /[^\s@]+@[^\s@]+\.[^\s@]+|(?:\+?\d[\s-]?){10,}/;

// Accept strings or simple objects from the AI, and keep only short plain text
function readIdeas(result) {
  if (!result || !Array.isArray(result.ideas)) throw new Error('Unexpected reply from the AI helper');
  const text = (v, max) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, max) : null);
  return result.ideas
    .slice(0, 6)
    .map((item) => {
      if (typeof item === 'string') return { title: null, summary: text(item, 600), firstStep: null };
      if (!item || typeof item !== 'object') return null;
      return {
        title: text(item.title, 120),
        summary: text(item.problem ?? item.description ?? item.summary, 500),
        firstStep: text(item.firstStep, 400),
      };
    })
    .filter((idea) => idea && (idea.title || idea.summary));
}

function StarterCard({ starter, showCategory, onOpen }) {
  return (
    // The title is the button; its ::after covers the card so the whole card responds
    <li className="group relative surface-dark rounded-card min-w-0 p-5 sm:p-6 flex flex-col transition-[background-color,transform] duration-200 ease-apple-out hover:bg-[#1c1c1f] motion-safe:active:scale-[0.98] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-[3px] has-[:focus-visible]:outline-[#0a84ff]">
      {showCategory && <p className="text-[13px] font-medium text-white/55">{starter.categoryLabel}</p>}
      <h3 className="mt-1 text-[17px] sm:text-[19px] font-semibold leading-snug tracking-[-0.02em] text-white text-balance">
        <button
          type="button"
          onClick={() => onOpen(starter)}
          className="text-left focus-visible:outline-none after:absolute after:inset-0 after:rounded-card after:content-['']"
        >
          {starter.title}
        </button>
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-white/65 line-clamp-3">{starter.problem}</p>
      <p className="mt-auto pt-4 flex items-center justify-between gap-3 text-[14px]">
        <span className="text-white/55">
          Starts at <span className="text-white">{STAGE_NAME[starter.stage]}</span>
        </span>
        <ChevronRight className="w-5 h-5 text-white/35 shrink-0 group-hover:text-white/70 transition-colors" aria-hidden="true" />
      </p>
    </li>
  );
}

function FundedCard({ company, showCategory }) {
  return (
    <li className="surface-dark rounded-card p-5 sm:p-6 min-w-0">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <h4 className="text-[17px] font-semibold tracking-[-0.02em] text-white">{company.name}</h4>
        <span className="rounded-full well px-2.5 py-0.5 text-[12px] font-medium text-white/80">Real company</span>
      </div>
      {showCategory && <p className="mt-1 text-[13px] text-white/55">{company.categoryLabel}</p>}
      <p className="mt-2 text-[15px] leading-relaxed text-white/70">{company.what}</p>
      <p className="mt-3 text-[15px] leading-relaxed text-white">
        <span className="text-white/55">Funding reported: </span>
        {company.funding}
      </p>
      <a
        href={company.source}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-1 text-[14px] text-white/75 link-quiet break-words"
      >
        Source: {company.sourceName}, checked {formatDate(company.checked)}
        <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" /> {/* slop-ok: the arrow says the link leaves the site */}
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </li>
  );
}

function AskAI({ onAskAI, prompt, setPrompt, textareaRef }) {
  const promptId = useId();
  const noteId = useId();
  const countId = useId();
  const [state, setState] = useState({ status: 'idle', ideas: [] });
  const requestRef = useRef(0);
  const controllerRef = useRef(null);
  const formRef = useRef(null);
  const submitRef = useRef(null);

  // Forget any request still running when the box goes away
  useEffect(
    () => () => {
      requestRef.current += 1;
      controllerRef.current?.abort();
    },
    []
  );

  if (!onAskAI) {
    return (
      <p ref={textareaRef} tabIndex={-1} className="mt-4 text-[15px] leading-relaxed text-white/70 rounded-[8px]">
        The AI helper is coming soon. Until then, browse the starters above or press Surprise me.
      </p>
    );
  }

  const trimmed = prompt.trim();
  const hasContact = CONTACT_DETAILS.test(prompt);
  const busy = state.status === 'loading' || state.status === 'slow';

  async function ask(e) {
    e.preventDefault();
    if (busy || trimmed.length < 3 || hasContact) return;
    const id = (requestRef.current += 1);
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    setState({ status: 'loading', ideas: [] });
    const slowTimer = setTimeout(() => {
      if (requestRef.current === id) setState((s) => (s.status === 'loading' ? { ...s, status: 'slow' } : s));
    }, SLOW_MS);
    try {
      const result = await onAskAI(trimmed.slice(0, MAX_PROMPT), { signal: controller.signal });
      if (requestRef.current !== id) return;
      setState({ status: 'done', ideas: readIdeas(result) });
    } catch {
      if (requestRef.current !== id) return;
      setState({ status: 'error', ideas: [] });
    } finally {
      clearTimeout(slowTimer);
    }
  }

  function stop() {
    requestRef.current += 1;
    controllerRef.current?.abort();
    setState({ status: 'idle', ideas: [] });
    submitRef.current?.focus(); // the Stop button is about to disappear
  }

  function retry() {
    submitRef.current?.focus(); // the Try again button is about to disappear
    formRef.current?.requestSubmit();
  }

  return (
    <form ref={formRef} onSubmit={ask} className="mt-5" noValidate>
      <p id={noteId} className="rounded-control well px-4 py-3 text-[14px] leading-relaxed text-white/85">
        AI ideas are generated and may be wrong. Do not type your name or personal details.
      </p>
      <label htmlFor={promptId} className="block mt-4 text-[15px] font-medium text-white">
        Describe the kind of idea you want
      </label>
      <textarea
        ref={textareaRef}
        id={promptId}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value.slice(0, MAX_PROMPT))}
        maxLength={MAX_PROMPT}
        rows={3}
        aria-describedby={`${noteId} ${countId}`}
        aria-invalid={hasContact || undefined}
        placeholder="For example: something to help students who travel far to school"
        className="mt-2 w-full rounded-control bg-white/[0.07] border border-white/15 px-4 py-3 text-[16px] leading-relaxed text-white placeholder:text-white/45 resize-y min-h-[96px] transition-colors focus:border-white/70 focus:bg-white/[0.1]"
      />
      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[13px]">
        <span className={hasContact ? 'text-accent' : 'text-white/55'}>
          {hasContact ? 'That looks like an email or phone number. Remove it before asking.' : 'Plain words work best.'}
        </span>
        <span id={countId} className="tabular-nums text-white/55">
          {prompt.length}/{MAX_PROMPT}
          <span className="sr-only"> characters</span>
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        {/* Not disabled while busy, so keyboard focus stays on it; ask() ignores repeat presses */}
        <button
          ref={submitRef}
          type="submit"
          className="btn btn-white"
          disabled={trimmed.length < 3 || hasContact}
          aria-disabled={busy || undefined}
        >
          {busy ? 'Finding ideas…' : 'Get ideas'}
        </button>
        {busy && (
          <button type="button" onClick={stop} className="btn btn-ghost-dark">
            Stop
          </button>
        )}
      </div>

      <div aria-live="polite" className="mt-5">
        {state.status === 'loading' && <p className="text-[15px] text-white/70">Looking for ideas…</p>}
        {state.status === 'slow' && (
          <p className="text-[15px] text-white/70">This is taking longer than usual. You can wait or press Stop.</p>
        )}
        {state.status === 'error' && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <p className="text-[15px] text-white/80 min-w-0">
              Something went wrong and no ideas came back. Try again, or browse the starters above.
            </p>
            <button type="button" onClick={retry} className="btn btn-sm btn-ghost-dark">
              Try again
            </button>
          </div>
        )}
        {state.status === 'done' && state.ideas.length === 0 && (
          <p className="text-[15px] text-white/80">
            No ideas came back for that. Try describing the problem or the people differently.
          </p>
        )}
        {state.status === 'done' && state.ideas.length > 0 && (
          <p className="text-[14px] text-white/60">
            {state.ideas.length} AI-generated {state.ideas.length === 1 ? 'idea' : 'ideas'}. Check them with a teacher
            or mentor before you start.
          </p>
        )}
      </div>
      {state.status === 'done' && state.ideas.length > 0 && (
        <ul className="mt-3 space-y-3">
          {state.ideas.map((idea, i) => (
            <li key={i} className="rounded-card well p-5 min-w-0">
              <span className="text-[12px] font-medium text-white/55">AI-generated</span>
              {idea.title && (
                <h4 className="mt-1 text-[17px] font-semibold tracking-[-0.02em] text-white break-words">{idea.title}</h4>
              )}
              {idea.summary && (
                <p className="mt-1 text-[15px] leading-relaxed text-white/80 break-words">{idea.summary}</p>
              )}
              {idea.firstStep && (
                <p className="mt-2 text-[15px] leading-relaxed text-white/80 break-words">
                  <span className="text-white/55">First step: </span>
                  {idea.firstStep}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}

export default function IdeaBox({ onAskAI, id = 'ideas' }) {
  const reduce = useReducedMotion();
  const searchId = useId();
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [showAllStarters, setShowAllStarters] = useState(false);
  const [showAllFunded, setShowAllFunded] = useState(false);
  const [selected, setSelected] = useState(STARTERS[0]);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [aiOpened, setAiOpen] = useState(false);
  const aiOpen = aiOpened || !onAskAI; // without the helper, its "coming soon" note always shows
  const [prompt, setPrompt] = useState('');
  const searchRef = useRef(null);
  const textareaRef = useRef(null);
  const aiPanelRef = useRef(null);
  const focusAiRef = useRef(false);

  const searching = query.trim() !== '';
  const starters = useMemo(
    () =>
      STARTERS.filter(
        (s) => (category === 'all' || s.categoryId === category) && (!searching || matches(starterText(s), query))
      ),
    [category, query, searching]
  );
  const funded = useMemo(
    () =>
      FUNDED.filter(
        (f) => (category === 'all' || f.categoryId === category) && (!searching || matches(fundedText(f), query))
      ),
    [category, query, searching]
  );
  const activeCategory = IDEA_CATEGORIES.find((c) => c.id === category);
  const collapsed = category === 'all' && !searching;
  const visibleStarters = collapsed && !showAllStarters ? starters.slice(0, PREVIEW_STARTERS) : starters;
  const visibleFunded = collapsed && !showAllFunded ? funded.slice(0, PREVIEW_FUNDED) : funded;
  const nothingFound = searching && starters.length === 0 && funded.length === 0;

  // Move focus into the AI box once a button has opened it
  useEffect(() => {
    if (aiOpen && focusAiRef.current) {
      focusAiRef.current = false;
      textareaRef.current?.focus();
    }
  }, [aiOpen]);

  function chooseCategory(next) {
    setCategory(next);
    setShowAllStarters(false);
    setShowAllFunded(false);
  }

  function openStarter(starter) {
    setSelected(starter);
    setSheetOpen(true);
  }

  // A random starter from the current category (or all), never the one just shown
  function surprise() {
    const pool = STARTERS.filter((s) => category === 'all' || s.categoryId === category);
    const others = pool.length > 1 ? pool.filter((s) => s.id !== selected.id) : pool;
    openStarter(others[Math.floor(Math.random() * others.length)]);
  }

  function openAI(seed) {
    if (seed && !prompt.trim()) setPrompt(seed.slice(0, MAX_PROMPT));
    if (aiOpen) {
      textareaRef.current?.focus();
    } else {
      focusAiRef.current = true;
      setAiOpen(true);
    }
  }

  const sameCategory = STARTERS.filter((s) => s.categoryId === selected.categoryId);

  return (
    <section id={id} className="relative scroll-mt-20 bg-black text-white pt-14 pb-20 md:pt-20 md:pb-36">
      <div className="max-w-[1080px] mx-auto px-5 md:px-10">
        <div className="max-w-[720px]">
          <h2 className="t-section">Find an idea worth building.</h2>
          <p className="t-lead mt-4 sm:mt-5 text-white/65">
            Start from a real problem. Browse idea starters you can test at school, and see real
            companies that raised funding in the same space.
          </p>
        </div>

        {/* Find an idea */}
        <div className="mt-8 sm:mt-10 flex flex-col min-[430px]:flex-row gap-2.5 max-w-[560px]">
          <div className="relative flex-1 min-w-0">
            <label htmlFor={searchId} className="sr-only">
              Find an idea by topic, problem or keyword
            </label>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-white/45"
              aria-hidden="true"
            />
            <input
              ref={searchRef}
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find an idea"
              autoComplete="off"
              className="w-full min-h-[48px] pl-11 pr-4 rounded-full bg-white/[0.07] border border-white/15 text-[16px] text-white placeholder:text-white/45 transition-colors focus:border-white/70 focus:bg-white/[0.1]"
            />
          </div>
          <button type="button" onClick={surprise} className="btn btn-ghost-dark min-h-[48px] shrink-0">
            <Shuffle />
            <span>Surprise me</span>
          </button>
        </div>

        {/* Categories: one scrolling row on phones, wrapped from 640px */}
        <div
          role="group"
          aria-label="Idea categories"
          className="mt-3 -mx-5 px-5 py-1 flex gap-2 overflow-x-auto sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {[{ id: 'all', label: 'All' }, ...IDEA_CATEGORIES].map((c) => {
            const active = category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => chooseCategory(c.id)}
                aria-pressed={active}
                className={`btn btn-sm shrink-0 ${active ? 'text-[#0a0a0a]' : 'btn-ghost-dark'}`}
              >
                {active && (
                  <motion.span
                    layoutId="idea-category-platter"
                    transition={
                      reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }
                    }
                    className="absolute inset-0 -z-10 rounded-full bg-white"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{c.label}</span>
              </button>
            );
          })}
        </div>

        <p role="status" className="sr-only">
          {searching
            ? `${starters.length} ${starters.length === 1 ? 'idea' : 'ideas'} and ${funded.length} ${
                funded.length === 1 ? 'company' : 'companies'
              } found`
            : ''}
        </p>

        {activeCategory && !searching && <p className="mt-6 text-[17px] text-white/70">{activeCategory.blurb}</p>}

        {/* Nothing found: offer to clear, widen, or ask the AI helper */}
        {nothingFound && (
          <div className="mt-8 surface-dark rounded-card p-6 flex flex-col gap-4">
            <p className="text-[17px] text-white/80 break-words">
              No idea here matches “{query.trim()}”{activeCategory ? ` in ${activeCategory.label}` : ''}.
            </p>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => openAI(query.trim())} className="btn btn-white">
                Ask for an out-of-the-box idea
              </button>
              {activeCategory && (
                <button type="button" onClick={() => chooseCategory('all')} className="btn btn-ghost-dark">
                  Search all categories
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  searchRef.current?.focus();
                }}
                className="btn btn-ghost-dark"
              >
                Clear search
              </button>
            </div>
          </div>
        )}

        {/* Idea starters */}
        {starters.length > 0 && (
          <div className="mt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="t-title">Idea starters</h3>
              <p className="text-[14px] text-white/55 tabular-nums">
                {starters.length} {starters.length === 1 ? 'idea' : 'ideas'}
              </p>
            </div>
            <p className="mt-2 text-[15px] text-white/60 max-w-[620px]">
              Each one names a problem, who has it, and a first step you can test at school for little or
              no money.
            </p>
            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
              {visibleStarters.map((s) => (
                <StarterCard key={s.id} starter={s} showCategory={category === 'all'} onOpen={openStarter} />
              ))}
            </ul>
            {collapsed && starters.length > PREVIEW_STARTERS && (
              <button
                type="button"
                onClick={() => setShowAllStarters((v) => !v)}
                aria-expanded={showAllStarters}
                className="btn btn-ghost-dark mt-5"
              >
                {showAllStarters ? 'Show fewer ideas' : `Show all ${starters.length} ideas`}
              </button>
            )}
          </div>
        )}

        {/* Real funded companies */}
        {funded.length > 0 && (
          <div className="mt-16">
            <h3 className="t-title">Real companies that raised funding</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-white/60 max-w-[680px]">
              These are real companies, shown as examples of funded work in this space. They are not
              endorsements or ORIGIN partners. Funding is as the linked source reported it at the time,
              and a company may have changed since. Sources checked on {formatDate(IDEAS_CHECKED)}.
            </p>
            <ul className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              {visibleFunded.map((f) => (
                <FundedCard key={f.id} company={f} showCategory={category === 'all'} />
              ))}
            </ul>
            {collapsed && funded.length > PREVIEW_FUNDED && (
              <button
                type="button"
                onClick={() => setShowAllFunded((v) => !v)}
                aria-expanded={showAllFunded}
                className="btn btn-ghost-dark mt-5"
              >
                {showAllFunded ? 'Show fewer companies' : `Show all ${funded.length} companies`}
              </button>
            )}
          </div>
        )}

        {/* Out-of-the-box: the AI helper, secondary to the built-in starters */}
        <div ref={aiPanelRef} className="mt-16 surface-dark rounded-panel p-6 sm:p-8 scroll-mt-24">
          <h3 className="t-title">Want something different?</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-white/65 max-w-[620px]">
            If none of the starters fit, describe what you care about and the AI helper will suggest
            out-of-the-box ideas.
          </p>
          {aiOpen ? (
            <AskAI onAskAI={onAskAI} prompt={prompt} setPrompt={setPrompt} textareaRef={textareaRef} />
          ) : (
            <button type="button" onClick={() => openAI()} className="btn btn-ghost-dark mt-5">
              Ask for an out-of-the-box idea
            </button>
          )}
        </div>
      </div>

      <Sheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={selected.title}
        kicker={selected.categoryLabel}
        footer={
          <>
            <a href={`/#stage-${selected.stage}`} className="btn btn-white w-full sm:w-auto">
              Read the {STAGE_NAME[selected.stage]} stage
            </a>
            {sameCategory.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  const others = sameCategory.filter((s) => s.id !== selected.id);
                  setSelected(others[Math.floor(Math.random() * others.length)]);
                }}
                className="btn btn-ghost-dark w-full sm:w-auto"
              >
                <Shuffle />
                Another idea like this
              </button>
            )}
          </>
        }
      >
        <p className="text-[17px] leading-relaxed text-white/85">{selected.problem}</p>
        <div className="mt-6">
          <SheetFacts
            facts={[
              ['Who has it', selected.who],
              ['Starts at', `${STAGE_NAME[selected.stage]} stage`],
            ]}
          />
        </div>
        <h3 className="mt-6 text-[15px] font-medium text-white/60">Your first step</h3>
        <p className="mt-1 text-[17px] leading-relaxed text-white">{selected.firstStep}</p>
        {selected.care && (
          <p className="mt-5 flex gap-3 text-[15px] leading-relaxed text-white/80">
            <span className="mt-[0.55em] w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
            <span>
              <span className="font-semibold text-white">With an adult: </span>
              {selected.care}
            </span>
          </p>
        )}
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Topics">
          {selected.tags.map((tag) => (
            <li key={tag} className="rounded-full well px-3 py-1 text-[13px] text-white/75">
              {tag}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[14px] leading-relaxed text-white/55">
          Ask a teacher before you run any survey or event, and never collect names, phone numbers or
          other personal details for a test.
        </p>
      </Sheet>
    </section>
  );
}
