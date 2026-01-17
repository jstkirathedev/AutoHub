// Home Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
  renderFeaturedCars();
  initStatsCounter();
  initTestimonialsCarousel();
  initSearchForm();
});

// Render Featured Cars
function renderFeaturedCars() {
  const container = document.getElementById('featured-cars');
  if (!container) return;

  const featuredCars = getFeaturedCars();
  
  container.innerHTML = featuredCars.map((car, index) => `
    <div class="car-card card scroll-animate stagger-${(index % 6) + 1}">
      <div class="car-card-image img-zoom">
        <img src="${car.images[0]}" alt="${car.name}" loading="lazy">
        <span class="car-card-badge ${car.condition.toLowerCase()}">${car.condition}</span>
        <button class="car-card-favorite ${isFavorite(car.id) ? 'active' : ''}" 
                data-favorite-id="${car.id}" 
                aria-label="Add to favorites">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>
      <div class="car-card-content">
        <h3 class="car-card-name">${car.name} ${car.year}</h3>
        <p class="car-card-price">${formatPrice(car.price)}</p>
        <div class="car-card-specs">
          <span class="car-card-spec">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            ${car.year}
          </span>
          <span class="car-card-spec">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M12 6v6l4 2"></path>
            </svg>
            ${car.transmission}
          </span>
          <span class="car-card-spec">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
            </svg>
            ${car.fuelType}
          </span>
        </div>
        <a href="car-details.html?id=${car.id}" class="btn btn-outline btn-full">View Details</a>
      </div>
    </div>
  `).join('');

  initFavoriteButtons();
  initScrollAnimations();
}

// Stats Counter Animation
function initStatsCounter() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.dataset.target);
        animateCounter(counter, target);
        observer.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
  let current = 0;
  const increment = target / 50;
  const duration = 2000;
  const stepTime = duration / 50;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target + '+';
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current) + '+';
    }
  }, stepTime);
}

// Testimonials Carousel
function initTestimonialsCarousel() {
  const track = document.querySelector('.testimonials-track');
  const dots = document.querySelectorAll('.carousel-dot');
  if (!track || !dots.length) return;

  let currentIndex = 0;
  let autoplayInterval;
  const totalSlides = testimonialsData.length;

  // Render testimonials
  track.innerHTML = testimonialsData.map(testimonial => `
    <div class="testimonial-card">
      <div class="testimonial-quote">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="var(--light-orange)">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
        </svg>
      </div>
      <div class="testimonial-rating">
        ${Array(5).fill().map((_, i) => `
          <svg width="16" height="16" viewBox="0 0 24 24" fill="${i < testimonial.rating ? 'var(--primary-orange)' : '#E5E7EB'}">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
        `).join('')}
      </div>
      <p class="testimonial-text">"${testimonial.text}"</p>
      <div class="testimonial-author">
        <img src="${testimonial.image}" alt="${testimonial.name}">
        <span>${testimonial.name}</span>
      </div>
    </div>
  `).join('');

  function updateCarousel() {
    const cardWidth = track.querySelector('.testimonial-card').offsetWidth + 24;
    track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
    });
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % Math.ceil(totalSlides / 3);
    updateCarousel();
  }

  // Auto-play
  function startAutoplay() {
    autoplayInterval = setInterval(nextSlide, 5000);
  }

  function stopAutoplay() {
    clearInterval(autoplayInterval);
  }

  // Dot navigation
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      currentIndex = i;
      updateCarousel();
      stopAutoplay();
      startAutoplay();
    });
  });

  // Pause on hover
  track.addEventListener('mouseenter', stopAutoplay);
  track.addEventListener('mouseleave', startAutoplay);

  startAutoplay();
}

// Search Form
function initSearchForm() {
  const form = document.getElementById('hero-search-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const brand = form.querySelector('[name="brand"]').value;
    const condition = form.querySelector('[name="condition"]').value;
    const maxPrice = form.querySelector('[name="maxPrice"]').value;
    const fuelType = form.querySelector('[name="fuelType"]').value;

    const params = new URLSearchParams();
    if (brand) params.set('brand', brand);
    if (condition) params.set('condition', condition);
    if (maxPrice) params.set('maxPrice', maxPrice);
    if (fuelType) params.set('fuelType', fuelType);

    window.location.href = `listings.html?${params.toString()}`;
  });
}
