// Fungsi untuk membuka popup
    function openModal(title, desc) {
        document.getElementById('modalTitle').innerText = title;
        document.getElementById('modalDesc').innerText = desc;
        document.getElementById('ebookModal').classList.add('active');
    }

    // Fungsi untuk menutup popup
    function closeModal() {
        document.getElementById('ebookModal').classList.remove('active');
    }

    // Menutup popup jika area luar (overlay) diklik
    document.getElementById('ebookModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });

(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Tutup navigasi' : 'Buka navigasi');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    items.forEach(item => observer.observe(item));
  } else {
    items.forEach(item => item.classList.add('is-visible'));
  }
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();

document.addEventListener("DOMContentLoaded", function () {

    const track = document.getElementById('testimonialTrack');
    const sliderContainer = document.getElementById('testimonialSlider');

    if (!track || !sliderContainer) return;

    const slides = track.querySelectorAll('.testimonial-slide');
    const dotsContainer = document.getElementById('testimonialDots');
    let currentSlide = 0;
    const slideInterval = 4000;
    let slideTimer;

    // Hitung berapa slide yang terlihat sekaligus (1 atau 2)
    function getVisibleCount() {
        const slideWidth = slides[0].offsetWidth;
        const containerWidth = sliderContainer.offsetWidth;
        return Math.max(1, Math.round(containerWidth / slideWidth));
    }

    // Slide maksimum yang bisa dicapai (agar tidak ada ruang kosong di akhir)
    function getMaxIndex() {
        return Math.max(0, slides.length - getVisibleCount());
    }

    // Buat dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('testimonial-dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => {
            goToSlide(index);
            resetTimer();
        });
        dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('.testimonial-dot');

    function goToSlide(index) {
        // Batasi index agar tidak melebihi slide terakhir yang valid
        const maxIndex = getMaxIndex();
        if (index > maxIndex) index = maxIndex;

        // ✅ KUNCI: geser sebesar posisi aktual slide (px), bukan %
        const offset = slides[index].offsetLeft;
        track.style.transform = `translateX(-${offset}px)`;

        dots.forEach(d => d.classList.remove('active'));
        dots[index]?.classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        const maxIndex = getMaxIndex();
        // Loop kembali ke awal jika sudah di ujung
        const nextIndex = currentSlide >= maxIndex ? 0 : currentSlide + 1;
        goToSlide(nextIndex);
    }

    function startTimer() {
        slideTimer = setInterval(nextSlide, slideInterval);
    }

    function resetTimer() {
        clearInterval(slideTimer);
        startTimer();
    }

    startTimer();

    sliderContainer.addEventListener('mouseenter', () => clearInterval(slideTimer));
    sliderContainer.addEventListener('mouseleave', startTimer);

    // ✅ Recalculate saat resize (misal dari mobile ke tablet)
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            goToSlide(Math.min(currentSlide, getMaxIndex()));
        }, 150);
    });
});
