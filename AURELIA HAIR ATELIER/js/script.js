/* ==========================================================================
   AURELIA HAIR ATELIER — SCRIPT
   Organised by feature: Nav, Scroll effects, Reveal animation, Tilt cards,
   Testimonial slider, Gallery lightbox, Booking form, Footer year.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Sticky navbar + scroll progress bar ---------- */
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', function () {
    const scrollY = window.scrollY;

    // add background to navbar once user scrolls a bit
    navbar.classList.toggle('scrolled', scrollY > 60);

    // show/hide back-to-top button
    backToTop.classList.toggle('show', scrollY > 500);

    // scroll progress bar width
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
    scrollProgress.style.width = progress + '%';
  });

  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Mobile hamburger menu ---------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // close mobile menu whenever a link is clicked
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ---------- Scroll reveal animation (fade + slide up) ---------- */
  const revealItems = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry, index) {
      if (entry.isIntersecting) {
        // small stagger so grouped cards don't all pop at once
        setTimeout(function () {
          entry.target.classList.add('visible');
        }, index * 60);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealItems.forEach(function (item) { revealObserver.observe(item); });

  /* ---------- Lightweight 3D tilt effect for team & package cards ---------- */
  const tiltCards = document.querySelectorAll('.team-card, .package-card');

  tiltCards.forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // keep the rotation subtle so it feels premium, not gimmicky
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      // preserve the featured package card's larger base scale during tilt
      const baseScale = card.classList.contains('featured') ? 'scale(1.05) ' : '';

      card.style.transform = 'perspective(800px) ' + baseScale + 'rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-4px)';
    });

    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  });

  /* ---------- Testimonial slider ---------- */
  const track = document.getElementById('testimonialTrack');
  const slides = track.children;
  const dotsContainer = document.getElementById('testimonialDots');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');
  let currentSlide = 0;

  // build dots dynamically based on number of testimonial cards
  for (let i = 0; i < slides.length; i++) {
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', function () { goToSlide(i); });
    dotsContainer.appendChild(dot);
  }
  const dots = dotsContainer.children;

  function goToSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    track.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';
    for (let i = 0; i < dots.length; i++) {
      dots[i].classList.toggle('active', i === currentSlide);
    }
  }

  prevBtn.addEventListener('click', function () { goToSlide(currentSlide - 1); });
  nextBtn.addEventListener('click', function () { goToSlide(currentSlide + 1); });

  // auto-advance every 6 seconds, pausing on hover
  let autoSlide = setInterval(function () { goToSlide(currentSlide + 1); }, 6000);
  const slider = document.querySelector('.testimonial-slider');
  slider.addEventListener('mouseenter', function () { clearInterval(autoSlide); });
  slider.addEventListener('mouseleave', function () {
    autoSlide = setInterval(function () { goToSlide(currentSlide + 1); }, 6000);
  });

  /* ---------- Gallery lightbox ---------- */
  const galleryItems = document.querySelectorAll('.gallery-item img');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  galleryItems.forEach(function (img) {
    img.addEventListener('click', function () {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('active');
    });
  });

  function closeLightbox() { lightbox.classList.remove('active'); }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });

/* ---------- Booking form (Web3Forms) ---------- */
const bookingForm = document.getElementById('bookingForm');
const formSuccess = document.getElementById('formSuccess');

if (bookingForm) {
  bookingForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const submitButton = bookingForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.textContent;

    // Show sending state
    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';

    try {
      const formData = new FormData(bookingForm);

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });

      const result = await response.json();

      if (result.success) {
        // Show success message
        formSuccess.classList.add('show');

        // Clear the form
        bookingForm.reset();

        // Restore button
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;

        // Hide success message after 6 seconds
        setTimeout(function () {
          formSuccess.classList.remove('show');
        }, 6000);

      } else {
        throw new Error(result.message || 'Form submission failed.');
      }

    } catch (error) {
      console.error('Booking form error:', error);

      submitButton.disabled = false;
      submitButton.textContent = originalButtonText;

      alert('Sorry, your request could not be sent. Please try again.');
    }
  });
}

  /* ---------- Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

});