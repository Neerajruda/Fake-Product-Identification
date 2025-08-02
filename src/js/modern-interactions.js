// ================================
// MODERN INTERACTIONS & ANIMATIONS
// ================================

document.addEventListener('DOMContentLoaded', function() {
    
    // Theme Toggle Functionality
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const html = document.documentElement;
    
    // Load saved theme or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    html.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    themeToggle?.addEventListener('click', function() {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        // Add transition effect
        this.style.transform = 'rotate(360deg)';
        setTimeout(() => {
            this.style.transform = 'rotate(0deg)';
        }, 300);
    });
    
    function updateThemeIcon(theme) {
        if (themeIcon) {
            themeIcon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
        }
    }
    
    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add scrolled class for backdrop effect
        if (scrollTop > 100) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }
        
        // Hide navbar on scroll down, show on scroll up
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            navbar?.style.setProperty('transform', 'translateY(-100%)');
        } else {
            navbar?.style.setProperty('transform', 'translateY(0)');
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Update active nav link
                updateActiveNavLink(targetId);
            }
        });
    });
    
    // Active Navigation Link Highlighting
    function updateActiveNavLink(targetId) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        const activeLink = document.querySelector(`.nav-link[href="${targetId}"]`);
        activeLink?.classList.add('active');
    }
    
    // Intersection Observer for Section Highlighting
    const sections = document.querySelectorAll('section[id]');
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-80px 0px 0px 0px'
    };
    
    const sectionObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                updateActiveNavLink(`#${entry.target.id}`);
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
    
    // Enhanced Particle Animation System
    function createParticles() {
        const particlesContainer = document.getElementById('particles');
        if (!particlesContainer) return;

        const particleCount = 50;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';

            // Random starting position
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';

            // Random animation delay and duration
            particle.style.animationDelay = Math.random() * 6 + 's';
            particle.style.animationDuration = (Math.random() * 4 + 4) + 's';

            // Random opacity
            particle.style.opacity = Math.random() * 0.5 + 0.2;

            particlesContainer.appendChild(particle);
        }
    }

    // Advanced Particle System for Hero Section
    function createAdvancedParticles() {
        const particleSystemContainer = document.getElementById('particleSystem');
        if (!particleSystemContainer) return;

        const particleTypes = ['particle-large', 'particle-medium', 'particle-small'];
        const particleCount = 30;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            const type = particleTypes[Math.floor(Math.random() * particleTypes.length)];
            particle.className = type;

            // Random starting position
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = '100vh';

            // Random animation delay
            particle.style.animationDelay = Math.random() * 12 + 's';

            // Random horizontal movement
            particle.style.setProperty('--random-x', (Math.random() - 0.5) * 200 + 'px');

            particleSystemContainer.appendChild(particle);
        }
    }
    
    createParticles();
    createAdvancedParticles();
    
    // Floating Icons Animation
    function animateFloatingIcons() {
        const floatingIcons = document.querySelectorAll('.floating-icon');
        
        floatingIcons.forEach((icon, index) => {
            icon.style.animation = `float 6s ease-in-out infinite`;
            icon.style.animationDelay = `${index * 2}s`;
        });
    }
    
    animateFloatingIcons();
    
    // Counter Animation for Stats
    function animateCounters() {
        const statNumbers = document.querySelectorAll('.stat-number[data-target]');
        
        const counterObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(entry.target.getAttribute('data-target'));
                    const duration = 2000; // 2 seconds
                    const increment = target / (duration / 16); // 60fps
                    let current = 0;
                    
                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            entry.target.textContent = Math.floor(current).toLocaleString();
                            requestAnimationFrame(updateCounter);
                        } else {
                            entry.target.textContent = target.toLocaleString();
                        }
                    };
                    
                    updateCounter();
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        statNumbers.forEach(counter => {
            counterObserver.observe(counter);
        });
    }
    
    animateCounters();
    
    // Card Hover Effects
    function enhanceCardInteractions() {
        const cards = document.querySelectorAll('.feature-card, .ecosystem-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.02)';
                this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
                this.style.boxShadow = '';
            });
            
            // Add subtle rotation on mouse move
            card.addEventListener('mousemove', function(e) {
                const rect = this.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                
                const rotateX = (e.clientY - centerY) / 20;
                const rotateY = (centerX - e.clientX) / 20;
                
                this.style.transform = `translateY(-10px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });
        });
    }
    
    enhanceCardInteractions();
    
    // Blockchain Visualization Animation
    function animateBlockchain() {
        const blocks = document.querySelectorAll('.block');
        const chains = document.querySelectorAll('.chain-link');
        
        let currentBlock = 0;
        
        function pulseBlock() {
            // Reset all blocks
            blocks.forEach(block => {
                block.style.transform = 'scale(1)';
                block.style.boxShadow = '0 0 10px rgba(30, 64, 175, 0.3)';
            });
            
            // Pulse current block
            if (blocks[currentBlock]) {
                blocks[currentBlock].style.transform = 'scale(1.2)';
                blocks[currentBlock].style.boxShadow = '0 0 20px rgba(30, 64, 175, 0.8)';
            }
            
            currentBlock = (currentBlock + 1) % blocks.length;
        }
        
        // Animate chain links
        chains.forEach((chain, index) => {
            chain.style.animationDelay = `${index * 0.3}s`;
        });
        
        // Start blockchain animation
        setInterval(pulseBlock, 1000);
    }
    
    animateBlockchain();
    
    // Parallax Effect for Hero Section
    function addParallaxEffect() {
        const hero = document.querySelector('.hero-section');
        if (!hero) return;
        
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const parallaxElements = hero.querySelectorAll('.floating-icon');
            
            parallaxElements.forEach((element, index) => {
                const speed = 0.5 + (index * 0.1);
                element.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });
    }
    
    addParallaxEffect();
    
    // Mobile Menu Toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinks = document.querySelector('.nav-links');
    
    mobileMenuToggle?.addEventListener('click', function() {
        navLinks?.classList.toggle('mobile-open');
        
        const icon = this.querySelector('i');
        if (icon) {
            icon.className = navLinks?.classList.contains('mobile-open') 
                ? 'fas fa-times' 
                : 'fas fa-bars';
        }
    });
    
    // Form Enhancements (for future forms)
    function enhanceForms() {
        const inputs = document.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            // Add focus animation
            input.addEventListener('focus', function() {
                this.parentElement?.classList.add('input-focused');
            });
            
            input.addEventListener('blur', function() {
                this.parentElement?.classList.remove('input-focused');
                if (this.value) {
                    this.parentElement?.classList.add('input-filled');
                } else {
                    this.parentElement?.classList.remove('input-filled');
                }
            });
        });
    }
    
    enhanceForms();
    
    // Loading Animation for Buttons
    function addButtonLoadingStates() {
        const buttons = document.querySelectorAll('.btn-modern');
        
        buttons.forEach(button => {
            button.addEventListener('click', function(e) {
                // Only add loading state for buttons that navigate to other pages
                if (this.href && !this.href.includes('#')) {
                    this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
                    this.style.pointerEvents = 'none';
                }
            });
        });
    }
    
    addButtonLoadingStates();
    
    // Add entrance animations to elements when they come into view
    function addEntranceAnimations() {
        const animatedElements = document.querySelectorAll('.feature-card, .ecosystem-card, .process-step');
        
        const animationObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '0';
                    entry.target.style.transform = 'translateY(30px)';
                    
                    setTimeout(() => {
                        entry.target.style.transition = 'all 0.6s ease-out';
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, 100);
                    
                    animationObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        
        animatedElements.forEach(element => {
            animationObserver.observe(element);
        });
    }
    
    addEntranceAnimations();
    
    // Cursor Trail Effect (Optional, for premium feel)
    function addCursorTrail() {
        const trail = [];
        const trailLength = 10;
        
        document.addEventListener('mousemove', function(e) {
            trail.push({ x: e.clientX, y: e.clientY });
            
            if (trail.length > trailLength) {
                trail.shift();
            }
            
            // Update existing trail elements or create new ones
            trail.forEach((point, index) => {
                let trailElement = document.getElementById(`trail-${index}`);
                
                if (!trailElement) {
                    trailElement = document.createElement('div');
                    trailElement.id = `trail-${index}`;
                    trailElement.style.cssText = `
                        position: fixed;
                        width: 4px;
                        height: 4px;
                        background: rgba(102, 102, 255, ${(index + 1) / trailLength});
                        border-radius: 50%;
                        pointer-events: none;
                        z-index: 9999;
                        transition: all 0.1s ease-out;
                    `;
                    document.body.appendChild(trailElement);
                }
                
                trailElement.style.left = point.x + 'px';
                trailElement.style.top = point.y + 'px';
            });
        });
    }
    
    // Uncomment to enable cursor trail
    // addCursorTrail();
    
    // Performance monitoring
    function logPerformance() {
        window.addEventListener('load', function() {
            const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
            console.log(`Page loaded in ${loadTime}ms`);
        });
    }
    
    logPerformance();
});

// Additional CSS animations that need to be added dynamically
const additionalStyles = `
    .floating-icon {
        position: absolute;
        font-size: 2rem;
        opacity: 0.7;
        animation: float 6s ease-in-out infinite;
        z-index: 1;
    }
    
    .process-flow {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 2rem;
        margin: 3rem 0;
    }
    
    .process-step {
        text-align: center;
        max-width: 250px;
        position: relative;
    }
    
    .step-number {
        width: 60px;
        height: 60px;
        background: var(--gradient-primary);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.5rem;
        font-weight: bold;
        color: white;
        margin: 0 auto 1rem;
        box-shadow: var(--shadow-lg);
    }
    
    .process-arrow {
        font-size: 2rem;
        color: var(--primary);
        display: none;
    }
    
    @media (min-width: 768px) {
        .process-arrow {
            display: block;
        }
    }
    
    .ecosystem-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 2rem;
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 1rem;
    }
    
    .ecosystem-card {
        background: var(--current-surface);
        border-radius: var(--radius-xl);
        padding: 2rem;
        border: 1px solid rgba(255, 255, 255, 0.1);
        transition: all 0.3s ease;
        position: relative;
        overflow: hidden;
    }
    
    .card-header {
        text-align: center;
        margin-bottom: 2rem;
    }
    
    .card-header i {
        font-size: 3rem;
        background: var(--gradient-blockchain);
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
        margin-bottom: 1rem;
        display: block;
    }
    
    .feature-list {
        list-style: none;
        padding: 0;
        margin: 0 0 2rem 0;
    }
    
    .feature-list li {
        padding: 0.5rem 0;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .feature-list i {
        color: var(--blockchain-green);
    }
    
    .stats-section {
        padding: 4rem 0;
        background: var(--current-surface);
    }
    
    .stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 2rem;
        max-width: 1000px;
        margin: 0 auto;
        padding: 0 1rem;
    }
    
    .stat-item {
        text-align: center;
        padding: 2rem;
    }
    
    .stat-icon {
        font-size: 3rem;
        color: var(--primary);
        margin-bottom: 1rem;
    }
    
    .stat-number {
        font-size: 3rem;
        font-weight: bold;
        color: var(--primary);
        display: block;
        margin-bottom: 0.5rem;
    }
    
    .stat-label {
        color: var(--current-text-muted);
        font-weight: 500;
    }
    
    .modern-footer {
        background: var(--current-surface);
        padding: 3rem 0 1rem;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .footer-content {
        display: grid;
        grid-template-columns: 1fr 2fr;
        gap: 3rem;
        margin-bottom: 2rem;
    }
    
    .footer-links {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 2rem;
    }
    
    .link-group h4 {
        margin-bottom: 1rem;
        color: var(--current-text);
    }
    
    .link-group a {
        display: block;
        color: var(--current-text-muted);
        text-decoration: none;
        margin-bottom: 0.5rem;
        transition: color 0.3s ease;
    }
    
    .link-group a:hover {
        color: var(--primary);
    }
    
    .footer-bottom {
        text-align: center;
        padding-top: 2rem;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        color: var(--current-text-muted);
    }
    
    @media (max-width: 768px) {
        .footer-content {
            grid-template-columns: 1fr;
            text-align: center;
        }
        
        .nav-links.mobile-open {
            display: flex !important;
            position: fixed;
            top: 80px;
            left: 0;
            right: 0;
            background: var(--current-surface);
            flex-direction: column;
            padding: 2rem;
            box-shadow: var(--shadow-lg);
            z-index: 999;
        }
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);
