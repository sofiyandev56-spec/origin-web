import { useEffect, useRef, useState } from 'react';

// Shared behaviour for every pop-up: Escape closes the top one only, focus moves
// in, stays in and returns to the opener, and the page behind cannot scroll.

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const stack = [];
let lenis = null;

// App hands over the smooth-scroll instance so an open dialog can pause it
export function registerLenis(instance) {
  lenis = instance;
  if (instance && stack.length) instance.stop();
}

// Lock <body>, not <html>: body already has overflow-x hidden, which would turn
// it into its own scroll container and unstick the sticky sections behind
function setScrollLock(locked) {
  document.body.style.overflow = locked ? 'hidden' : '';
  if (locked) lenis?.stop();
  else lenis?.start();
}

function handleKeyDown(e) {
  const top = stack[stack.length - 1];
  if (!top) return;

  if (e.key === 'Escape' && !e.isComposing) {
    e.preventDefault();
    top.close();
    return;
  }
  if (e.key !== 'Tab') return;

  const { node } = top;
  // Skip what Tab cannot land on: hidden, tabindex -1, or disabled by a fieldset
  const items = [...node.querySelectorAll(FOCUSABLE)].filter(
    (el) => el.getClientRects().length && el.tabIndex >= 0 && !el.matches(':disabled')
  );
  const first = items[0];
  const last = items[items.length - 1];
  const active = document.activeElement;
  const inside = node.contains(active);

  if (!items.length) {
    e.preventDefault();
    node.focus();
  } else if (e.shiftKey && (!inside || active === node || active === first)) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && (!inside || active === last)) {
    e.preventDefault();
    first.focus();
  }
}

/** Returns a ref for the dialog panel. Give that element tabIndex={-1}. */
export default function useDialog(isOpen, onClose) {
  const [node, setNode] = useState(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!isOpen || !node) return undefined;
    const opener = document.activeElement;
    const entry = { node, close: () => closeRef.current() };

    stack.push(entry);
    if (stack.length === 1) {
      document.addEventListener('keydown', handleKeyDown);
      setScrollLock(true);
    }
    node.focus({ preventScroll: true });

    return () => {
      stack.splice(stack.indexOf(entry), 1);
      if (!stack.length) {
        document.removeEventListener('keydown', handleKeyDown);
        setScrollLock(false);
      }
      if (opener instanceof HTMLElement && opener.isConnected) {
        opener.focus({ preventScroll: true });
      }
    };
  }, [isOpen, node]);

  return setNode;
}
