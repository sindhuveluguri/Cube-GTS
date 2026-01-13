document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav');
    
    if (hamburger && nav) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            nav.classList.toggle('active');
        });

        document.addEventListener('click', function(event) {
            const isClickInsideNav = nav.contains(event.target);
            const isClickOnHamburger = hamburger.contains(event.target);
            
            if (!isClickInsideNav && !isClickOnHamburger && nav.classList.contains('active')) {
                hamburger.classList.remove('active');
                nav.classList.remove('active');
            }
        });

        const navLinks = document.querySelectorAll('.nav-list a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                nav.classList.remove('active');
            });
        });
    }

    initProductGallery();
    initRadioButtons();
    initPercentageCounter();
    initAccordions();
});

function initProductGallery() {
    const mainImage = document.getElementById('mainImage');
    const prevArrow = document.querySelector('.gallery-arrow-prev');
    const nextArrow = document.querySelector('.gallery-arrow-next');
    const dots = document.querySelectorAll('.dot');
    const thumbnails = document.querySelectorAll('.thumbnail');
    
    const images = [
        'assets/perfume_Original.png',
        'assets/perfume_image_1.png',
        'assets/perfume_image_2.png',
        'assets/perfume_image_3.png'
    ];
    
    const thumbnailToImageMap = [0, 1, 2, 3, 0, 1, 2, 3];
    
    let currentThumbnailIndex = 0;
    let currentImageIndex = 0;
    
    function updateGallery(thumbnailIndex) {
        if (thumbnailIndex < 0) thumbnailIndex = 7;
        if (thumbnailIndex >= 8) thumbnailIndex = 0;
        
        currentThumbnailIndex = thumbnailIndex;
        currentImageIndex = thumbnailToImageMap[thumbnailIndex];
        
        const imageSrc = images[currentImageIndex];
        if (mainImage) {
            mainImage.style.opacity = '0';
            setTimeout(() => {
                mainImage.src = imageSrc;
                mainImage.style.opacity = '1';
            }, 150);
        }
        
        dots.forEach((dot, idx) => {
            const dotIcon = dot.querySelector('.dot-icon');
            if (idx === currentImageIndex) {
                dot.classList.add('active');
                if (dotIcon) {
                    dotIcon.src = 'assets/filled_dot.png';
                }
            } else {
                dot.classList.remove('active');
                if (dotIcon) {
                    dotIcon.src = 'assets/empty_dot.png';
                }
            }
        });
        
        thumbnails.forEach((thumb, idx) => {
            if (idx === currentThumbnailIndex) {
                thumb.classList.add('active');
            } else {
                thumb.classList.remove('active');
            }
        });
    }
    
    if (prevArrow) {
        prevArrow.addEventListener('click', function() {
            updateGallery(currentThumbnailIndex - 1);
        });
    }
    
    if (nextArrow) {
        nextArrow.addEventListener('click', function() {
            updateGallery(currentThumbnailIndex + 1);
        });
    }
    
    dots.forEach((dot, imageIndex) => {
        dot.addEventListener('click', function() {
            const thumbnailIndex = thumbnailToImageMap.indexOf(imageIndex);
            if (thumbnailIndex !== -1) {
                updateGallery(thumbnailIndex);
            }
        });
    });
    
    thumbnails.forEach((thumb, thumbnailIndex) => {
        thumb.addEventListener('click', function() {
            updateGallery(thumbnailIndex);
        });
    });
    
    document.addEventListener('keydown', function(event) {
        const gallerySection = document.querySelector('.product-gallery');
        if (gallerySection && document.activeElement.closest('.product-section')) {
            if (event.key === 'ArrowLeft') {
                updateGallery(currentThumbnailIndex - 1);
            } else if (event.key === 'ArrowRight') {
                updateGallery(currentThumbnailIndex + 1);
            }
        }
    });
}

function initRadioButtons() {
    const fragranceRadios = document.querySelectorAll('input[name="fragrance"]');
    const purchaseTypeRadios = document.querySelectorAll('input[name="purchaseType"]');
    const addToCartBtn = document.getElementById('addToCartBtn');
    const singleSubscription = document.getElementById('singleSubscription');
    const doubleSubscription = document.getElementById('doubleSubscription');
    
    function updateAddToCartLink() {
        if (!addToCartBtn) return;
        
        const selectedPurchaseType = document.querySelector('input[name="purchaseType"]:checked')?.value || 'single';
        
        let selectedFragrance = 'original';
        let selectedFragrance2 = null;
        
        if (selectedPurchaseType === 'single') {
            selectedFragrance = document.querySelector('input[name="fragrance"]:checked')?.value || 'original';
        } else if (selectedPurchaseType === 'double') {
            selectedFragrance = document.querySelector('input[name="fragrance1"]:checked')?.value || 'original';
            selectedFragrance2 = document.querySelector('input[name="fragrance2"]:checked')?.value || 'original';
        }
        let cartLink = `#cart/add?fragrance=${selectedFragrance}&type=${selectedPurchaseType}`;
        
        if (selectedFragrance2) {
            cartLink += `&fragrance2=${selectedFragrance2}`;
        }
        
        addToCartBtn.href = cartLink;
    }
    
    function updateSubscriptionDetails() {
        const selectedPurchaseType = document.querySelector('input[name="purchaseType"]:checked')?.value || 'single';
        const singleWrapper = document.querySelector('.single-subscription-wrapper');
        const doubleWrapper = document.getElementById('doubleSubscriptionWrapper');
        const singleContent = document.getElementById('singleSubscriptionContent');
        const doubleContent = document.getElementById('doubleSubscriptionContent');
        const singleDivider = document.querySelector('.single-subscription-divider');
        const doubleDivider = document.getElementById('doubleSubscriptionDivider');
        
        if (singleContent) singleContent.style.display = 'none';
        if (doubleContent) doubleContent.style.display = 'none';
        if (singleDivider) singleDivider.style.display = 'none';
        if (doubleDivider) doubleDivider.style.display = 'none';
        
        if (selectedPurchaseType === 'single') {
            if (singleContent) singleContent.style.display = 'block';
            if (singleDivider) singleDivider.style.display = 'block';
        } else if (selectedPurchaseType === 'double') {
            if (doubleContent) doubleContent.style.display = 'block';
            if (doubleDivider) doubleDivider.style.display = 'block';
        }
        
        updateFragranceRadioIcons();
    }
    
    function updateFragranceRadioIcons() {
        fragranceRadios.forEach(radio => {
            const header = radio.parentElement.querySelector('.fragrance-header');
            if (header) {
                const emptyIcon = header.querySelector('.fragrance-radio-empty');
                const filledIcon = header.querySelector('.fragrance-radio-filled');
                
                if (radio.checked) {
                    if (emptyIcon) emptyIcon.style.display = 'none';
                    if (filledIcon) filledIcon.style.display = 'block';
                } else {
                    if (emptyIcon) emptyIcon.style.display = 'block';
                    if (filledIcon) filledIcon.style.display = 'none';
                }
            }
        });
        
        const fragrance1Radios = document.querySelectorAll('input[name="fragrance1"]');
        fragrance1Radios.forEach(radio => {
            const header = radio.parentElement.querySelector('.fragrance-header');
            if (header) {
                const emptyIcon = header.querySelector('.fragrance-radio-empty');
                const filledIcon = header.querySelector('.fragrance-radio-filled');
                
                if (radio.checked) {
                    if (emptyIcon) emptyIcon.style.display = 'none';
                    if (filledIcon) filledIcon.style.display = 'block';
                } else {
                    if (emptyIcon) emptyIcon.style.display = 'block';
                    if (filledIcon) filledIcon.style.display = 'none';
                }
            }
        });
        
        const fragrance2Radios = document.querySelectorAll('input[name="fragrance2"]');
        fragrance2Radios.forEach(radio => {
            const header = radio.parentElement.querySelector('.fragrance-header');
            if (header) {
                const emptyIcon = header.querySelector('.fragrance-radio-empty');
                const filledIcon = header.querySelector('.fragrance-radio-filled');
                
                if (radio.checked) {
                    if (emptyIcon) emptyIcon.style.display = 'none';
                    if (filledIcon) filledIcon.style.display = 'block';
                } else {
                    if (emptyIcon) emptyIcon.style.display = 'block';
                    if (filledIcon) filledIcon.style.display = 'none';
                }
            }
        });
    }
    
    fragranceRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            updateAddToCartLink();
            updateFragranceRadioIcons();
        });
    });
    
    const fragrance1Radios = document.querySelectorAll('input[name="fragrance1"]');
    fragrance1Radios.forEach(radio => {
        radio.addEventListener('change', function() {
            updateAddToCartLink();
            updateFragranceRadioIcons();
        });
    });
    
    const fragrance2Radios = document.querySelectorAll('input[name="fragrance2"]');
    fragrance2Radios.forEach(radio => {
        radio.addEventListener('change', function() {
            updateAddToCartLink();
            updateFragranceRadioIcons();
        });
    });
    
    purchaseTypeRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            updateAddToCartLink();
        });
    });
    
    updateFragranceRadioIcons();
    
    function updateRadioIcons() {
        purchaseTypeRadios.forEach(radio => {
            const emptyIcon = radio.parentElement.querySelector('.radio-icon-empty');
            const filledIcon = radio.parentElement.querySelector('.radio-icon-filled');
            
            if (radio.checked) {
                if (emptyIcon) emptyIcon.style.display = 'none';
                if (filledIcon) filledIcon.style.display = 'block';
            } else {
                if (emptyIcon) emptyIcon.style.display = 'block';
                if (filledIcon) filledIcon.style.display = 'none';
            }
        });
    }
    
    purchaseTypeRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            updateAddToCartLink();
            updateSubscriptionDetails();
            updateRadioIcons();
        });
    });
    
    updateRadioIcons();
    
    updateAddToCartLink();
    updateSubscriptionDetails();
    updateRadioIcons();
    
    const singleContent = document.getElementById('singleSubscriptionContent');
    if (singleContent && document.querySelector('input[name="purchaseType"][value="single"]')?.checked) {
        singleContent.style.display = 'block';
    }
}

function initPercentageCounter() {
    const percentageNumbers = document.querySelectorAll('.percentage-number');
    let hasAnimated = false;
    
    function animateNumber(element, target) {
        const duration = 2000;
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current) + '%';
        }, 16);
    }
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                
                percentageNumbers.forEach(element => {
                    const target = parseInt(element.getAttribute('data-target'));
                    if (!isNaN(target)) {
                        element.textContent = '0%';
                        setTimeout(() => {
                            animateNumber(element, target);
                        }, 100);
                    }
                });
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    const percentageSection = document.getElementById('percentageSection');
    if (percentageSection) {
        observer.observe(percentageSection);
    }
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

function initAccordions() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach((header, index) => {
        
        const accordionItem = header.parentElement;
        const accordionContent = accordionItem.querySelector('.accordion-content');
        const accordionIcon = header.querySelector('.accordion-icon');
        const isExpanded = header.getAttribute('aria-expanded') === 'true';
        
        if (index === 0 && isExpanded) {
            accordionContent.classList.add('active');
            accordionContent.style.display = 'block';
        }
        
        header.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const accordionItem = this.parentElement;
            const accordionContent = accordionItem.querySelector('.accordion-content');
            const accordionIcon = this.querySelector('.accordion-icon');
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            
            if (isExpanded) {
                this.setAttribute('aria-expanded', 'false');
                accordionContent.classList.remove('active');
                accordionContent.style.display = 'none';
                if (accordionIcon) {
                    accordionIcon.src = 'assets/plus_icon.png';
                    accordionIcon.alt = 'Expand';
                }
            } else {
                this.setAttribute('aria-expanded', 'true');
                accordionContent.classList.add('active');
                accordionContent.style.display = 'block';
                if (accordionIcon) {
                    accordionIcon.src = 'assets/minus_icon.png';
                    accordionIcon.alt = 'Collapse';
                }
            }
        });
    });
}

