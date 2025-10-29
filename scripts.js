// Theme toggle
const themeToggle = document.getElementById('themeToggle');
function setTheme(t) {
  document.body.setAttribute('data-theme', t);
  localStorage.setItem('theme', t);
}
const saved = localStorage.getItem('theme') || 'dark';
setTheme(saved);
themeToggle.addEventListener('click', () =>
  setTheme(document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark')
);

// Ripple + open in new tab
document.querySelectorAll('.social-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    btn.classList.add('clicked');
    setTimeout(() => btn.classList.remove('clicked'), 400);
    window.open(btn.href, '_blank', 'noopener,noreferrer');
  });
});

// Contact form (mailto)
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const subject = encodeURIComponent('Portfolio message from ' + name);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:your.email@example.com?subject=${subject}&body=${body}`;
});

// Download Resume
document.getElementById('downloadResume').addEventListener('click', () => {
  const cv = `Aryan Jangir
2nd-year Engineering Student
Jaipur, India
Email: your.email@example.com

Skills:
- HTML, CSS, JavaScript, React
- Node.js, MongoDB
- C, Algorithms

Projects:
- Crypto Dashboard
- Notes Sharing App
- Algorithm Visualizer
`;
  const blob = new Blob([cv], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Aryan_Jangir_CV.txt';
  a.click();
  URL.revokeObjectURL(url);
});

// Smooth scroll
document.querySelectorAll('nav a').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(a.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});
