// Устанавливаем текущий год в футере
document.getElementById('currentYear').textContent = new Date().getFullYear();

// Анимация появления элементов при скролле
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Наблюдаем за элементами таймлайна
document.querySelectorAll('.timeline-item').forEach(item => {
    observer.observe(item);
});

// Наблюдаем за карточками моментов
document.querySelectorAll('.moment-card').forEach(card => {
    observer.observe(card);
});

// Секретная кнопка
const secretBtn = document.getElementById('secretBtn');
const secretMessage = document.getElementById('secretMessage');
const closeSecret = document.getElementById('closeSecret');

if (secretBtn && secretMessage && closeSecret) {
    secretBtn.addEventListener('click', () => {
        secretMessage.style.display = 'block';
        secretBtn.style.display = 'none';
    });
    
    closeSecret.addEventListener('click', () => {
        secretMessage.style.display = 'none';
        secretBtn.style.display = 'block';
    });
}

// Плавная навигация
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Эффект параллакса для героя
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.1}px)`;
    }
});

// Изменение навигации при скролле
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.nav');
    if (window.scrollY > 100) {
        nav.style.padding = '15px 0';
        nav.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    } else {
        nav.style.padding = '20px 0';
        nav.style.boxShadow = 'none';
    }
});

// Загрузка изображений в галерею (замените эти пути на свои)
const galleryItems = document.querySelectorAll('.gallery-item');
const imagePaths = [
    'src/1.jpg',
    'src/2.jpg',
    'src/3.jpg',
    'src/4.jpg',
    'src/5.jpg',
    'src/6.jpg',
    'src/7.jpg',
    'src/8.jpg',
    'src/9.jpg',
    'src/10.jpg',
];

// Пример загрузки изображений (раскомментируйте и укажите пути к фото)
galleryItems.forEach((item, index) => {
    if (imagePaths[index]) {
        const img = document.createElement('img');
        img.src = imagePaths[index];
        img.alt = `Наше фото ${index + 1}`;
        img.style.width = 'auto';
        img.style.height = '100%';
        img.style.objectFit = 'cover';
        item.innerHTML = '';
        item.appendChild(img);
    }
});