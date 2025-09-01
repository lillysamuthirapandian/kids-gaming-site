// Kids Gaming Site JS
// TODO: student exercise: Add event listeners and interactivity

let brandingData = {};
let themeData = {};
let gamesData = {};

// Utility function to fetch JSON data
async function fetchJSON(path) {
  try {
    const response = await fetch(path);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Error fetching ${path}:`, error);
    return null;
  }
}

// Apply theme colors and fonts from theme.json
function applyTheme(theme) {
  if (!theme || !theme.colors) return;
  
  const root = document.documentElement;
  Object.entries(theme.colors).forEach(([key, value]) => {
    root.style.setProperty(`--${key}`, value);
  });
  
  if (theme.font) {
    root.style.setProperty('--font-main', theme.font);
  }
}

// Populate branding elements
function populateBranding(branding) {
  if (!branding) return;
  
  // Logo and favicon
  if (branding.logo && branding.logo.title) {
    const logoImg = document.getElementById('logo');
    if (logoImg) {
      logoImg.src = branding.logo.title;
      logoImg.alt = `${branding.organizationName} Logo`;
    }
  }
  
  if (branding.logo && branding.logo.favicon) {
    const favicon = document.querySelector('link[rel="icon"]') || document.createElement('link');
    favicon.rel = 'icon';
    favicon.href = branding.logo.favicon;
    if (!document.querySelector('link[rel="icon"]')) {
      document.head.appendChild(favicon);
    }
  }
  
  // Organization name and slogan
  if (branding.organizationName) {
    const siteTitle = document.getElementById('site-title');
    if (siteTitle) siteTitle.textContent = branding.organizationName;
  }
  
  if (branding.slogan) {
    const sloganEl = document.getElementById('slogan');
    if (sloganEl) sloganEl.textContent = branding.slogan;
  }
  
  // Contact information
  const contactEl = document.getElementById('contact');
  if (contactEl && (branding.email || branding.mobile)) {
    contactEl.innerHTML = `
      ${branding.email ? `<a href="mailto:${branding.email}">${branding.email}</a>` : ''}
      ${branding.email && branding.mobile ? ' | ' : ''}
      ${branding.mobile ? `<a href="tel:${branding.mobile}">${branding.mobile}</a>` : ''}
    `;
  }
  
  // Social media links
  if (branding.socialMedia) {
    const socialNav = document.getElementById('social-media');
    if (socialNav) {
      const socialLinks = Object.entries(branding.socialMedia)
        .map(([platform, url]) => `
          <a href="${url}" target="_blank" rel="noopener noreferrer" 
             aria-label="${platform.charAt(0).toUpperCase() + platform.slice(1)}">
            ${platform.charAt(0).toUpperCase() + platform.slice(1)}
          </a>
        `).join('');
      socialNav.innerHTML = socialLinks;
    }
  }
}

// Populate games from games.json
function populateGames(games) {
  if (!games || !games.games) return;
  
  // Site tagline
  if (games.tagline) {
    const taglineEl = document.getElementById('site-tagline');
    if (taglineEl) taglineEl.textContent = games.tagline;
  }
  
  // Countdown
  if (games.countdown) {
    const countdownEl = document.getElementById('countdown');
    if (countdownEl) {
      countdownEl.textContent = `🎮 Next event in: ${games.countdown}`;
      countdownEl.className = 'countdown';
    }
  }
  
  // Games grid
  const gamesSection = document.getElementById('games');
  if (gamesSection && games.games.length > 0) {
    gamesSection.innerHTML = games.games.map((game, index) => `
      <div class="game-card" tabindex="0" aria-label="${game.name}" data-game-id="${game.id || index}">
        <div class="game-thumb" style="background: linear-gradient(45deg, var(--primary), var(--accent));">
          🎮
        </div>
        <h3>${game.name}</h3>
        <p>${game.description}</p>
        ${game.difficulty ? `<span class="difficulty ${game.difficulty.toLowerCase()}">${game.difficulty}</span>` : ''}
        <div style="margin-top: 1em;">
          <button onclick="playGame('${game.id || index}')" aria-label="Play ${game.name}">
            Play Now
          </button>
        </div>
      </div>
    `).join('');
  }
}

// Game play function - TODO: student exercise
function playGame(gameId) {
  console.log(`Playing game: ${gameId}`);
  alert(`🎮 Starting game ${gameId}! (TODO: Implement actual game logic)`);
  // TODO: student exercise: Add actual game implementation
  // TODO: student exercise: Add game state management
  // TODO: student exercise: Add scoring system
}

// Search and filter functionality - TODO: student exercise
function initializeGameFilters() {
  // TODO: student exercise: Add search functionality
  // TODO: student exercise: Add difficulty filter
  // TODO: student exercise: Add category filter
  console.log('Game filters ready for implementation');
}

// Initialize countdown timer - TODO: student exercise
function initializeCountdown() {
  // TODO: student exercise: Convert static countdown to live timer
  // TODO: student exercise: Add countdown completion celebration
  console.log('Countdown timer ready for implementation');
}

// Main initialization function
async function initializeSite() {
  try {
    // Load all data files
    [brandingData, themeData, gamesData] = await Promise.all([
      fetchJSON('data/branding.json'),
      fetchJSON('data/theme.json'),
      fetchJSON('data/games.json')
    ]);
    
    // Apply theme first
    if (themeData) {
      applyTheme(themeData);
    }
    
    // Populate content
    if (brandingData && brandingData.brand) {
      populateBranding(brandingData.brand);
    }
    
    if (gamesData) {
      populateGames(gamesData);
    }
    
    // Initialize additional features
    initializeGameFilters();
    initializeCountdown();
    
    console.log('🎮 Kids Gaming Site initialized successfully!');
    
  } catch (error) {
    console.error('Error initializing site:', error);
  }
}

// Add keyboard navigation support
document.addEventListener('keydown', (event) => {
  // TODO: student exercise: Add keyboard shortcuts
  // TODO: student exercise: Improve keyboard navigation
  if (event.key === 'Enter' && event.target.classList.contains('game-card')) {
    const gameId = event.target.dataset.gameId;
    if (gameId) playGame(gameId);
  }
});

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initializeSite);
