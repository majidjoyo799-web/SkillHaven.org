gsap.registerPlugin(ScrollTrigger);

const cursorFollower = document.querySelector('.cursor-follower');
const cursorDot = document.querySelector('.cursor-dot');

document.addEventListener('mousemove', (e) => {
    gsap.to(cursorDot, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1
    });
    
    gsap.to(cursorFollower, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.3
    });
});

document.querySelectorAll('a, button, .category-card, .course-card, .instructor-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        gsap.to(cursorFollower, {
            scale: 1.5,
            opacity: 1,
            duration: 0.3
        });
    });
    
    el.addEventListener('mouseleave', () => {
        gsap.to(cursorFollower, {
            scale: 1,
            opacity: 0.5,
            duration: 0.3
        });
    });
});

gsap.from('.hero-content', {
    opacity: 0,
    y: 50,
    duration: 1,
    delay: 0.5
});

gsap.from('.floating-card', {
    opacity: 0,
    scale: 0,
    duration: 1,
    stagger: 0.2,
    delay: 1
});

document.querySelectorAll('.feature-card, .category-card, .course-card, .instructor-card, .roadmap-item').forEach(card => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 50,
        duration: 0.8
    });
});

gsap.from('.section-title', {
    scrollTrigger: {
        trigger: '.section-title',
        start: 'top 80%'
    },
    opacity: 0,
    y: 30,
    duration: 0.8
});

const statNumbers = document.querySelectorAll('.stat-number');
statNumbers.forEach(stat => {
    const target = parseInt(stat.getAttribute('data-target'));
    
    ScrollTrigger.create({
        trigger: stat,
        start: 'top 80%',
        onEnter: () => {
            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = target + (stat.textContent.includes('%') ? '%' : '+');
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current) + (stat.textContent.includes('%') ? '%' : '+');
                }
            }, 30);
        }
    });
});

if (typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(document.querySelectorAll('.tilt'), {
        max: 10,
        speed: 400,
        glare: true,
        'max-glare': 0.2
    });
}

document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        gsap.to(btn, {
            x: x * 0.3,
            y: y * 0.3,
            duration: 0.3
        });
    });
    
    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.5
        });
    });
});

gsap.to('.floating-card', {
    y: -20,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut',
    stagger: 1
});
