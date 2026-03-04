/**
 * Mangalam HDPE Pipes - Main JavaScript
 *
 * Features:
 * - Image Carousel with thumbnail navigation
 * - Hover Zoom (Magnifier) for product images
 * - Sticky Header with scroll detection
 * - Intersection Observer for fade-in animations
 * - Manufacturing Process tabs
 * - FAQ Accordion
 * - Modal management (Catalogue Download, Request Callback)
 *
 * @author Mangalam HDPE Pipes
 * @version 1.0.0
 */

// ===================================
// Image Carousel Functionality
// ===================================

// Image sources array
const images = [
    'assets/images/FishingNetManufacturing.jpg',
    'assets/images/FishingNetManufacturing.jpg',
    'assets/images/FishingNetManufacturing.jpg',
    'assets/images/FishingNetManufacturing.jpg',
    'assets/images/FishingNetManufacturing.jpg'
];

// Current image index
let currentIndex = 0;

// Get DOM elements
const mainImage = document.getElementById('mainImage');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const thumbnails = document.querySelectorAll('.thumbnail');

// Function to update the main image with fade effect
function updateMainImage(index) {
    // Add fade class for smooth transition
    mainImage.classList.add('fade');

    // Wait for fade out, then change image
    setTimeout(() => {
        mainImage.src = images[index];
        currentIndex = index;

        // Remove fade class to fade in
        mainImage.classList.remove('fade');

        // Update active thumbnail
        updateActiveThumbnail(index);
    }, 150);
}

// Function to update active thumbnail
function updateActiveThumbnail(index) {
    thumbnails.forEach((thumb, i) => {
        if (i === index) {
            thumb.classList.add('active');
        } else {
            thumb.classList.remove('active');
        }
    });
}

// Previous button click handler
prevBtn.addEventListener('click', () => {
    const newIndex = (currentIndex - 1 + images.length) % images.length;
    updateMainImage(newIndex);
});

// Next button click handler
nextBtn.addEventListener('click', () => {
    const newIndex = (currentIndex + 1) % images.length;
    updateMainImage(newIndex);
});

// Thumbnail click handlers
thumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener('click', () => {
        updateMainImage(index);
    });
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        prevBtn.click();
    } else if (e.key === 'ArrowRight') {
        nextBtn.click();
    }
});

// Optional: Auto-play carousel (uncomment if needed)
/*
let autoplayInterval;

function startAutoplay() {
    autoplayInterval = setInterval(() => {
        const newIndex = (currentIndex + 1) % images.length;
        updateMainImage(newIndex);
    }, 5000); // Change image every 5 seconds
}

function stopAutoplay() {
    clearInterval(autoplayInterval);
}

// Start autoplay on page load
startAutoplay();

// Pause autoplay on hover
const mainImageContainer = document.querySelector('.main-image-container');
mainImageContainer.addEventListener('mouseenter', stopAutoplay);
mainImageContainer.addEventListener('mouseleave', startAutoplay);
*/

// ===================================
// Mobile Menu Toggle Functionality
// ===================================
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mobileNav = document.getElementById('mobileNav');

if (mobileMenuToggle && mobileNav) {
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        mobileNav.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuToggle.classList.remove('active');
            mobileNav.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!mobileMenuToggle.contains(e.target) && !mobileNav.contains(e.target)) {
            mobileMenuToggle.classList.remove('active');
            mobileNav.classList.remove('active');
        }
    });

    // Close mobile menu on window resize (when switching to desktop)
    window.addEventListener('resize', () => {
        if (window.innerWidth > 800) {
            mobileMenuToggle.classList.remove('active');
            mobileNav.classList.remove('active');
        }
    });
}

// ===================================
// Smooth Scroll for Navigation Links
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===================================
// Advanced Image Magnifier (Hover Zoom)
// ===================================
const mainImageContainer = document.querySelector('.main-image-container');

// Check if device supports hover (desktop only)
function isTouchDevice() {
    return (('ontouchstart' in window) ||
        (navigator.maxTouchPoints > 0) ||
        (navigator.msMaxTouchPoints > 0));
}

// Check if viewport is mobile sized
function isMobileViewport() {
    return window.innerWidth <= 768;
}

// Magnifier should only be active on desktop with hover capability
function shouldEnableMagnifier() {
    return !isTouchDevice() && !isMobileViewport();
}

// Handle mouse enter - start zooming
mainImageContainer.addEventListener('mouseenter', (e) => {
    if (!shouldEnableMagnifier()) return;

    mainImageContainer.classList.add('zooming');
    updateTransformOrigin(e);
});

// Handle mouse move - update zoom position
mainImageContainer.addEventListener('mousemove', (e) => {
    if (!shouldEnableMagnifier()) return;
    if (!mainImageContainer.classList.contains('zooming')) return;

    updateTransformOrigin(e);
});

// Handle mouse leave - reset zoom
mainImageContainer.addEventListener('mouseleave', () => {
    mainImageContainer.classList.remove('zooming');
    mainImage.style.transformOrigin = 'center center';
});

// Calculate and update transform-origin based on mouse position
function updateTransformOrigin(e) {
    const rect = mainImageContainer.getBoundingClientRect();

    // Calculate mouse position as percentage within container
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    // Clamp values between 0 and 100
    const clampedX = Math.max(0, Math.min(100, x));
    const clampedY = Math.max(0, Math.min(100, y));

    // Apply transform-origin
    mainImage.style.transformOrigin = `${clampedX}% ${clampedY}%`;
}

// Disable magnifier on window resize if viewport becomes mobile
window.addEventListener('resize', () => {
    if (isMobileViewport()) {
        mainImageContainer.classList.remove('zooming');
        mainImage.style.transformOrigin = 'center center';
    }
});

// ===================================
// Fade-in Animation for Sections
// ===================================
const animatedSections = document.querySelectorAll('#techSpecs, #builtToLast, #faqSection, .email-cta-section, #applicationsSection, #manufacturingProcess, #testimonialsSection, #portfolioSection, #resourcesSection');

if (animatedSections.length > 0) {
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-visible');
                // Stop observing after animation triggers once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedSections.forEach(section => {
        observer.observe(section);
    });
}

// ===================================
// Manufacturing Process Tabs
// ===================================
const processTabs = document.querySelectorAll('.process-tab');
const tabContents = document.querySelectorAll('.tab-content');

if (processTabs.length > 0 && tabContents.length > 0) {
    // Function to switch tabs
    function switchTab(tabId) {
        // Remove active class from all tabs and contents
        processTabs.forEach(tab => {
            tab.classList.remove('active');
            tab.setAttribute('aria-selected', 'false');
        });

        tabContents.forEach(content => {
            content.classList.remove('active');
        });

        // Add active class to selected tab and content
        const selectedTab = document.querySelector(`[data-tab="${tabId}"]`);
        const selectedContent = document.getElementById(tabId);

        if (selectedTab && selectedContent) {
            selectedTab.classList.add('active');
            selectedTab.setAttribute('aria-selected', 'true');
            selectedContent.classList.add('active');
        }
    }

    // Add click event listeners to all tabs
    processTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabId = tab.getAttribute('data-tab');
            switchTab(tabId);
        });
    });

    // Keyboard navigation for tabs (Arrow keys)
    document.addEventListener('keydown', (e) => {
        const activeTab = document.querySelector('.process-tab.active');
        if (!activeTab) return;

        const tabsArray = Array.from(processTabs);
        const currentIndex = tabsArray.indexOf(activeTab);

        if (e.key === 'ArrowRight') {
            e.preventDefault();
            const nextIndex = (currentIndex + 1) % tabsArray.length;
            const nextTabId = tabsArray[nextIndex].getAttribute('data-tab');
            switchTab(nextTabId);
            tabsArray[nextIndex].focus();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            const prevIndex = (currentIndex - 1 + tabsArray.length) % tabsArray.length;
            const prevTabId = tabsArray[prevIndex].getAttribute('data-tab');
            switchTab(prevTabId);
            tabsArray[prevIndex].focus();
        }
    });

}

// ===================================
// FAQ Accordion Functionality
// ===================================
const faqItems = document.querySelectorAll('.faq-item');

/**
 * Toggle FAQ item open/closed state
 * @param {HTMLElement} item - The FAQ item to toggle
 */
function toggleFaqItem(item) {
    const question = item.querySelector('.faq-question');
    const isActive = item.classList.contains('active');

    // Close all FAQ items and update aria-expanded
    faqItems.forEach(faqItem => {
        faqItem.classList.remove('active');
        faqItem.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
    });

    // If the clicked item wasn't active, open it
    if (!isActive) {
        item.classList.add('active');
        question?.setAttribute('aria-expanded', 'true');
    }
}

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');

    // Handle click events
    question.addEventListener('click', () => toggleFaqItem(item));

    // Handle keyboard events (Enter and Space)
    question.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleFaqItem(item);
        }
    });
});

// ===================================
// Carousel Navigation (Applications Section)
// ===================================
const carouselTrack = document.querySelector('.carousel-track');
const carouselCards = document.querySelectorAll('.carousel-card');
const carouselPrevBtn = document.querySelector('.carousel-prev');
const carouselNextBtn = document.querySelector('.carousel-next');

if (carouselTrack && carouselCards.length > 0 && carouselPrevBtn && carouselNextBtn) {
    let currentSlide = 0;
    let isAnimating = false;

    // Calculate slide width dynamically
    function getSlideWidth() {
        const cardWidth = carouselCards[0].offsetWidth;
        const gap = 24; // Gap between cards
        return cardWidth + gap;
    }

    // Update carousel position
    function updateCarousel() {
        const slideWidth = getSlideWidth();
        const offset = -(currentSlide * slideWidth);
        carouselTrack.style.transform = `translateX(${offset}px)`;
    }

    // Next slide
    function nextSlide() {
        if (isAnimating) return;
        isAnimating = true;

        currentSlide = (currentSlide + 1) % carouselCards.length;
        updateCarousel();

        setTimeout(() => {
            isAnimating = false;
        }, 400);
    }

    // Previous slide
    function prevSlide() {
        if (isAnimating) return;
        isAnimating = true;

        currentSlide = (currentSlide - 1 + carouselCards.length) % carouselCards.length;
        updateCarousel();

        setTimeout(() => {
            isAnimating = false;
        }, 400);
    }

    // Event listeners for buttons
    carouselPrevBtn.addEventListener('click', prevSlide);
    carouselNextBtn.addEventListener('click', nextSlide);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
        }
    });

    // Update carousel on window resize
    window.addEventListener('resize', () => {
        updateCarousel();
    });

    console.log('Applications carousel initialized with', carouselCards.length, 'cards');
}

// ===================================
// Quote Form Validation
// ===================================
const quoteForm = document.getElementById('quoteForm');

if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form inputs
        const inputs = quoteForm.querySelectorAll('.form-input');
        let isValid = true;

        // Validate each input
        inputs.forEach(input => {
            // Check if required field is empty
            if (input.hasAttribute('required') && !input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#ef4444';
                return;
            }

            // Validate email format
            if (input.type === 'email') {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value.trim())) {
                    isValid = false;
                    input.style.borderColor = '#ef4444';
                    return;
                }
            }

            // Reset border color if valid
            input.style.borderColor = '#d1d5db';
        });

        // If form is valid, show success message and reset
        if (isValid) {
            alert('Thank you! Your quote request has been submitted successfully. We will contact you soon.');
            quoteForm.reset();
        } else {
            alert('Please fill in all required fields correctly.');
        }
    });

    // Reset border color on input focus
    const formInputs = quoteForm.querySelectorAll('.form-input');
    formInputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.style.borderColor = '#3B82F6';
        });

        input.addEventListener('blur', () => {
            if (!input.value.trim() && input.hasAttribute('required')) {
                input.style.borderColor = '#d1d5db';
            }
        });
    });

    console.log('Quote form validation initialized');
}

// ===================================
// Modal Manager (Handles all modals)
// ===================================
class ModalManager {
    constructor(modalId, triggerBtnId) {
        this.modal = document.getElementById(modalId);
        this.triggerBtn = document.getElementById(triggerBtnId);
        this.closeBtn = this.modal?.querySelector('.modal-close');
        this.form = this.modal?.querySelector('form');
        this.submitBtn = this.modal?.querySelector('.modal-submit-btn');
        this.previousActiveElement = null;

        if (this.modal && this.triggerBtn) {
            this.init();
        }
    }

    init() {
        // Open modal
        this.triggerBtn.addEventListener('click', () => this.open());

        // Close on X button
        this.closeBtn?.addEventListener('click', () => this.close());

        // Close on overlay click
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) this.close();
        });

        // Focus trap
        this.modal.addEventListener('keydown', (e) => this.handleTab(e));
    }

    open() {
        this.previousActiveElement = document.activeElement;
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Focus first input
        const firstInput = this.modal.querySelector('input');
        setTimeout(() => firstInput?.focus(), 100);
    }

    close() {
        this.modal.classList.remove('active');
        document.body.style.overflow = '';
        this.form?.reset();
        if (this.submitBtn) this.submitBtn.disabled = true;

        // Remove error classes
        this.modal.querySelectorAll('.error').forEach(el => el.classList.remove('error'));

        this.previousActiveElement?.focus();
    }

    handleTab(e) {
        if (e.key !== 'Tab') return;

        const focusable = this.modal.querySelectorAll(
            'button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    }
}

// Email validation helper
function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

// ===================================
// Catalogue Download Modal (550px × ~292px)
// ===================================
const catalogueModal = new ModalManager('datasheetModal', 'downloadDatasheetBtn');

if (catalogueModal.modal) {
    const emailInput = document.getElementById('catalogueEmail');
    const submitBtn = document.getElementById('catalogueSubmitBtn');
    const form = document.getElementById('datasheetForm');

    // Enable button when email is valid
    emailInput?.addEventListener('input', () => {
        const isValid = validateEmail(emailInput.value);
        submitBtn.disabled = !isValid;
        emailInput.classList.toggle('error', emailInput.value.trim() && !isValid);
    });

    // Form submission
    form?.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = emailInput.value.trim();
        // Contact field collected for potential backend submission
        const contact = document.getElementById('catalogueContact')?.value.trim(); // eslint-disable-line no-unused-vars

        if (!validateEmail(email)) {
            emailInput.classList.add('error');
            emailInput.focus();
            return;
        }

        submitBtn.disabled = true;
        const originalHTML = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="spinner"></span> Processing...';

        try {
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Trigger download
            const link = document.createElement('a');
            link.href = 'technical-datasheet.pdf';
            link.download = 'Mangalam-HDPE-Technical-Datasheet.pdf';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            alert('Thank you! Your download will begin shortly.');
            catalogueModal.close();
        } catch (error) {
            console.error('Download failed:', error);
            alert('Something went wrong. Please try again.');
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalHTML;
        }
    });

}

// ===================================
// Request Callback Modal (550px × ~348px)
// ===================================
const callbackModal = new ModalManager('callbackModal', 'requestQuoteBtn');

if (callbackModal.modal) {
    const nameInput = document.getElementById('callbackName');
    const companyInput = document.getElementById('callbackCompany');
    const emailInput = document.getElementById('callbackEmail');
    const phoneInput = document.getElementById('callbackPhone');
    const submitBtn = document.getElementById('callbackSubmitBtn');
    const form = document.getElementById('callbackForm');

    // Validate all required fields
    function validateCallbackForm() {
        const name = nameInput?.value.trim();
        const company = companyInput?.value.trim();
        const email = emailInput?.value.trim();
        const phone = phoneInput?.value.trim();

        const isValid = name && company && validateEmail(email) && phone;
        submitBtn.disabled = !isValid;
        return isValid;
    }

    // Add input listeners to all fields
    [nameInput, companyInput, emailInput, phoneInput].forEach(input => {
        input?.addEventListener('input', validateCallbackForm);
    });

    // Email validation visual feedback
    emailInput?.addEventListener('input', () => {
        const email = emailInput.value.trim();
        emailInput.classList.toggle('error', email && !validateEmail(email));
    });

    // Form submission
    form?.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (!validateCallbackForm()) return;

        const formData = {
            name: nameInput.value.trim(),
            company: companyInput.value.trim(),
            email: emailInput.value.trim(),
            countryCode: document.getElementById('callbackCountryCode')?.value || '+91',
            phone: phoneInput.value.trim()
        };

        submitBtn.disabled = true;
        const originalText = submitBtn.textContent;
        submitBtn.innerHTML = '<span class="spinner"></span> Submitting...';

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            console.log('Callback request submitted:', formData);
            alert('Thank you! We will contact you shortly.');
            callbackModal.close();
        } catch (error) {
            console.error('Callback request failed:', error);
            alert('Something went wrong. Please try again.');
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    });

}

// ===================================
// Global ESC Key Handler for Modals
// ===================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (catalogueModal.modal?.classList.contains('active')) {
            catalogueModal.close();
        }
        if (callbackModal.modal?.classList.contains('active')) {
            callbackModal.close();
        }
    }
});
