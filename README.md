# Zahra Ali - Data Analyst Portfolio

A modern, professional portfolio website showcasing Zahra Ali's journey as an aspiring Data Analyst and BS Mathematics student.

## 🎯 Overview

This portfolio is designed to present Zahra's academic achievements, technical skills, projects, and certifications in a clean, recruiter-friendly format. The website is fully responsive, optimized for GitHub Pages deployment, and built with pure HTML, CSS, and JavaScript.

## ✨ Features

- **Responsive Design**: Fully responsive layout that works seamlessly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, professional design with subtle animations and smooth transitions
- **Recruiter-Optimized**: Structured to highlight key information that recruiters look for
- **Fast Loading**: Lightweight code with optimized assets
- **GitHub Pages Ready**: Can be deployed instantly to GitHub Pages
- **Interactive Elements**: Smooth scrolling, hover effects, and scroll animations
- **Contact Form**: UI-only contact form (no backend required)

## 📁 Folder Structure

```
portfolio/
│
├── index.html              # Main HTML file
├── style.css               # Stylesheet with all CSS
├── script.js               # JavaScript for interactivity
├── README.md              # Project documentation
│
├── Assets/                # All images and documents
│   ├── profile.jpg        # Profile picture
│   ├── bzu.jpg           # University logo
│   ├── superior.jpg      # College logo
│   ├── kps.jpg           # School logo
│   ├── shield-semester1.jpg   # Academic achievement image
│   ├── shield-semester5.jpg   # Academic achievement image
│   ├── Zahra_CV.pdf      # Resume/CV
│   ├── idea-to-career-poster.pdf
│   ├── bzu-olympiad-poster.pdf
│   ├── graphic-designing-certificate.pdf
│   ├── bzu-olympiad-certificate.pdf
│   ├── codes-meet-certificate.pdf
│   └── game-theory-certificate.pdf
```

## 🚀 GitHub Pages Deployment

### Method 1: Quick Deployment

1. **Create a GitHub Repository**
   ```bash
   # Initialize repository
   git init
   git add .
   git commit -m "Initial commit: Portfolio website"
   ```

2. **Create a new repository on GitHub**
   - Go to [github.com](https://github.com)
   - Click "New Repository"
   - Name it: `portfolio` (or any name you prefer)
   - Don't initialize with README (you already have one)

3. **Push your code**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
   git branch -M main
   git push -u origin main
   ```

4. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click "Settings" tab
   - Scroll to "Pages" section (left sidebar)
   - Under "Source", select "main" branch
   - Click "Save"
   - Your site will be live at: `https://YOUR_USERNAME.github.io/portfolio/`

### Method 2: Using GitHub Username Repository

For a cleaner URL (`https://YOUR_USERNAME.github.io`):

1. Create a repository named exactly: `YOUR_USERNAME.github.io`
2. Follow steps 1-4 from Method 1
3. Your site will be live at: `https://YOUR_USERNAME.github.io`

## 📝 Setup Instructions

### Prerequisites
- Basic understanding of HTML/CSS/JavaScript
- Git installed on your computer
- GitHub account
- All required assets (images and PDFs)

### Local Development

1. **Clone or download this repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/portfolio.git
   cd portfolio
   ```

2. **Add your assets**
   - Create an `Assets` folder (or use root directory)
   - Add all required images and PDF files
   - Update file paths in HTML if using an Assets folder

3. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server:
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Python 2
     python -m SimpleHTTPServer 8000
     
     # Node.js (with http-server)
     npx http-server
     ```

4. **View your site**
   - Navigate to `http://localhost:8000`

## 🎨 Customization

### Update Personal Information

Edit `index.html` and update:
- Name and title in hero section
- About Me content
- Skills lists
- Projects information
- Education details
- Contact information

### Modify Colors

Edit `style.css` and update CSS variables:
```css
:root {
    --primary-blue: #2563EB;
    --dark-blue: #1E3A8A;
    --slate-gray: #334155;
    /* ... other colors */
}
```

### Add/Remove Sections

In `index.html`, simply add or remove `<section>` elements. The JavaScript will automatically handle animations.

## 🔧 Technical Details

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Grid, Flexbox, and animations
- **JavaScript (ES6+)**: Interactive features and animations
- **Google Fonts**: Outfit (headings) and Manrope (body)

### Browser Compatibility
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

### Performance Optimizations
- Minimal external dependencies
- Optimized animations with CSS transforms
- Lazy loading with Intersection Observer
- Lightweight images recommended

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Laptop**: 968px - 1199px
- **Tablet**: 768px - 967px
- **Mobile**: Below 768px

## 📋 Checklist Before Deployment

- [ ] All images are added to the project
- [ ] All PDF files are added
- [ ] Profile picture is clear and professional
- [ ] CV/Resume is up to date
- [ ] Contact information is correct
- [ ] LinkedIn and GitHub links are updated
- [ ] All sections have accurate content
- [ ] Website tested on mobile devices
- [ ] Website tested in different browsers
- [ ] All images have appropriate alt text

## 🎓 Asset Requirements

### Required Images:
1. `profile.jpg` - Professional headshot (recommended: 400x400px or higher, square aspect ratio)
2. `bzu.jpg` - University logo (recommended: 300x300px)
3. `superior.jpg` - College logo (recommended: 300x300px)
4. `kps.jpg` - School logo (recommended: 300x300px)
5. `shield-semester1.jpg` - Semester 1 achievement image
6. `shield-semester5.jpg` - Semester 5 achievement image

### Required PDFs:
1. `Zahra_CV.pdf` - Resume/CV
2. `idea-to-career-poster.pdf` - Project poster
3. `bzu-olympiad-poster.pdf` - Project poster
4. `graphic-designing-certificate.pdf`
5. `bzu-olympiad-certificate.pdf`
6. `codes-meet-certificate.pdf`
7. `game-theory-certificate.pdf`

### Image Optimization Tips:
- Compress images before uploading (use TinyPNG or similar)
- Recommended formats: JPG for photos, PNG for logos
- Keep file sizes under 500KB per image
- Use consistent aspect ratios

## 🔗 Update Links

Don't forget to update these placeholder links:
- LinkedIn profile URL (line 347 in index.html)
- GitHub profile URL (line 359 in index.html)

## 📞 Support

For issues or questions:
- Check that all file paths are correct
- Ensure all assets are in the correct folder
- Verify GitHub Pages is enabled in repository settings
- Check browser console for JavaScript errors

## 📄 License

This portfolio template is free to use and modify for personal use.

## 🙏 Credits

**Design & Development**: Professional portfolio template optimized for Data Analyst roles
**Fonts**: Google Fonts (Outfit & Manrope)
**Icons**: SVG icons (inline)

---

**Built with ❤️ for Data Analysts and Mathematics students**

Last Updated: January 2026
