[Versión en español](README.es.md)

# Tony Bolaño - Personal Website & CV

A modern, bilingual, and accessible personal website built with [Eleventy (11ty)](https://11ty.dev) and deployed on GitHub Pages. Features a comprehensive CV section, project showcase, and blog capabilities.

## 🌟 Features

### Core Functionality
- **🌍 Bilingual Support**: Full English and Spanish translations
- **🌙 Dark/Light Theme**: Automatic system detection with manual toggle
- **📱 Fully Responsive**: Mobile-first design approach
- **♿ Accessibility Focused**: WCAG 2.1 AA compliant
- **⚡ High Performance**: Optimized for speed and SEO
- **📄 Integrated CV**: Professional resume with downloadable PDF

### Technical Features
- **Static Site Generation**: Built with Eleventy (11ty)
- **Modern CSS**: Custom properties, Grid, Flexbox
- **Progressive Enhancement**: Works without JavaScript
- **Structured Data**: JSON-LD for better SEO
- **GitHub Pages**: Automated deployment

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ (recommended)
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/tonybolanyo/tonybolanyo.github.io.git
   cd tonybolanyo.github.io
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **View the site**
   Open [http://localhost:8080](http://localhost:8080) in your browser

### Build Commands

```bash
# Development with live reload
npm run dev

# Production build
npm run build:production

# Clean build directory
npm run clean

# Debug Eleventy
npm run debug
```

## 📁 Project Structure

```
tonybolanyo.github.io/
├── src/                          # Source files
│   ├── _data/                    # Global data files
│   │   ├── author.json          # Personal information (bilingual)
│   │   ├── cv.json              # CV data (bilingual)
│   │   ├── navigation.json       # Site navigation
│   │   └── site.json            # Site configuration
│   ├── _includes/               # Templates and layouts
│   │   ├── layouts/
│   │   │   ├── base.njk        # Base HTML template
│   │   │   └── cv.njk          # CV-specific layout
│   │   ├── partials/
│   │   │   ├── header.njk      # Site header
│   │   │   └── footer.njk      # Site footer
│   │   └── components/         # Reusable components
│   ├── assets/                  # Static assets
│   │   ├── css/
│   │   │   └── main.css        # Main stylesheet
│   │   ├── js/
│   │   │   └── main.js         # JavaScript functionality
│   │   └── images/             # Images and graphics
│   ├── pages/                   # Page content
│   │   ├── index.md            # Homepage (English)
│   │   ├── cv/                 # CV section
│   │   ├── projects.md         # Projects page
│   │   ├── contact.md          # Contact page
│   │   └── es/                 # Spanish pages
│   │       ├── index.md        # Homepage (Spanish)
│   │       ├── cv/             # CV section (Spanish)
│   │       ├── proyectos.md    # Projects (Spanish)
│   │       └── contacto.md     # Contact (Spanish)
│   └── robots.txt              # SEO robots file
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions deployment
├── .eleventy.js                # Eleventy configuration
├── package.json                # Dependencies and scripts
├── CNAME                       # Custom domain configuration
└── README.md                   # This file
```

## 🎨 Customization

### Updating Personal Information

1. **Basic Information**: Edit `src/_data/author.json`
2. **CV Content**: Edit `src/_data/cv.json`
3. **Site Settings**: Edit `src/_data/site.json`
4. **Navigation**: Edit `src/_data/navigation.json`

### Adding New Content

#### New Page
1. Create markdown file in `src/pages/`
2. Add frontmatter with layout and metadata
3. Update navigation in `src/_data/navigation.json`

#### New Language
1. Add language data to all JSON files in `src/_data/`
2. Create corresponding page structure in `src/pages/[lang]/`
3. Update language switcher in header template

### Styling

The site uses CSS custom properties for easy theming:

```css
:root {
  --color-primary: #2563eb;
  --color-text: #1f2937;
  --color-background: #ffffff;
  /* ... more variables */
}

[data-theme="dark"] {
  --color-text: #f9fafb;
  --color-background: #111827;
  /* ... dark theme overrides */
}
```

## 🚀 Deployment

### GitHub Pages (Recommended)

1. **Repository Setup**
   - Repository name: `[username].github.io`
   - Enable GitHub Pages in repository settings
   - Set source to "GitHub Actions"

2. **Custom Domain** (Optional)
   - Update `CNAME` file with your domain
   - Configure DNS to point to GitHub Pages

3. **Automatic Deployment**
   - Push to `main` branch triggers deployment
   - GitHub Actions builds and deploys automatically

### Manual Deployment

```bash
# Build for production
npm run build:production

# Deploy the _site directory to your hosting provider
```

## 🔧 Configuration

### Environment Variables

Create `.env` file for local development:

```env
ELEVENTY_ENV=development
SITE_URL=http://localhost:8080
```

### GitHub Actions

The deployment workflow in `.github/workflows/deploy.yml` handles:
- Node.js setup and dependency installation
- Production build generation
- Deployment to GitHub Pages

## 📊 Performance

This site is optimized for performance:

- **Lighthouse Score**: 100/100/100/100 (Performance/Accessibility/Best Practices/SEO)
- **First Contentful Paint**: < 1.5s
- **Cumulative Layout Shift**: 0
- **Total Blocking Time**: < 100ms

### Optimization Features
- CSS and JavaScript minification
- Image optimization and lazy loading
- Critical CSS inlining
- Efficient cache headers

## ♿ Accessibility

The site meets WCAG 2.1 AA standards:

- Semantic HTML structure
- Keyboard navigation support
- Screen reader compatibility
- Color contrast compliance
- Focus management
- Alternative text for images

## 🌐 Browser Support

- Chrome/Edge 88+
- Firefox 78+
- Safari 14+
- Mobile browsers with ES2017 support

## 📝 License

MIT License - feel free to use this as a template for your own site.

## 🤝 Contributing

This is a personal website, but suggestions and improvements are welcome:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Contact

- **Email**: tony@tonygb.com
- **LinkedIn**: [linkedin.com/in/tonybolanyo](https://linkedin.com/in/tonybolanyo)
- **GitHub**: [@tonybolanyo](https://github.com/tonybolanyo)
- **Website**: [tonygb.com](https://tonygb.com)

---

**Built with ❤️ using Eleventy, modern web standards, and accessibility in mind.**