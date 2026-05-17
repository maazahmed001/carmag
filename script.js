// Interactive functionality for Maaz's Garage

// Alert on page load to welcome visitors
window.addEventListener('DOMContentLoaded', () => {
    console.log('Welcome to Maaz\'s Garage - Your Automotive Destination!');
    
    // Add a small animation to cards when they come into view
    const cards = document.querySelectorAll('.card, .review-card, .gallery-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
});

// Explore button functionality (only exists on home page)
const exploreBtn = document.getElementById('exploreBtn');
if (exploreBtn) {
    exploreBtn.addEventListener('click', () => {
        alert('🚗 Ready to explore the best in automotive? Check out our Reviews and Gallery sections!');
        // Optional: Scroll to featured section
        document.querySelector('.featured')?.scrollIntoView({ behavior: 'smooth' });
    });
}

// Add a dynamic year to footer (optional enhancement)
const footer = document.querySelector('footer p');
if (footer && !footer.innerText.includes('2026')) {
    const year = new Date().getFullYear();
    footer.innerText = `© ${year} Maaz's Garage. Fueled by passion.`;
}

// Gallery image click handler
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const carName = item.querySelector('.overlay')?.innerText || 'this car';
        alert(`✨ You clicked on ${carName}. Check back soon for a full review!`);
    });
});