// Listings Page JavaScript

let filteredCars = [...carsData];
let currentPage = 1;
const carsPerPage = 12;
let currentView = 'grid';

document.addEventListener('DOMContentLoaded', function() {
  initFilters();
  applyUrlFilters();
  renderCars();
  initViewToggle();
  initSortDropdown();
  initMobileFilters();
});

// Initialize Filters
function initFilters() {
  const applyBtn = document.getElementById('apply-filters');
  const clearBtn = document.getElementById('clear-filters');
  const searchInput = document.getElementById('search-input');

  if (applyBtn) {
    applyBtn.addEventListener('click', applyFilters);
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', clearFilters);
  }

  if (searchInput) {
    let debounceTimer;
    searchInput.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        applyFilters();
      }, 300);
    });
  }
}

// Apply URL Filters on page load
function applyUrlFilters() {
  const params = getUrlParams();
  
  const brand = params.get('brand');
  const condition = params.get('condition');
  const maxPrice = params.get('maxPrice');
  const fuelType = params.get('fuelType');

  if (brand) {
    const checkbox = document.querySelector(`input[name="brand"][value="${brand}"]`);
    if (checkbox) checkbox.checked = true;
  }

  if (condition && condition !== 'All') {
    const radio = document.querySelector(`input[name="condition"][value="${condition}"]`);
    if (radio) radio.checked = true;
  }

  if (maxPrice) {
    const input = document.getElementById('max-price');
    if (input) input.value = maxPrice;
  }

  if (fuelType) {
    const checkbox = document.querySelector(`input[name="fuelType"][value="${fuelType}"]`);
    if (checkbox) checkbox.checked = true;
  }

  if (brand || condition || maxPrice || fuelType) {
    applyFilters();
  }
}

// Apply Filters
function applyFilters() {
  const searchInput = document.getElementById('search-input');
  const minPrice = document.getElementById('min-price');
  const maxPrice = document.getElementById('max-price');
  const brandCheckboxes = document.querySelectorAll('input[name="brand"]:checked');
  const conditionRadio = document.querySelector('input[name="condition"]:checked');
  const transmissionCheckboxes = document.querySelectorAll('input[name="transmission"]:checked');
  const fuelTypeCheckboxes = document.querySelectorAll('input[name="fuelType"]:checked');

  filteredCars = carsData.filter(car => {
    // Search filter
    if (searchInput && searchInput.value) {
      const search = searchInput.value.toLowerCase();
      if (!car.name.toLowerCase().includes(search) && 
          !car.brand.toLowerCase().includes(search)) {
        return false;
      }
    }

    // Price filter
    if (minPrice && minPrice.value && car.price < parseInt(minPrice.value)) {
      return false;
    }
    if (maxPrice && maxPrice.value && car.price > parseInt(maxPrice.value)) {
      return false;
    }

    // Brand filter
    if (brandCheckboxes.length > 0) {
      const brands = Array.from(brandCheckboxes).map(cb => cb.value);
      if (!brands.includes(car.brand)) {
        return false;
      }
    }

    // Condition filter
    if (conditionRadio && conditionRadio.value !== 'All') {
      if (car.condition !== conditionRadio.value) {
        return false;
      }
    }

    // Transmission filter
    if (transmissionCheckboxes.length > 0) {
      const transmissions = Array.from(transmissionCheckboxes).map(cb => cb.value);
      if (!transmissions.includes(car.transmission)) {
        return false;
      }
    }

    // Fuel type filter
    if (fuelTypeCheckboxes.length > 0) {
      const fuelTypes = Array.from(fuelTypeCheckboxes).map(cb => cb.value);
      if (!fuelTypes.includes(car.fuelType)) {
        return false;
      }
    }

    return true;
  });

  currentPage = 1;
  renderCars();
  closeMobileFilters();
}

// Clear Filters
function clearFilters() {
  document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
  document.querySelectorAll('input[type="radio"]').forEach(r => r.checked = false);
  document.querySelectorAll('input[type="number"], input[type="text"]').forEach(i => i.value = '');
  
  const allRadio = document.querySelector('input[name="condition"][value="All"]');
  if (allRadio) allRadio.checked = true;

  filteredCars = [...carsData];
  currentPage = 1;
  renderCars();
}

// Render Cars
function renderCars() {
  const container = document.getElementById('cars-grid');
  const resultsCount = document.getElementById('results-count');
  const loadMoreBtn = document.getElementById('load-more');
  
  if (!container) return;

  const startIndex = 0;
  const endIndex = currentPage * carsPerPage;
  const carsToShow = filteredCars.slice(startIndex, endIndex);

  if (resultsCount) {
    resultsCount.textContent = `Showing ${Math.min(endIndex, filteredCars.length)} of ${filteredCars.length} cars`;
  }

  if (carsToShow.length === 0) {
    container.innerHTML = `
      <div class="no-results">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--text-light)" stroke-width="1.5">
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.35-4.35"></path>
        </svg>
        <h3>No cars found</h3>
        <p>Try adjusting your filters or search criteria</p>
      </div>
    `;
    if (loadMoreBtn) loadMoreBtn.style.display = 'none';
    return;
  }

  const isListView = currentView === 'list';
  container.className = isListView ? 'cars-list' : 'cars-grid grid grid-3';

  container.innerHTML = carsToShow.map(car => 
    isListView ? renderCarListItem(car) : renderCarCard(car)
  ).join('');

  if (loadMoreBtn) {
    loadMoreBtn.style.display = endIndex >= filteredCars.length ? 'none' : 'block';
  }

  initFavoriteButtons();
}

// Render Car Card (Grid View)
function renderCarCard(car) {
  return `
    <div class="car-card card">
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
  `;
}

// Render Car List Item (List View)
function renderCarListItem(car) {
  return `
    <div class="car-list-item card">
      <div class="car-list-image img-zoom">
        <img src="${car.images[0]}" alt="${car.name}" loading="lazy">
        <span class="car-card-badge ${car.condition.toLowerCase()}">${car.condition}</span>
      </div>
      <div class="car-list-content">
        <div class="car-list-header">
          <h3 class="car-card-name">${car.name} ${car.year}</h3>
          <button class="car-card-favorite ${isFavorite(car.id) ? 'active' : ''}" 
                  data-favorite-id="${car.id}" 
                  aria-label="Add to favorites">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>
        <p class="car-card-price">${formatPrice(car.price)}</p>
        <p class="car-list-description">${car.description.substring(0, 150)}...</p>
        <div class="car-card-specs">
          <span class="car-card-spec">${car.year}</span>
          <span class="car-card-spec">${car.transmission}</span>
          <span class="car-card-spec">${car.fuelType}</span>
          <span class="car-card-spec">${car.mileage.toLocaleString()} km</span>
        </div>
        <a href="car-details.html?id=${car.id}" class="btn btn-primary">View Details</a>
      </div>
    </div>
  `;
}

// Load More
function loadMore() {
  currentPage++;
  renderCars();
}

// View Toggle
function initViewToggle() {
  const gridBtn = document.getElementById('view-grid');
  const listBtn = document.getElementById('view-list');

  if (gridBtn && listBtn) {
    gridBtn.addEventListener('click', () => {
      currentView = 'grid';
      gridBtn.classList.add('active');
      listBtn.classList.remove('active');
      renderCars();
    });

    listBtn.addEventListener('click', () => {
      currentView = 'list';
      listBtn.classList.add('active');
      gridBtn.classList.remove('active');
      renderCars();
    });
  }
}

// Sort Dropdown
function initSortDropdown() {
  const sortSelect = document.getElementById('sort-select');
  if (!sortSelect) return;

  sortSelect.addEventListener('change', () => {
    const value = sortSelect.value;
    
    switch(value) {
      case 'price-low':
        filteredCars.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filteredCars.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        filteredCars.sort((a, b) => b.year - a.year);
        break;
      case 'oldest':
        filteredCars.sort((a, b) => a.year - b.year);
        break;
    }
    
    renderCars();
  });
}

// Mobile Filters
function initMobileFilters() {
  const filterBtn = document.getElementById('mobile-filter-btn');
  const filterSidebar = document.querySelector('.filter-sidebar');
  const filterOverlay = document.querySelector('.filter-overlay');
  const closeBtn = document.getElementById('close-filters');

  if (filterBtn && filterSidebar) {
    filterBtn.addEventListener('click', () => {
      filterSidebar.classList.add('active');
      if (filterOverlay) filterOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeMobileFilters);
  }

  if (filterOverlay) {
    filterOverlay.addEventListener('click', closeMobileFilters);
  }
}

function closeMobileFilters() {
  const filterSidebar = document.querySelector('.filter-sidebar');
  const filterOverlay = document.querySelector('.filter-overlay');
  
  if (filterSidebar) filterSidebar.classList.remove('active');
  if (filterOverlay) filterOverlay.classList.remove('active');
  document.body.style.overflow = '';
}
