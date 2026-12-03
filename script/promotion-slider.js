export default class PromotionSlider {
  constructor(containerSelector) {
    this.wrapper = document.querySelector(containerSelector);
    if (!this.wrapper) return;

    this.container = this.wrapper.querySelector('#slidesContainer');
    this.slides    = this.wrapper.querySelectorAll('.slide');
    this.dots      = [];
    this.current   = 0;
    this.total     = this.slides.length;
    this.timer     = null;
    this.touchX    = 0;

    this._init();
  }

  _init() {
    // Dots
    const fragment = document.createDocumentFragment();
    this.slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'dot';
      dot.setAttribute('aria-label', `Slajd ${i + 1}`);
      dot.addEventListener('click', () => this._goTo(i));
      fragment.appendChild(dot);
      this.dots.push(dot);
    });
    this.wrapper.querySelector('#dotsContainer').appendChild(fragment);

    // Przyciski
    this.wrapper.querySelector('#prevBtn')?.addEventListener('click', () => this._prev());
    this.wrapper.querySelector('#nextBtn')?.addEventListener('click', () => this._next());

    // Swipe
    this.container.addEventListener('touchstart', e => { this.touchX = e.touches[0].clientX; }, { passive: true });
    this.container.addEventListener('touchend',   e => {
      const diff = this.touchX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) diff > 0 ? this._next() : this._prev();
    }, { passive: true });

    // Pauza na hover
    this.wrapper.addEventListener('mouseenter', () => clearInterval(this.timer));
    this.wrapper.addEventListener('mouseleave', () => this._autoplay());

    this._update();
    this._autoplay();
  }

  _update() {
    this.container.style.transform = `translateX(-${this.current * 100}%)`;
    this.dots.forEach((d, i) => d.classList.toggle('active', i === this.current));
  }

  _next() { this.current = (this.current + 1) % this.total; this._update(); }
  _prev() { this.current = (this.current - 1 + this.total) % this.total; this._update(); }
  _goTo(i) { this.current = i; this._update(); }

  _autoplay() {
    clearInterval(this.timer);
    this.timer = setInterval(() => this._next(), 4000);
  }
}