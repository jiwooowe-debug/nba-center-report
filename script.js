const toggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
toggle?.addEventListener('click', () => {
  const opened = sidebar.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(opened));
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.nav-link').forEach(item => item.classList.remove('active'));
    link.classList.add('active');
    sidebar.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
  });
});
const sections = [...document.querySelectorAll('main section[id]')];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-25% 0px -65% 0px' });
sections.forEach(section => observer.observe(section));
