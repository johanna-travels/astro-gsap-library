import gsap from 'gsap';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let smoother: ScrollSmoother | undefined;

export function getScrollSmoother(): ScrollSmoother | undefined {
  return smoother ?? ScrollSmoother.get();
}

export function getScrollY(): number {
  return getScrollSmoother()?.scrollTop() ?? window.scrollY;
}

export function initScrollSmoother(): ScrollSmoother | undefined {
  const wrapper = document.querySelector('#smooth-wrapper');
  const content = document.querySelector('#smooth-content');

  if (!wrapper || !content || ScrollSmoother.get()) {
    return ScrollSmoother.get();
  }

  gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

  ScrollTrigger.config({ ignoreMobileResize: true });

  smoother = ScrollSmoother.create({
    wrapper: '#smooth-wrapper',
    content: '#smooth-content',
    smooth: 1,
    effects: true,
    smoothTouch: 0.1,
    normalizeScroll: true,
  });

  return smoother;
}
