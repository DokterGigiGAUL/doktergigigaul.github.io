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


    document.addEventListener("DOMContentLoaded", function() {
        const track = document.getElementById('testimonialTrack');
        const sliderContainer = document.getElementById('testimonialSlider');
        
        if (track && sliderContainer) {
            const slides = track.querySelectorAll('.testimonial-slide');
            const dotsContainer = document.getElementById('testimonialDots');
            let currentSlide = 0;
            const slideInterval = 4000; // 4 detik
            let slideTimer;

            // 1. Buat Titik Navigasi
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

            // 2. Fungsi Menggeser (Slide Left)
            function goToSlide(index) {
                // Hitung posisi X (index * -100%)
                const translateX = -(index * 100);
                
                // Terapkan transform ke track
                track.style.transform = `translateX(${translateX}%)`;

                // Update status dot aktif
                dots.forEach(dot => dot.classList.remove('active'));
                dots[index].classList.add('active');
                
                currentSlide = index;
            }

            // 3. Fungsi Slide Berikutnya
            function nextSlide() {
                // Jika sudah di slide terakhir, kembali ke awal (0)
                let nextIndex = (currentSlide + 1) % slides.length;
                goToSlide(nextIndex);
            }

            // 4. Auto-play
            function startTimer() {
                slideTimer = setInterval(nextSlide, slideInterval);
            }

            // 5. Reset Timer (saat dot diklik manual)
            function resetTimer() {
                clearInterval(slideTimer);
                startTimer();
            }

            startTimer();

            // Hentikan sejenak saat di-hover (opsional)
            sliderContainer.addEventListener('mouseenter', () => clearInterval(slideTimer));
            sliderContainer.addEventListener('mouseleave', startTimer);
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
