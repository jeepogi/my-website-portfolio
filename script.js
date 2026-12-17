if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

function generateStars(containerId, count) {
    const container = document.getElementById(containerId);
    let shadowString = '';

    for (let i = 0; i < count; i++) {
        const x = Math.floor(Math.random() * 2000);
        const y = Math.floor(Math.random() * 4000);
        shadowString += `${x}px ${y}px #ffffff, `;
    }

    shadowString = shadowString.slice(0, -2);
    container.style.boxShadow = shadowString;
}

generateStars('stars', 700);
generateStars('stars2', 200);
generateStars('stars3', 100);

window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    const loaderPercent = document.getElementById('loader-percent');
    let progress = 0;

    const interval = setInterval(() => {
        progress += 1;
        if (loaderPercent) {
            loaderPercent.textContent = `${progress}%`;
        }
        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                loader.classList.add('hidden');
                setTimeout(() => {
                    loader.style.display = 'none';
                    window.scrollTo(0, 0);
                    revealOnScroll();
                }, 600);
            }, 150);
        }
    }, 15);
});

const typewriterElement = document.getElementById('typewriter');
const textToType = "Hi, I'm AJ C. Barraca";
let charIndex = 0;
let isDeleting = false;

function typeWriterLoop() {
    if (!typewriterElement) return;

    if (!isDeleting) {
        typewriterElement.textContent = textToType.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === textToType.length) {
            isDeleting = true;
            setTimeout(typeWriterLoop, 2000);
            return;
        }
    } else {
        typewriterElement.textContent = textToType.substring(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
            isDeleting = false;
            setTimeout(typeWriterLoop, 500);
            return;
        }
    }

    const typingSpeed = isDeleting ? 60 : 110;
    setTimeout(typeWriterLoop, typingSpeed);
}

typeWriterLoop();

const wrapper = document.getElementById('draggable-container');
const idCard = document.getElementById('draggable-id');
const container = document.querySelector('.hero-image-container');

let isDragging = false;
let startY = 0;
let currentPull = 0;
const maxPull = 150;

idCard.addEventListener('pointerdown', (e) => {
    isDragging = true;
    startY = e.clientY - currentPull;
    idCard.style.cursor = 'grabbing';
    idCard.style.animation = 'none';
    idCard.style.transition = 'none';
});

document.addEventListener('pointermove', (e) => {
    if (!isDragging) return;

    let pull = e.clientY - startY;

    if (pull < 0) pull = 0;
    if (pull > maxPull) pull = maxPull;

    currentPull = pull;

    idCard.style.transform = `translateY(${pull}px)`;
});

document.addEventListener('pointerup', () => {
    if (!isDragging) return;
    isDragging = false;
    idCard.style.cursor = 'pointer';

    idCard.style.transition = 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
    idCard.style.transform = `translateY(0px)`;
    currentPull = 0;

    setTimeout(() => {
        if (!isDragging) {
            idCard.style.animation = 'swing 4s ease-in-out infinite alternate';
        }
    }, 600);
});

let currentTiltX = 0;
let currentTiltY = 0;
let targetTiltX = 0;
let targetTiltY = 0;

container.addEventListener('mousemove', (e) => {
    if (isDragging) return;

    const rect = container.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - (rect.width / 2);
    const mouseY = e.clientY - rect.top - (rect.height / 2);

    targetTiltX = -(mouseY / rect.height) * 20;
    targetTiltY = (mouseX / rect.width) * 20;
});

container.addEventListener('mouseleave', () => {
    targetTiltX = 0;
    targetTiltY = 0;
});

function animateTilt() {
    if (!isDragging) {
        currentTiltX += (targetTiltX - currentTiltX) * 0.1;
        currentTiltY += (targetTiltY - currentTiltY) * 0.1;

        if (currentPull === 0) {
            wrapper.style.transform = `scale(1.02) rotateX(${currentTiltX}deg) rotateY(${currentTiltY}deg)`;
        }
    }
    requestAnimationFrame(animateTilt);
}
animateTilt();

const navLinks = document.querySelectorAll('.nav-links a');
const navIndicator = document.querySelector('.nav-indicator');

function moveIndicator(activeLink) {
    if (!activeLink) return;
    const left = activeLink.offsetLeft;
    const width = activeLink.offsetWidth;
    navIndicator.style.left = `${left}px`;
    navIndicator.style.width = `${width}px`;
    navIndicator.style.opacity = '1';
}

window.addEventListener('load', () => {
    const currentActive = document.querySelector('.nav-links a.active');
    moveIndicator(currentActive);
});

window.addEventListener('resize', () => {
    const currentActive = document.querySelector('.nav-links a.active');
    navIndicator.style.transition = 'none';
    moveIndicator(currentActive);
    setTimeout(() => {
        navIndicator.style.transition = 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
    }, 50);
});

const imageModal = document.getElementById('image-modal');
const imageModalTitle = document.getElementById('modal-title');
const imageModalImg = document.getElementById('modal-img');
const imageModalPrev = document.getElementById('modal-prev');
const imageModalNext = document.getElementById('modal-next');
const imageModalClose = document.getElementById('modal-close');

let currentImages = [];
let currentIndex = 0;

document.querySelectorAll('.gallery-card, .certificate-card').forEach(card => {
    card.addEventListener('click', () => {
        const imagesString = card.getAttribute('data-images');
        const imgEl = card.querySelector('img');
        const thumbnailSrc = imgEl ? imgEl.src : '';
        const titleText = card.querySelector('h3')
            ? card.querySelector('h3').innerText
            : (card.getAttribute('data-title') || 'Gallery');

        if (imagesString) {
            currentImages = imagesString.split(',').map(image => image.trim());
        } else {
            currentImages = [thumbnailSrc];
        }

        currentIndex = 0;
        imageModalTitle.innerText = titleText;
        imageModalImg.src = currentImages[currentIndex];

        if (currentImages.length > 1) {
            imageModalPrev.style.display = 'flex';
            imageModalNext.style.display = 'flex';
        } else {
            imageModalPrev.style.display = 'none';
            imageModalNext.style.display = 'none';
        }

        document.querySelectorAll('.train-track').forEach(track => track.classList.add('paused'));

        imageModal.style.display = 'flex';
    });
});

imageModalNext.addEventListener('click', (e) => {
    e.stopPropagation();
    if (currentImages.length <= 1) return;
    currentIndex = (currentIndex + 1) % currentImages.length;
    imageModalImg.src = currentImages[currentIndex];
});

imageModalPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    if (currentImages.length <= 1) return;
    currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
    imageModalImg.src = currentImages[currentIndex];
});

imageModalClose.addEventListener('click', () => {
    imageModal.style.display = 'none';
    document.querySelectorAll('.train-track').forEach(track => track.classList.remove('paused'));
});

imageModal.addEventListener('click', (e) => {
    if (e.target === imageModal) {
        imageModal.style.display = 'none';
        document.querySelectorAll('.train-track').forEach(track => track.classList.remove('paused'));
    }
});

const articleModal = document.getElementById('article-modal');
const articleModalTitle = document.getElementById('article-modal-title');
const articleModalImg = document.getElementById('article-modal-img');
const articleModalText = document.getElementById('article-modal-text');
const articleModalClose = document.getElementById('article-modal-close');

document.querySelectorAll('.journal-card').forEach(card => {
    card.addEventListener('click', () => {
        const title = card.getAttribute('data-title');
        const imgSrc = card.getAttribute('data-image');
        const content = card.getAttribute('data-content');

        articleModalTitle.innerText = title;
        articleModalImg.src = imgSrc;
        articleModalText.innerHTML = content;

        document.querySelectorAll('.train-track').forEach(track => track.classList.add('paused'));

        articleModal.style.display = 'flex';
    });
});

articleModalClose.addEventListener('click', () => {
    articleModal.style.display = 'none';
    document.querySelectorAll('.train-track').forEach(track => track.classList.remove('paused'));
});

articleModal.addEventListener('click', (e) => {
    if (e.target === articleModal) {
        articleModal.style.display = 'none';
        document.querySelectorAll('.train-track').forEach(track => track.classList.remove('paused'));
    }
});

const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-zoom');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 80;

    revealElements.forEach((reveal) => {
        const rect = reveal.getBoundingClientRect();
        const isVisible = rect.top < windowHeight - elementVisible && rect.bottom > elementVisible;

        if (isVisible) {
            reveal.classList.add('active');
        } else {
            reveal.classList.remove('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
setTimeout(revealOnScroll, 1800);

const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
            moveIndicator(link);
        }
    });
});

const themeToggleBtn = document.getElementById('theme-toggle');
const htmlEl = document.documentElement;

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme) {
    htmlEl.setAttribute('data-theme', savedTheme);
}

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlEl.getAttribute('data-theme');
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlEl.setAttribute('data-theme', nextTheme);
        localStorage.setItem('portfolio-theme', nextTheme);
    });
}

let idDragStartY = 0;
idCard.addEventListener('pointerdown', (e) => {
    idDragStartY = e.clientY;
});

idCard.addEventListener('click', (e) => {
    if (Math.abs(e.clientY - idDragStartY) < 8) {
        idCard.classList.toggle('flipped');
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (imageModal.style.display === 'flex') {
            imageModal.style.display = 'none';
            document.querySelectorAll('.train-track').forEach(track => track.classList.remove('paused'));
        }
        if (articleModal.style.display === 'flex') {
            articleModal.style.display = 'none';
            document.querySelectorAll('.train-track').forEach(track => track.classList.remove('paused'));
        }
    }
});