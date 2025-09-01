# HERE AND NOW AI Gaming Hub

A mobile-friendly, accessible gaming site for ages 10–15, powered by HERE AND NOW AI branding and designed for educational fun.

## 🎮 Features
- Bright, rounded UI with HERE AND NOW AI branding
- Large tap targets for mobile accessibility
- Dynamic games list powered by JSON data
- ARIA roles and semantic HTML
- Real-time theme switching via `data/theme.json`
- Organizational branding integration

## 🚀 Setup
1. Open `index.html` in your browser
2. All content loads dynamically from JSON files in `data/` folder
3. Customize branding, theme, and games by editing JSON files
4. Add images/icons to `assets/` folders

## 📁 File Structure
```
kids-gaming-site/
├── index.html          # Main HTML structure with ARIA labels
├── styles.css          # CSS with variables and responsive design
├── scripts.js          # JavaScript for dynamic content loading
├── data/
│   ├── branding.json   # HERE AND NOW AI organizational branding
│   ├── theme.json      # Color scheme and typography
│   └── games.json      # Games content and metadata
├── assets/
│   ├── images/         # Image assets
│   └── icons/          # Icon assets
└── README.md           # This file
```

## 🎯 How JSON Files Drive the Site

### `data/branding.json`
Controls organizational branding:
- **Logo & Favicon**: Automatically applied to header and browser tab
- **Organization Name**: Displays as main site title
- **Slogan**: Shows in footer
- **Contact Info**: Email and mobile in footer
- **Social Media**: Dynamic social media links
- **Colors**: Primary brand colors override theme defaults

### `data/theme.json`
Controls visual theme:
- **Colors**: CSS custom properties for consistent styling
- **Font**: Typography applied site-wide
- **Note**: Branding colors take precedence over theme colors

### `data/games.json`
Controls content and games:
- **Title & Tagline**: Site heading and hero text
- **Countdown**: Event countdown display
- **Games Array**: Dynamic game cards with difficulty levels
- **Each game includes**: id, name, description, difficulty, and thumbnail

## 🎓 Learning Checkpoints & TODO Exercises

### For Students - HTML (index.html)
- [ ] Add a new section between header and games
- [ ] Implement search form with accessible labels
- [ ] Add keyboard navigation hints

### For Students - CSS (styles.css)
- [ ] Create a dark mode toggle using CSS variables
- [ ] Add hover animations to game cards
- [ ] Improve mobile responsiveness for tablets
- [ ] Implement better focus indicators

### For Students - JavaScript (scripts.js)
- [ ] Add search/filter functionality for games
- [ ] Convert static countdown to live timer
- [ ] Add local storage for user preferences
- [ ] Implement actual game logic for each game
- [ ] Add accessibility features (screen reader support)

### For Students - Data Management
- [ ] Add a new game to `games.json`
- [ ] Customize branding colors in `branding.json`
- [ ] Create different theme variations in `theme.json`
- [ ] Add difficulty filtering based on `games.json` data

## 🔧 Quick Customization

### Change Branding
Edit `data/branding.json` to update:
- Organization name and slogan
- Logo and favicon URLs
- Contact information
- Social media links
- Brand colors

### Change Theme
Edit `data/theme.json` to update:
- Color scheme
- Typography
- Visual styling

### Add Games
Edit `data/games.json` to:
- Add new games to the array
- Update countdown information
- Modify site title and tagline

## 🌟 Live Preview
Changes to JSON files reflect immediately when you refresh the page - no code changes needed!

## 📞 Contact & Support
- **Email**: info@hereandnowai.com
- **Phone**: +91 996 296 1000
- **Website**: [hereandnowai.com](https://hereandnowai.com)

---

**"designed with passion for innovation"** - HERE AND NOW AI
