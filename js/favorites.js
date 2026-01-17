// Favorites System

const FAVORITES_KEY = 'autohub_favorites';

// Get favorites from localStorage
function getFavorites() {
  const favorites = localStorage.getItem(FAVORITES_KEY);
  return favorites ? JSON.parse(favorites) : [];
}

// Save favorites to localStorage
function saveFavorites(favorites) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

// Check if car is favorite
function isFavorite(carId) {
  const favorites = getFavorites();
  return favorites.includes(parseInt(carId));
}

// Toggle favorite status
function toggleFavorite(carId) {
  const favorites = getFavorites();
  const id = parseInt(carId);
  const index = favorites.indexOf(id);
  
  if (index === -1) {
    favorites.push(id);
    showToast('Added to favorites!', 'success');
  } else {
    favorites.splice(index, 1);
    showToast('Removed from favorites!', 'success');
  }
  
  saveFavorites(favorites);
  updateFavoriteButtons(id);
  updateFavoritesCount();
  return index === -1;
}

// Update all favorite buttons for a car
function updateFavoriteButtons(carId) {
  const buttons = document.querySelectorAll(`[data-favorite-id="${carId}"]`);
  const isActive = isFavorite(carId);
  
  buttons.forEach(btn => {
    if (isActive) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

// Initialize favorite buttons on page load
function initFavoriteButtons() {
  const buttons = document.querySelectorAll('.car-card-favorite, .favorite-btn');
  
  buttons.forEach(btn => {
    const carId = btn.dataset.favoriteId;
    if (carId && isFavorite(carId)) {
      btn.classList.add('active');
    }
    
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = btn.dataset.favoriteId;
      if (id) {
        toggleFavorite(id);
        btn.classList.add('animate-heartBeat');
        setTimeout(() => btn.classList.remove('animate-heartBeat'), 1000);
      }
    });
  });
}

// Get favorite cars data
function getFavoriteCars() {
  const favorites = getFavorites();
  return carsData.filter(car => favorites.includes(car.id));
}
