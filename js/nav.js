// Menu toggle
function toggleMenu() {
  const menu = document.getElementById('navMenu');
  const overlay = document.getElementById('navOverlay');
  menu.classList.toggle('nav-open');
  overlay.classList.toggle('nav-overlay-show');
}

// Theme toggle
function applyTheme(theme) {
  document.body.classList.toggle('light-theme', theme === 'light');
  const icon = document.getElementById('themeIcon');
  const text = document.getElementById('themeText');
  if (icon) icon.textContent = theme === 'light' ? '\u263E' : '\u2606';
  if (text) text.textContent = theme === 'light' ? 'Dark Mode' : 'Light Mode';
  const logoSrc = theme === 'light' ? 'images/logo-light.svg' : 'images/logo-dark.svg';
  document.querySelectorAll('.header-logo, .nav-logo').forEach(img => { img.src = logoSrc; });
}

function toggleTheme() {
  const current = localStorage.getItem('theme') || 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', next);
  applyTheme(next);
}

// Apply saved theme on load (light is the default)
applyTheme(localStorage.getItem('theme') || 'light');

// Search
const allMovies = [
  { name: 'Dada', url: 'dada-movie.html', cast: 'Nandamuri Balakrishna, Manchu Manoj, Kajal Aggarwal', status: 'Now Showing' },
  { name: 'January 12 Vidudala', url: 'january-12-vidudala-movie.html', cast: 'Venkatesh, Kalyan Ram, Keerthy Suresh, Krithi Shetty', status: 'Coming Soon' },
  { name: 'Kaaka', url: 'kaaka-movie.html', cast: 'Chiranjeevi, Anaswara Rajan, Nivetha Pethuraj', status: 'Coming Soon' },
  { name: 'Ustaad Bhagat Singh', url: 'ustaad-movie.html', cast: 'Pawan Kalyan, Sreeleela, Raashii Khanna', status: 'Ended' },
  { name: 'Peddi', url: 'peddi-movie.html', cast: 'Ram Charan, Janhvi Kapoor', status: 'Now Showing' },
  { name: 'Maa Inti Bangaaram', url: 'maa-inti-bangaaram-movie.html', cast: 'Samantha Ruth Prabhu, Gulshan Devaiah, Gautami', status: 'Now Showing' },
  { name: 'Dragon', url: 'dragon-movie.html', cast: 'N.T. Rama Rao Jr., Anil Kapoor, Rukmini Vasanth', status: 'Coming Soon' },
  { name: 'Varanasi', url: 'varanasi-movie.html', cast: 'Mahesh Babu', status: 'Coming Soon' },
  { name: 'Spirit', url: 'spirit-movie.html', cast: 'Prabhas, Triptii Dimri', status: 'Coming Soon' },
  { name: 'Dacoit', url: 'dacoit-movie.html', cast: 'Adivi Sesh, Mrunal Thakur', status: 'Coming Soon' },
];

function toggleSearch() {
  const overlay = document.getElementById('searchOverlay');
  if (!overlay) return;
  const isOpen = overlay.classList.toggle('search-overlay-open');
  if (isOpen) {
    const input = overlay.querySelector('.search-overlay-input');
    if (input) input.focus();
  }
}

function handleSearchInput(e) {
  const q = e.target.value.trim().toLowerCase();
  const results = document.getElementById('searchOverlayResults');
  if (!results) return;
  if (!q) { results.innerHTML = ''; return; }
  const matches = allMovies.filter(m => m.name.toLowerCase().includes(q) || m.cast.toLowerCase().includes(q));
  if (matches.length === 0) {
    results.innerHTML = '<div class="search-item search-empty">No movies found</div>';
  } else {
    results.innerHTML = matches.map(m =>
      `<a href="${m.url}" class="search-item"><div class="search-item-name">${m.name}</div><div class="search-item-meta">${m.cast} &bull; ${m.status}</div></a>`
    ).join('');
  }
}

// Inject Login link into nav if not present
(function() {
  const nav = document.getElementById('navMenu');
  if (!nav) return;
  if (nav.querySelector('.nav-login-link')) return;
  const divider = nav.querySelector('.nav-divider');
  if (!divider) return;
  const link = document.createElement('a');
  link.href = 'login.html';
  link.className = 'nav-link nav-login-link';
  link.id = 'navLoginLink';
  link.textContent = 'Login';
  divider.insertAdjacentElement('afterend', link);
})();

// Update nav login link with Firebase auth state
import("https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js").then(({ initializeApp }) => {
  import("https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js").then(({ getAuth, onAuthStateChanged }) => {
    const app = initializeApp({
      apiKey: "AIzaSyDmGjpEbIo3YupHpWSc8rgzXWESF5-IPCQ",
      authDomain: "gtm-counter.firebaseapp.com",
      databaseURL: "https://gtm-counter-default-rtdb.europe-west1.firebasedatabase.app",
      projectId: "gtm-counter",
      storageBucket: "gtm-counter.firebasestorage.app",
      messagingSenderId: "424507047798",
      appId: "1:424507047798:web:ab288d3575e67917abc457"
    }, 'nav');
    const auth = getAuth(app);
    onAuthStateChanged(auth, (user) => {
      const link = document.getElementById('navLoginLink');
      if (!link) return;
      if (user) {
        link.textContent = user.displayName || 'Account';
      } else {
        link.textContent = 'Login';
      }
    });
  });
});

window.toggleMenu = toggleMenu;
window.toggleTheme = toggleTheme;
if (!window.toggleSearch) window.toggleSearch = toggleSearch;
if (!window.handleSearchInput) window.handleSearchInput = handleSearchInput;
