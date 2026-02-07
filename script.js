// Data for Projects (Simulating a database or state)
const projects = [
    {
        title: 'E-Commerce Dashboard',
        description: 'A responsive dashboard for managing orders and viewing analytics.',
        tech: 'HTML, CSS, JavaScript'
    },
    {
        title: 'Social Media Feed',
        description: 'Real-time feed simulation with image uploads and likes.',
        tech: 'Vue.js, Firebase'
    },
    {
        title: 'Task Management App',
        description: 'Drag and drop kanban board for personal productivity.',
        tech: 'React, Node.js'
    }
];

// 1. Dynamic Project Rendering
const projectGrid = document.getElementById('project-grid');

function renderProjects() {
    projectGrid.innerHTML = projects.map(project => `
        <div class="card">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <small>${project.tech}</small>
        </div>
    `).join('');
}

// 2. Theme Switching Logic
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

themeToggleBtn.addEventListener('click', () => {
    if (body.classList.contains('light-theme')) {
        body.classList.replace('light-theme', 'dark-theme');
        themeToggleBtn.textContent = '☀️ Light Mode';
    } else {
        body.classList.replace('dark-theme', 'light-theme');
        themeToggleBtn.textContent = '🌙 Dark Mode';
    }
});

// 3. Contact Form Handling
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    alert(`Thanks ${name}! Your message has been sent.`);
    contactForm.reset();
});

// 4. Set Current Year in Footer
document.getElementById('year').textContent = new Date().getFullYear();

// Initialize
renderProjects();