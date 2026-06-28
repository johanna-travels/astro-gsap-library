import { getScrollSmoother } from '@library/scripts/gsap/scroll-smoother';

function getHeaderOffset(): number {
  return document.querySelector<HTMLElement>('[data-site-header]')?.offsetHeight ?? 0;
}

export function initSandboxNav(): void {
  const toggle = document.querySelector<HTMLInputElement>('[data-nav-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-nav-menu]');

  if (!toggle || !menu) return;

  toggle.addEventListener('change', () => {
    const open = toggle.checked;
    menu.setAttribute('aria-hidden', open ? 'false' : 'true');
    toggle.setAttribute('aria-checked', open ? 'true' : 'false');
    document.body.classList.toggle('nav-open', open);
  });

  menu.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();

      const hash = link.getAttribute('href');
      if (!hash) return;

      const target = document.querySelector<HTMLElement>(hash);
      if (!target) return;

      toggle.checked = false;
      menu.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-checked', 'false');
      document.body.classList.remove('nav-open');

      const smoother = getScrollSmoother();
      const offset = getHeaderOffset();

      if (smoother) {
        smoother.scrollTo(target, true, `top top-=${offset}`);
      } else {
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }

      history.pushState(null, '', hash);
    });
  });
}
