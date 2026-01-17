// Car Details Page JavaScript

let currentCar = null;
let currentImageIndex = 0;

document.addEventListener('DOMContentLoaded', function() {
  loadCarDetails();
  initContactModal();
});

// Load Car Details
function loadCarDetails() {
  const params = getUrlParams();
  const carId = params.get('id');
  
  if (!carId) {
    window.location.href = 'listings.html';
    return;
  }

  currentCar = getCarById(carId);
  
  if (!currentCar) {
    window.location.href = 'listings.html';
    return;
  }

  renderCarDetails();
  renderRelatedCars();
  initImageGallery();
  initFavoriteButtons();
}

// Render Car Details
function renderCarDetails() {
  // Update page title
  document.title = `${currentCar.name} ${currentCar.year} - AutoHub`;

  // Update breadcrumb
  const breadcrumbCar = document.getElementById('breadcrumb-car');
  if (breadcrumbCar) {
    breadcrumbCar.textContent = `${currentCar.name} ${currentCar.year}`;
  }

  // Main image
  const mainImage = document.getElementById('main-image');
  if (mainImage) {
    mainImage.src = currentCar.images[0];
    mainImage.alt = currentCar.name;
  }

  // Thumbnails
  const thumbnailsContainer = document.getElementById('thumbnails');
  if (thumbnailsContainer) {
    thumbnailsContainer.innerHTML = currentCar.images.map((img, index) => `
      <button class="gallery-thumb ${index === 0 ? 'active' : ''}" data-index="${index}">
        <img src="${img}" alt="${currentCar.name} - Image ${index + 1}">
      </button>
    `).join('');
  }

  // Car info
  document.getElementById('car-name').textContent = `${currentCar.name} ${currentCar.year}`;
  document.getElementById('car-price').textContent = formatPrice(currentCar.price);
  document.getElementById('car-condition').textContent = currentCar.condition;
  document.getElementById('car-condition').className = `badge badge-${currentCar.condition.toLowerCase() === 'new' ? 'orange' : 'dark'}`;
  document.getElementById('car-year').textContent = currentCar.year;
  document.getElementById('car-transmission').textContent = currentCar.transmission;
  document.getElementById('car-fuel').textContent = currentCar.fuelType;
  document.getElementById('car-mileage').textContent = `${currentCar.mileage.toLocaleString()} km`;

  // Description
  document.getElementById('car-description').textContent = currentCar.description;

  // Specifications
  const specsTable = document.getElementById('specs-table');
  if (specsTable) {
    specsTable.innerHTML = `
      <tr><td>Engine</td><td>${currentCar.engine}</td></tr>
      <tr><td>Power</td><td>${currentCar.horsepower}</td></tr>
      <tr><td>Transmission</td><td>${currentCar.transmission}</td></tr>
      <tr><td>Fuel Type</td><td>${currentCar.fuelType}</td></tr>
      <tr><td>Mileage</td><td>${currentCar.mileage.toLocaleString()} km</td></tr>
      <tr><td>Color</td><td>${currentCar.color}</td></tr>
      <tr><td>Seats</td><td>${currentCar.seats}</td></tr>
      <tr><td>Doors</td><td>${currentCar.doors}</td></tr>
      <tr><td>VIN</td><td>${currentCar.vin}</td></tr>
    `;
  }

  // Favorite button
  const favoriteBtn = document.getElementById('favorite-btn');
  if (favoriteBtn) {
    favoriteBtn.dataset.favoriteId = currentCar.id;
    if (isFavorite(currentCar.id)) {
      favoriteBtn.classList.add('active');
    }
  }

  // WhatsApp link
  const whatsappBtn = document.getElementById('whatsapp-btn');
  if (whatsappBtn) {
    const message = encodeURIComponent(`Hi, I'm interested in ${currentCar.name} ${currentCar.year} (${formatPrice(currentCar.price)})`);
    whatsappBtn.href = `https://wa.me/2349166601781?text=${message}`;
  }
}

// Image Gallery
function initImageGallery() {
  const mainImage = document.getElementById('main-image');
  const thumbnails = document.querySelectorAll('.gallery-thumb');
  const fullscreenBtn = document.getElementById('fullscreen-btn');

  // Thumbnail click
  thumbnails.forEach(thumb => {
    thumb.addEventListener('click', () => {
      currentImageIndex = parseInt(thumb.dataset.index);
      updateMainImage();
      updateActiveThumbnail();
    });
  });

  // Fullscreen button
  if (fullscreenBtn) {
    fullscreenBtn.addEventListener('click', openLightbox);
  }

  // Main image click
  if (mainImage) {
    mainImage.addEventListener('click', openLightbox);
    mainImage.style.cursor = 'pointer';
  }

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (document.getElementById('lightbox').classList.contains('active')) {
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'Escape') closeLightbox();
    }
  });
}

function updateMainImage() {
  const mainImage = document.getElementById('main-image');
  if (mainImage && currentCar) {
    mainImage.style.opacity = '0';
    setTimeout(() => {
      mainImage.src = currentCar.images[currentImageIndex];
      mainImage.style.opacity = '1';
    }, 150);
  }
}

function updateActiveThumbnail() {
  const thumbnails = document.querySelectorAll('.gallery-thumb');
  thumbnails.forEach((thumb, index) => {
    thumb.classList.toggle('active', index === currentImageIndex);
  });
}

// Lightbox
function openLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  
  if (lightbox && lightboxImage && currentCar) {
    lightboxImage.src = currentCar.images[currentImageIndex];
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    renderLightboxThumbnails();
  }
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function renderLightboxThumbnails() {
  const container = document.getElementById('lightbox-thumbnails');
  if (container && currentCar) {
    container.innerHTML = currentCar.images.map((img, index) => `
      <button class="lightbox-thumb ${index === currentImageIndex ? 'active' : ''}" 
              onclick="goToImage(${index})">
        <img src="${img}" alt="Thumbnail ${index + 1}">
      </button>
    `).join('');
  }
}

function prevImage() {
  if (currentCar) {
    currentImageIndex = (currentImageIndex - 1 + currentCar.images.length) % currentCar.images.length;
    updateLightboxImage();
    updateMainImage();
    updateActiveThumbnail();
  }
}

function nextImage() {
  if (currentCar) {
    currentImageIndex = (currentImageIndex + 1) % currentCar.images.length;
    updateLightboxImage();
    updateMainImage();
    updateActiveThumbnail();
  }
}

function goToImage(index) {
  currentImageIndex = index;
  updateLightboxImage();
  updateMainImage();
  updateActiveThumbnail();
}

function updateLightboxImage() {
  const lightboxImage = document.getElementById('lightbox-image');
  if (lightboxImage && currentCar) {
    lightboxImage.src = currentCar.images[currentImageIndex];
    renderLightboxThumbnails();
  }
}

// Contact Modal
function initContactModal() {
  const contactBtn = document.getElementById('contact-seller-btn');
  const emailBtn = document.getElementById('email-btn');
  const contactForm = document.getElementById('contact-form');

  if (contactBtn) {
    contactBtn.addEventListener('click', () => openModal('contact-modal'));
  }

  if (emailBtn) {
    emailBtn.addEventListener('click', () => openModal('contact-modal'));
  }

  if (contactForm) {
    // Pre-fill message
    const messageField = contactForm.querySelector('[name="message"]');
    if (messageField && currentCar) {
      messageField.value = `Hi, I'm interested in the ${currentCar.name} ${currentCar.year} listed at ${formatPrice(currentCar.price)}. Please contact me with more information.`;
    }

    contactForm.addEventListener('submit', handleContactSubmit);
  }
}

function handleContactSubmit(e) {
  e.preventDefault();
  
  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalText = submitBtn.innerHTML;
  
  // Show loading
  submitBtn.innerHTML = '<span class="spinner"></span> Sending...';
  submitBtn.disabled = true;

  // Simulate form submission
  setTimeout(() => {
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
    closeModal('contact-modal');
    showToast('Message sent successfully! We\'ll get back to you soon.', 'success');
    form.reset();
  }, 1500);
}

// Related Cars
function renderRelatedCars() {
  const container = document.getElementById('related-cars');
  if (!container || !currentCar) return;

  const relatedCars = getRelatedCars(currentCar.id, currentCar.brand);
  
  if (relatedCars.length === 0) {
    // Get random cars if no same brand
    const randomCars = carsData
      .filter(car => car.id !== currentCar.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 4);
    
    container.innerHTML = randomCars.map(car => renderRelatedCarCard(car)).join('');
  } else {
    container.innerHTML = relatedCars.map(car => renderRelatedCarCard(car)).join('');
  }

  initFavoriteButtons();
}

function renderRelatedCarCard(car) {
  return `
    <div class="car-card card">
      <div class="car-card-image img-zoom">
        <img src="${car.images[0]}" alt="${car.name}" loading="lazy">
        <span class="car-card-badge ${car.condition.toLowerCase()}">${car.condition}</span>
      </div>
      <div class="car-card-content">
        <h3 class="car-card-name">${car.name} ${car.year}</h3>
        <p class="car-card-price">${formatPrice(car.price)}</p>
        <a href="car-details.html?id=${car.id}" class="btn btn-outline btn-full">View Details</a>
      </div>
    </div>
  `;
}
