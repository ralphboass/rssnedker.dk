document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    document.body.appendChild(overlay);

    // Toggle navigation
    function toggleNav() {
        nav.classList.toggle('active');
        burger.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    }

    burger.addEventListener('click', toggleNav);

    // Close mobile menu when clicking on overlay or a link
    overlay.addEventListener('click', toggleNav);
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                toggleNav();
            }
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Sticky header on scroll
    const header = document.querySelector('header');
    let lastScroll = 0;
    const headerHeight = header.offsetHeight;
    

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll <= 0) {
            header.classList.remove('scroll-up');
            return;
        }
        
        if (currentScroll > lastScroll && !header.classList.contains('scroll-down')) {
            // Scroll Down
            header.classList.remove('scroll-up');
            header.classList.add('scroll-down');
        } else if (currentScroll < lastScroll && header.classList.contains('scroll-down')) {
            // Scroll Up
            header.classList.remove('scroll-down');
            header.classList.add('scroll-up');
        }
        
        // Add shadow when scrolled
        if (currentScroll > 10) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });

    // Form submission handling
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const formObject = {};
            
            // Convert FormData to object
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // Here you would typically send the form data to a server
            console.log('Form submitted:', formObject);
            
            // Show success message
            const submitBtn = this.querySelector('.submit-btn');
            const originalBtnText = submitBtn.textContent;
            
            submitBtn.textContent = 'Besked sendt!';
            submitBtn.style.backgroundColor = '#4CAF50';
            
            // Reset form
            this.reset();
            
            // Reset button after 3 seconds
            setTimeout(() => {
                submitBtn.textContent = originalBtnText;
                submitBtn.style.backgroundColor = '';
            }, 3000);
        });
    }

    // Add animation on scroll
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.service-card, .project-card, .about-content, .contact-info, .contact-form, .projects h2, .services h2, .about h2, .contact h2');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.classList.add('animate');
            }
        });
    };

    // Initial check for elements in viewport
    animateOnScroll();

    // Check for elements in viewport on scroll
    window.addEventListener('scroll', animateOnScroll);

    // Add animation to hero content
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.classList.add('animate');
    }

    // Add active class to current section in navigation
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavigation() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (window.pageYOffset >= (sectionTop - headerHeight - 100)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavigation);
    highlightNavigation(); // Run once on load

    // Lazy loading for images
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    } else {
        // Fallback for browsers that don't support loading="lazy"
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
        document.body.appendChild(script);
    }
});

// Add current year to footer
const currentYear = new Date().getFullYear();
const yearElement = document.querySelector('.footer-bottom p');
if (yearElement) {
    yearElement.textContent = yearElement.textContent.replace('2025', currentYear);
}

// Project Slider
document.querySelectorAll('.project-slider').forEach(slider => {
  const slides = slider.querySelectorAll('.slide');
  let current = 0;

  const showSlide = (index) => {
    slides.forEach((s, i) => s.classList.toggle('active', i === index));
  };

  slider.querySelector('.next').addEventListener('click', () => {
    current = (current + 1) % slides.length;
    showSlide(current);
  });

  slider.querySelector('.prev').addEventListener('click', () => {
    current = (current - 1 + slides.length) % slides.length;
    showSlide(current);
  });
});

// Animate an element from one height to its new natural height
function animateHeight(element, from, to = element.offsetHeight) {
  element.style.overflow = 'hidden';
  const animation = element.animate(
    [{ height: `${from}px` }, { height: `${to}px` }],
    { duration: 350, easing: 'ease-in-out' }
  );
  animation.onfinish = () => { element.style.overflow = ''; };
  return animation;
}

// Read More Toggle Function
function toggleReadMore() {
  const text = document.querySelector('.about-text');
  const button = text.querySelector('.read-more-btn');
  const from = text.offsetHeight;
  const expanded = document.getElementById('hiddenContent').classList.toggle('show');
  button.textContent = expanded ? 'Læs mindre' : 'Læs mere...';
  animateHeight(text, from).finished.then(() => {
    // After collapsing, keep the button on screen
    if (!expanded && button.getBoundingClientRect().top < 0) {
      button.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
}

// Service Card Click Handler
document.addEventListener('DOMContentLoaded', function() {
  const serviceCards = document.querySelectorAll('.service-card.clickable');
  const grid = document.querySelector('.services-grid');
  const mobile = window.matchMedia('(max-width: 768px)');

  const closeGallery = gallery => {
    gallery.classList.remove('active');
    document.querySelector(`[data-service="${gallery.id.replace('gallery-', '')}"]`).classList.remove('selected');
  };

  const collapseGallery = gallery => {
    const animation = animateHeight(gallery, gallery.offsetHeight, 0);
    animation.onfinish = () => {
      gallery.style.overflow = '';
      closeGallery(gallery);
      const card = document.querySelector('.service-card.selected') || grid;
      if (card.getBoundingClientRect().top < 0) {
        card.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
  };

  serviceCards.forEach(card => {
    card.addEventListener('click', function() {
      const gallery = document.getElementById(`gallery-${this.dataset.service}`);
      if (gallery.classList.contains('active')) {
        collapseGallery(gallery);
        return;
      }

      const open = document.querySelector('.service-gallery.active');
      let from = 0;
      if (open) {
        const top = card.getBoundingClientRect().top;
        if (!mobile.matches) from = open.offsetHeight;
        closeGallery(open);
        // Keep the tapped card in place when a gallery above it closes
        window.scrollBy({ top: card.getBoundingClientRect().top - top, behavior: 'instant' });
      }

      // On mobile the photos open right below the tapped card
      if (mobile.matches) card.after(gallery);
      else grid.append(gallery);
      card.classList.add('selected');
      gallery.classList.add('active');
      animateHeight(gallery, from).finished.then(() => {
        (mobile.matches ? card : gallery).scrollIntoView({ behavior: 'smooth', block: mobile.matches ? 'start' : 'nearest' });
      });
    });
  });

  // Close gallery buttons
  document.querySelectorAll('.close-gallery').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      collapseGallery(this.closest('.service-gallery'));
    });
  });
  
  // Toggle Projects Button
  const toggleProjectsBtn = document.getElementById('toggleProjectsBtn');
  const hiddenProjects = document.querySelector('.hidden-projects');
  
  if (toggleProjectsBtn && hiddenProjects) {
    toggleProjectsBtn.addEventListener('click', function() {
      if (hiddenProjects.style.display === 'none') {
        hiddenProjects.style.display = 'grid';
        this.textContent = 'Skjul projekter';
        
        // Initialize sliders for newly shown projects
        hiddenProjects.querySelectorAll('.project-slider').forEach(slider => {
          const slides = slider.querySelectorAll('.slide');
          let current = 0;

          const showSlide = (index) => {
            slides.forEach((s, i) => s.classList.toggle('active', i === index));
          };

          slider.querySelector('.next').addEventListener('click', () => {
            current = (current + 1) % slides.length;
            showSlide(current);
          });

          slider.querySelector('.prev').addEventListener('click', () => {
            current = (current - 1 + slides.length) % slides.length;
            showSlide(current);
          });
        });
      } else {
        hiddenProjects.style.display = 'none';
        this.textContent = 'Se flere projekter';
      }
    });
  }
});
