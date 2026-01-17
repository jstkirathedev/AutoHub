// Contact Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
  initContactForm();
  initCharacterCounter();
  initFAQ();
});

// Contact Form Validation
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const inputs = form.querySelectorAll('input, textarea');
  
  // Real-time validation on blur
  inputs.forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('input-error')) {
        validateField(input);
      }
    });
  });

  // Form submission
  form.addEventListener('submit', handleFormSubmit);
}

// Validate individual field
function validateField(field) {
  const name = field.name;
  const value = field.value.trim();
  let isValid = true;
  let errorMessage = '';

  // Remove existing error
  clearFieldError(field);

  switch(name) {
    case 'name':
      if (!value) {
        isValid = false;
        errorMessage = 'Name is required';
      } else if (value.length < 2) {
        isValid = false;
        errorMessage = 'Name must be at least 2 characters';
      }
      break;

    case 'email':
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value) {
        isValid = false;
        errorMessage = 'Email is required';
      } else if (!emailRegex.test(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid email address';
      }
      break;

    case 'phone':
      const phoneRegex = /^(\+234|0)[0-9]{10}$/;
      if (!value) {
        isValid = false;
        errorMessage = 'Phone number is required';
      } else if (!phoneRegex.test(value.replace(/\s/g, ''))) {
        isValid = false;
        errorMessage = 'Please enter a valid Nigerian phone number';
      }
      break;

    case 'message':
      if (!value) {
        isValid = false;
        errorMessage = 'Message is required';
      } else if (value.length < 10) {
        isValid = false;
        errorMessage = 'Message must be at least 10 characters';
      } else if (value.length > 500) {
        isValid = false;
        errorMessage = 'Message must not exceed 500 characters';
      }
      break;
  }

  if (!isValid) {
    showFieldError(field, errorMessage);
  }

  return isValid;
}

// Show field error
function showFieldError(field, message) {
  field.classList.add('input-error');
  
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message';
  errorDiv.textContent = message;
  
  field.parentNode.appendChild(errorDiv);
}

// Clear field error
function clearFieldError(field) {
  field.classList.remove('input-error');
  
  const errorDiv = field.parentNode.querySelector('.error-message');
  if (errorDiv) {
    errorDiv.remove();
  }
}

// Handle form submission
function handleFormSubmit(e) {
  e.preventDefault();
  
  const form = e.target;
  const inputs = form.querySelectorAll('input[required], textarea[required]');
  let isFormValid = true;

  // Validate all required fields
  inputs.forEach(input => {
    if (!validateField(input)) {
      isFormValid = false;
    }
  });

  if (!isFormValid) {
    showToast('Please fill all required fields correctly', 'error');
    return;
  }

  // Show loading state
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalText = submitBtn.innerHTML;
  submitBtn.innerHTML = '<span class="spinner"></span> Sending...';
  submitBtn.disabled = true;

  // Simulate form submission
  setTimeout(() => {
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
    
    // Show success modal
    openModal('success-modal');
    
    // Reset form
    form.reset();
    updateCharacterCount();
  }, 1500);
}

// Character Counter
function initCharacterCounter() {
  const textarea = document.querySelector('textarea[name="message"]');
  const counter = document.getElementById('char-counter');
  
  if (textarea && counter) {
    textarea.addEventListener('input', updateCharacterCount);
    updateCharacterCount();
  }
}

function updateCharacterCount() {
  const textarea = document.querySelector('textarea[name="message"]');
  const counter = document.getElementById('char-counter');
  
  if (textarea && counter) {
    const count = textarea.value.length;
    const max = 500;
    counter.textContent = `${count}/${max}`;
    
    if (count > max) {
      counter.style.color = 'var(--error-red)';
    } else {
      counter.style.color = 'var(--text-light)';
    }
  }
}

// FAQ Accordion
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all other items
      faqItems.forEach(i => i.classList.remove('active'));
      
      // Toggle current item
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}
