const body = document.body;
const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-menu a');
const sections = document.querySelectorAll('main section[id]');
const progress = document.getElementById('scrollProgress');

// Theme
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light') body.classList.add('light');
updateThemeIcon();

themeToggle?.addEventListener('click', () => {
    body.classList.toggle('light');
    localStorage.setItem('portfolio-theme', body.classList.contains('light') ? 'light' : 'dark');
    updateThemeIcon();
});

function updateThemeIcon() {
    if (!themeToggle) return;
    const icon = themeToggle.querySelector('i');
    const light = body.classList.contains('light');
    icon.className = light ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
    themeToggle.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
}

// Mobile menu
menuToggle?.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
});

navLinks.forEach(link => link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    if (menuToggle) menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
}));

// Active section + scroll progress
function updateScrollUI() {
    const scrollTop = window.scrollY;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${height > 0 ? (scrollTop / height) * 100 : 0}%`;

    let current = 'home';
    sections.forEach(section => {
        if (scrollTop >= section.offsetTop - 170) current = section.id;
    });
    navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
}
window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();

// Reveal animation
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// AI portfolio demo
const chatMessages = document.getElementById('chatMessages');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const promptButtons = document.querySelectorAll('.prompt-list button');

const answers = [
    {
        keys: ['introduce', 'introduction', 'about yourself', 'about raheem', 'who is raheem'],
        text: 'Hi! I am Raheem RJ. I am originally from Davanagere, and I am currently staying in Bangalore for my studies. I am an aspiring Software Developer with a strong interest in building practical and user-focused applications. My goal is to begin my career in a growth-oriented organization where I can apply my technical skills, take on challenging projects, and contribute meaningful solutions while continuously learning and developing as a professional.'
    },

    { keys: ['skill', 'technology', 'technologies', 'know'], 
        text: 'Raheem works with Java, Spring Boot, JDBC, SQL, MySQL, HTML, CSS, JavaScript,  Git and GitHub. He is also strengthening problem solving, communication and collaboration.' },
    { keys: ['project', 'projects', 'built', 'work'], text: 'His main projects include a Book Store Management System using Java, Spring Boot, JPA, REST APIs and MySQL, plus the Smart Receipt Scanner & Expense Categorizer using React, Node.js, Express.js, MongoDB and JWT. He also has Excel and SQL mini-projects.' },
    { keys: ['intern', 'internship', 'experience', 'company'], text: 'Raheem completed a Java Full Stack internship at Dyashin Technosoft and a MERN Stack internship at Scontinent Technologies. His work included backend modules, JDBC/MySQL, REST APIs, React components and MongoDB operations.' },
    { keys: ['education', 'degree', 'mca', 'bca', 'college'], text: 'Raheem is pursuing/completed an MCA at SJBIT with a CGPA of 8.60. He completed his BCA at BSCFGC with a CGPA of 8.85, followed by PUC at Sir M V PU College (88.33%) and SSLC at Jnana Naivedya High School (84.64%).' },
    { keys: ['learn', 'learning', 'current', 'focus'], text: 'I am currently pursuing a Python Full Stack Development course at PySpiders, BTM Layout, which I joined on June 1. I chose this program to strengthen my practical development skills, build a stronger foundation in Python and full-stack technologies, and gain industry-oriented knowledge through hands-on learning. Along with Python, I am focusing on SQL, web development, backend technologies and problem-solving skills. My aim is to continuously upgrade my technical abilities and become better prepared to contribute effectively in a professional software development environment'
},
    { keys: ['java', 'backend'], text: 'Java is Raheem’s primary backend focus. His portfolio highlights Java, Spring Boot, JDBC, SQL, MySQL, REST APIs and JPA through practical projects and internship experience.' },
    { keys: ['contact', 'email', 'reach'], text: 'You can contact Raheem at rjraheem6341@gmail.com or connect through the GitHub and LinkedIn links in the Contact section.' }
];

function getAnswer(question) {
    const q = question.toLowerCase();
    const match = answers.find(item => item.keys.some(key => q.includes(key)));
    return match?.text || 'I can answer questions about Raheem’s skills, projects, internships, education and current learning. Try asking “What projects has he built?”';
}

function addMessage(text, type) {
    const message = document.createElement('div');
    message.className = `message ${type}`;
    message.textContent = text;
    chatMessages.appendChild(message);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function askQuestion(question) {
    const clean = question.trim();
    if (!clean) return;
    addMessage(clean, 'user');
    chatInput.value = '';
    setTimeout(() => addMessage(getAnswer(clean), 'bot'), 350);
}

chatForm?.addEventListener('submit', e => {
    e.preventDefault();
    askQuestion(chatInput.value);
});
promptButtons.forEach(button => button.addEventListener('click', () => askQuestion(button.dataset.question || button.textContent)));

document.getElementById('year').textContent = new Date().getFullYear();
