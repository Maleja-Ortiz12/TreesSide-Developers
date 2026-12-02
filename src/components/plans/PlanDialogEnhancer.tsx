'use client';

import { useEffect } from 'react';

/** Native fragments remain usable without JS; enhancement adds modal focus and scroll handling. */
export function PlanDialogEnhancer() {
  useEffect(() => {
    const dialogs = [...document.querySelectorAll<HTMLDialogElement>('[data-plan-dialogs] dialog')];
    let active: HTMLDialogElement | undefined;
    let trigger: HTMLElement | null = null;
    let previousOverflow = '';
    const find = (hash: string) => dialogs.find(dialog => `#${dialog.id}` === hash);
    const close = () => {
      if (!active) return;
      const closing = active;
      active = undefined;
      closing.close();
      document.body.style.overflow = previousOverflow;
      if (location.hash === `#${closing.id}`) history.replaceState(null, '', location.pathname + location.search);
      trigger?.focus({ preventScroll: true });
    };
    const open = (dialog: HTMLDialogElement, source?: HTMLElement) => {
      if (active === dialog) return;
      close();
      trigger = source ?? document.querySelector<HTMLElement>(`[data-plan-preview="${dialog.id}"] a[href="#${dialog.id}"]`);
      previousOverflow = document.body.style.overflow;
      active = dialog;
      document.body.style.overflow = 'hidden';
      dialog.showModal();
      dialog.scrollTop = 0;
      dialog.querySelector<HTMLButtonElement>('[data-plan-close]')?.focus();
    };
    const hashchange = () => { const dialog = find(location.hash); if (dialog) open(dialog); else close(); };
    const click = (event: MouseEvent) => {
      const anchor = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      const dialog = find(anchor.hash);
      if (!dialog) return;
      event.preventDefault();
      open(dialog, anchor);
      history.pushState(null, '', anchor.hash);
    };
    const cancel = (event: Event) => { event.preventDefault(); close(); };
    const closed = () => { if (active && !active.open) close(); };
    const backdrop = (event: MouseEvent) => {
      if (event.target !== active) return;
      const r = active.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) close();
    };
    dialogs.forEach(dialog => { dialog.addEventListener('cancel', cancel); dialog.addEventListener('close', closed); dialog.addEventListener('click', backdrop); });
    document.addEventListener('click', click);
    window.addEventListener('hashchange', hashchange);
    window.addEventListener('popstate', hashchange);
    hashchange();
    return () => {
      close();
      dialogs.forEach(dialog => { dialog.removeEventListener('cancel', cancel); dialog.removeEventListener('close', closed); dialog.removeEventListener('click', backdrop); });
      document.removeEventListener('click', click);
      window.removeEventListener('hashchange', hashchange);
      window.removeEventListener('popstate', hashchange);
    };
  }, []);
  return null;
}
