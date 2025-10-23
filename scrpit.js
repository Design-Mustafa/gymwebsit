// js/script.js

document.addEventListener('DOMContentLoaded', function () {
    
    // Testimonial Carousel Logic
    const testimonialCarouselEl = document.getElementById('testimonialCarousel');
    
    if (testimonialCarouselEl) {
        const testimonialCarousel = new bootstrap.Carousel(testimonialCarouselEl);
        const avatars = document.querySelectorAll('.avatar-group .avatar');
        
        // Function to update the active avatar
        function updateActiveAvatar(activeIndex) {
            avatars.forEach((avatar, index) => {
                if (index === activeIndex) {
                    avatar.classList.add('active');
                } else {
                    avatar.classList.remove('active');
                }
            });
        }

        // Add click event to avatars to control carousel
        avatars.forEach(avatar => {
            avatar.addEventListener('click', function () {
                const slideIndex = parseInt(this.getAttribute('data-bs-slide-to'));
                testimonialCarousel.to(slideIndex);
            });
        });

        // Update active avatar when the carousel slides
        testimonialCarouselEl.addEventListener('slid.bs.carousel', function (event) {
            updateActiveAvatar(event.to);
        });

        // Initialize the first avatar as active
        updateActiveAvatar(0);
    }


    // Optional: Add background to navbar on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('bg-black');
        } else if (window.scrollY === 0 && navbar.classList.contains('bg-black')) {
            // Only remove if it's the default state (e.g., if you want transparent at top)
            // In this design, the navbar is always black, so this isn't strictly needed.
            // But if you wanted it transparent at the top:
            // navbar.classList.remove('bg-black');
        }
    });

});