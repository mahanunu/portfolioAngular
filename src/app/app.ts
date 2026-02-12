import { Component, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html'
})
export class App implements AfterViewInit {

  currentIndex = 0;

  ngAfterViewInit() {

    // ---------- THEME ----------
    const html = document.documentElement;
    const lightBtn = document.getElementById('lightBtn');
    const darkBtn = document.getElementById('darkBtn');

    const currentTheme = localStorage.getItem('theme') || 'dark';
    html.setAttribute('data-theme', currentTheme);

    const updateThemeButtons = (theme: string) => {
      lightBtn?.classList.toggle('active', theme === 'light');
      darkBtn?.classList.toggle('active', theme === 'dark');
    };

    updateThemeButtons(currentTheme);

    lightBtn?.addEventListener('click', () => {
      html.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
      updateThemeButtons('light');
    });

    darkBtn?.addEventListener('click', () => {
      html.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
      updateThemeButtons('dark');
    });

    // ---------- CAROUSEL ----------
    const carousel = document.getElementById('carousel');
    const cards = document.querySelectorAll('.project-card');
    const dotsContainer = document.getElementById('dots');

    cards.forEach((_, index) => {
      const dot = document.createElement('div');
      dot.classList.add('dot');
      if (index === 0) dot.classList.add('active');
      dot.onclick = () => goToSlide(index);
      dotsContainer?.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    const updateCarousel = () => {
      if (carousel) {
        carousel.style.transform = `translateX(-${this.currentIndex * 100}%)`;
      }
      dots.forEach((dot, i) =>
        dot.classList.toggle('active', i === this.currentIndex)
      );
    };

    const goToSlide = (index: number) => {
      this.currentIndex = index;
      updateCarousel();
    };

    const nextSlide = () => {
      this.currentIndex = (this.currentIndex + 1) % cards.length;
      updateCarousel();
    };

    document.getElementById('nextBtn')?.addEventListener('click', nextSlide);
    document.getElementById('prevBtn')?.addEventListener('click', () => {
      this.currentIndex =
        (this.currentIndex - 1 + cards.length) % cards.length;
      updateCarousel();
    });

    setInterval(nextSlide, 7000);

    // ---------- SCROLL ANIM ----------
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    });

    document
      .querySelectorAll('.fade-in')
      .forEach(el => observer.observe(el));
  }
}
