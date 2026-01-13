async function loadComponent(componentName, targetSelector) {
    try {
        const response = await fetch(`components/${componentName}.html`);
        if (!response.ok) {
            throw new Error(`Failed to load ${componentName}: ${response.statusText}`);
        }
        const html = await response.text();
        const target = document.querySelector(targetSelector);
        if (target) {
            target.innerHTML = html;
            return true;
        } else {
            console.error(`Target selector "${targetSelector}" not found`);
            return false;
        }
    } catch (error) {
        console.error(`Error loading component ${componentName}:`, error);
        return false;
    }
}

document.addEventListener('DOMContentLoaded', function() {
    loadComponent('header', 'body').then(() => {
        initHeader();
    });
    
    loadComponent('hero-section', 'main');
    loadComponent('product-section', 'main');
    loadComponent('collection-section', 'main');
    loadComponent('percentage-section', 'main');
    loadComponent('comparison-section', 'main');
});

function initHeader() {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav');
    
    if (hamburger && nav) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            nav.classList.toggle('active');
        });
    }
}

