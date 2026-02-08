let currentIndex = 0;
const coursesPerLoad = 12;
let filteredCourses = [...coursesData];

const coursesGrid = document.getElementById('coursesGrid');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const filterBtns = document.querySelectorAll('.filter-btn');

function createCourseCard(course) {
    const badgeClass = course.badge.toLowerCase() === 'urdu' ? 'urdu' : course.badge.toLowerCase() === 'new' ? 'new' : '';
    const badgeHTML = course.badge ? `<div class="course-badge ${badgeClass}">${course.badge}</div>` : '';
    
    return `
        <div class="course-card glass tilt" data-category="${course.category}">
            ${badgeHTML}
            <div class="video-wrapper">
                <iframe src="https://www.youtube.com/embed/${course.videoId}" frameborder="0" allowfullscreen></iframe>
            </div>
            <div class="course-content">
                <h3>${course.title}</h3>
                <p class="course-lang"><i class="fas fa-language"></i> ${course.lang}</p>
                <p>${course.desc}</p>
                <div class="course-meta">
                    <span><i class="far fa-clock"></i> ${course.weeks} weeks</span>
                    <span><i class="fas fa-book"></i> ${course.lessons} lessons</span>
                    <span><i class="fas fa-star"></i> ${course.rating}</span>
                </div>
                <button class="course-btn magnetic"><i class="fas fa-play-circle"></i> Start Learning</button>
            </div>
        </div>
    `;
}

function loadCourses() {
    const coursesToLoad = filteredCourses.slice(currentIndex, currentIndex + coursesPerLoad);
    
    coursesToLoad.forEach(course => {
        const courseHTML = createCourseCard(course);
        coursesGrid.insertAdjacentHTML('beforeend', courseHTML);
    });
    
    currentIndex += coursesPerLoad;
    
    if (currentIndex >= filteredCourses.length) {
        loadMoreBtn.style.display = 'none';
    }
    
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll('.tilt'), {
            max: 10,
            speed: 400,
            glare: true,
            'max-glare': 0.2
        });
    }
    
    const newCards = document.querySelectorAll('.course-card');
    newCards.forEach(card => {
        gsap.from(card, {
            opacity: 0,
            y: 50,
            duration: 0.8
        });
    });
}

loadMoreBtn.addEventListener('click', () => {
    loadCourses();
});

const urlParams = new URLSearchParams(window.location.search);
const categoryParam = urlParams.get('category');

window.addEventListener('load', () => {
    if (categoryParam) {
        filterBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-filter') === categoryParam) {
                btn.classList.add('active');
                filteredCourses = coursesData.filter(course => 
                    course.category.split(' ').includes(categoryParam)
                );
            }
        });
    }
    loadCourses();
});

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        coursesGrid.innerHTML = '';
        currentIndex = 0;
        
        if (filter === 'all') {
            filteredCourses = [...coursesData];
        } else {
            filteredCourses = coursesData.filter(course => 
                course.category.split(' ').includes(filter)
            );
        }
        
        loadMoreBtn.style.display = 'block';
        loadCourses();
    });
});
