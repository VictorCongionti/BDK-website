# 🚀 BDDK Multi-Page Website Clone - Complete Guide

## 📦 What You Have Downloaded

You now have a **complete, multi-page website** with:

### Core Files:
- ✅ **index.html** - Homepage with 6 feature cards
- ✅ **styles.css** - Complete stylesheet (10KB+ of styling)
- ✅ **common.js** - Shared navigation and footer JavaScript

### Pages Folder (8+ Pages):
- ✅ kurulus.html (About Us with timeline)
- ✅ misyon-vizyon.html (Mission & Vision)
- ✅ baskan-kurul.html (Board Members)
- ✅ iletisim.html (Contact with map)
- ✅ bankalar.html (Banks list with table)
- ✅ aylik-bulten.html (Monthly reports)
- ✅ basin-aciklamasi.html (Press releases)
- ✅ kanunlar.html (Laws and regulations)

### Documentation:
- ✅ README.md - Quick start guide
- ✅ SETUP_GUIDE.md - Detailed setup for all platforms
- ✅ PROJECT_DOCUMENTATION.md - Full development guide

---

## 🎯 NEW: Multi-Page Structure

Unlike the single-file version (bddk-clone.html), this is a **professional multi-page website** with:

1. **Shared Components**: Navigation and footer load automatically on every page
2. **Consistent Design**: All pages use the same CSS styling
3. **Easy to Expand**: Add new pages by copying the template
4. **Organized Structure**: Clean folder hierarchy

---

## 🏃 FASTEST Way to Run (3 Easy Steps)

### Option 1: Python Web Server (Recommended)

```bash
# Step 1: Open Terminal/Command Prompt and navigate to the folder
cd path/to/downloaded/folder

# Step 2: Start the server
python3 -m http.server 8000

# Step 3: Open your browser to:
http://localhost:8000
```

**Why this method?**
- ✅ Navigation works perfectly
- ✅ All pages link correctly
- ✅ Realistic web experience
- ✅ Easy to share on local network

### Option 2: VS Code Live Server (Best for Editing)

1. Open folder in VS Code
2. Install "Live Server" extension
3. Right-click `index.html` → "Open with Live Server"
4. Website opens automatically with auto-refresh!

### Option 3: Double-Click (Works, but limited)

Just double-click `index.html` - it will open in your browser.

**Note:** Some features may not work with file:/// URLs

---

## 🗂️ Understanding the File Structure

```
your-download-folder/
│
├── index.html              ← Start here (Homepage)
├── styles.css              ← All the styling
├── common.js               ← Navigation & footer code
│
├── pages/                  ← All other pages
│   ├── kurulus.html
│   ├── misyon-vizyon.html
│   ├── baskan-kurul.html
│   ├── iletisim.html
│   ├── bankalar.html
│   ├── aylik-bulten.html
│   ├── basin-aciklamasi.html
│   └── kanunlar.html
│
└── Documentation files (.md)
```

---

## 🎨 How the Multi-Page System Works

### Magic of Shared Components

**Navigation Menu (common.js):**
- Loads automatically on every page
- Single place to update menu items
- Mobile-responsive hamburger menu

**Stylesheet (styles.css):**
- One file styles all pages
- Change colors once, affects everywhere
- Pre-built classes for tables, cards, timelines

**Example:** Want to change the blue color?
1. Open `styles.css`
2. Find `#2d6bb3`
3. Replace with your color
4. All pages update instantly!

---

## ➕ Adding New Pages - Step by Step

### Method 1: Copy Existing Page

```bash
# Copy a template page
cp pages/kurulus.html pages/my-new-page.html

# Edit the new file:
# 1. Change the <title>
# 2. Update breadcrumb
# 3. Replace content
# 4. Save
```

### Method 2: Use the Template

Create `pages/my-page.html`:

```html
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Page - BDDK</title>
    <link rel="stylesheet" href="../styles.css">
</head>
<body>
    <!-- Header -->
    <div class="header-top">
        <div class="container">
            <a href="../index.html" class="lang-switcher">EN</a>
        </div>
    </div>

    <!-- Logo -->
    <div class="banner">
        <div class="container">
            <a href="../index.html" class="logo">
                <div class="logo-icon">🏛️</div>
                <span>BDDK</span>
            </a>
        </div>
    </div>

    <!-- Navigation (loads automatically) -->
    <nav id="main-nav"></nav>

    <!-- Breadcrumb -->
    <div class="breadcrumb">
        <div class="container">
            <a href="../index.html">Ana Sayfa</a> / 
            <span>My Page</span>
        </div>
    </div>

    <!-- Main Content -->
    <div class="content-area">
        <div class="container">
            <div class="page-content">
                <h1>My Page Title</h1>
                
                <div class="content-section">
                    <h2>Section 1</h2>
                    <p>Your content here...</p>
                </div>

                <div class="content-section">
                    <h2>Section 2</h2>
                    <p>More content...</p>
                </div>
            </div>
        </div>
    </div>

    <!-- Footer (loads automatically) -->
    <footer id="main-footer"></footer>

    <!-- JavaScript -->
    <script src="../common.js"></script>
</body>
</html>
```

### Add to Navigation Menu

Edit `common.js`, find `navigationHTML`, and add:

```javascript
<li><a href="pages/my-new-page.html">My Page</a></li>
```

---

## 🎨 Using Built-in CSS Classes

### Content Sections
```html
<div class="content-section">
    <h2>Title</h2>
    <p>Content...</p>
</div>
```

### Info Boxes (Blue)
```html
<div class="info-box">
    <h3>Important Information</h3>
    <p>Details...</p>
</div>
```

### Warning Boxes (Yellow)
```html
<div class="warning-box">
    <h3>Warning</h3>
    <p>Be careful about...</p>
</div>
```

### Data Cards Grid
```html
<div class="data-grid">
    <div class="data-card">
        <h3>Card Title</h3>
        <div class="data-value">123</div>
        <div class="data-label">Label</div>
    </div>
    <!-- More cards... -->
</div>
```

### Tables
```html
<table>
    <thead>
        <tr>
            <th>Column 1</th>
            <th>Column 2</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Data 1</td>
            <td>Data 2</td>
        </tr>
    </tbody>
</table>
```

### Timeline
```html
<div class="timeline">
    <div class="timeline-item">
        <div class="timeline-year">2024</div>
        <div class="timeline-content">
            <h3>Event</h3>
            <p>Description...</p>
        </div>
    </div>
</div>
```

---

## 🔧 Common Customizations

### 1. Change Logo
Replace in all files:
```html
<div class="logo-icon">🏛️</div>
```
With:
```html
<img src="your-logo.png" alt="Logo" style="width: 60px; height: 60px;">
```

### 2. Change Colors
In `styles.css`, replace:
- `#2d6bb3` (main blue)
- `#1e4d8b` (dark blue)
- `#f0f7ff` (light blue background)

### 3. Add New Menu Category
In `common.js`, add to navigation:
```javascript
<li>
    <a href="#">Category Name</a>
    <div class="dropdown">
        <div class="dropdown-header">
            <div class="dropdown-icon">📁</div>
            <strong>Category Name</strong>
        </div>
        <a href="pages/page1.html">Page 1</a>
        <a href="pages/page2.html">Page 2</a>
    </div>
</li>
```

---

## 📱 Mobile Features

The website automatically adapts to mobile:
- **Desktop**: Horizontal menu with dropdowns
- **Tablet**: Compact menu
- **Mobile**: Hamburger menu (☰)

Test responsiveness:
1. Press F12 in browser
2. Click device toolbar icon
3. Select different device sizes

---

## 🌐 Publishing Online

### GitHub Pages (FREE)
```bash
# Create GitHub repository
git init
git add .
git commit -m "BDDK website"
git remote add origin your-repo-url
git push -u origin main

# Enable GitHub Pages in repo settings
# Your site: username.github.io/repo-name
```

### Netlify (FREE)
1. Drag and drop folder to netlify.com
2. Get instant URL
3. Free SSL certificate

### Traditional Hosting
Upload all files via FTP, maintaining folder structure.

---

## ❓ Troubleshooting

### Navigation doesn't appear
**Problem**: `common.js` not loading
**Solution**: Check file path - use `../common.js` from pages folder

### Styles not working
**Problem**: CSS path incorrect
**Solution**: Use `../styles.css` from pages folder

### Links broken
**Problem**: Wrong relative paths
**Solution**: 
- From pages → home: `../index.html`
- From pages → other page: `other-page.html`
- From home → pages: `pages/page-name.html`

### Port already in use
**Solution**: Use different port
```bash
python3 -m http.server 8001
```

---

## 📊 Comparison: Single-File vs Multi-Page

| Feature | bddk-clone.html | Multi-Page Version |
|---------|----------------|-------------------|
| File count | 1 | 10+ |
| Easy to edit | ⭐⭐ | ⭐⭐⭐⭐⭐ |
| Professional | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Scalable | ⭐ | ⭐⭐⭐⭐⭐ |
| SEO | ⭐⭐ | ⭐⭐⭐⭐⭐ |
| Load speed | ⭐⭐ | ⭐⭐⭐⭐ |

**Recommendation**: Use multi-page version for real projects!

---

## 🎓 Next Steps

1. ✅ Start the local server
2. ✅ Browse all existing pages
3. ✅ Try editing a page
4. ✅ Create your first new page
5. ✅ Customize colors and content
6. ✅ Add your own images
7. ✅ Deploy online!

---

## 📚 Learning Resources

**Beginner:**
- [HTML Tutorial](https://www.w3schools.com/html/)
- [CSS Tutorial](https://www.w3schools.com/css/)
- [JavaScript Basics](https://www.w3schools.com/js/)

**Advanced:**
- [CSS Grid](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [Responsive Design](https://web.dev/responsive-web-design-basics/)
- [JavaScript DOM](https://javascript.info/document)

---

## ✨ Summary

You now have:
- ✅ A professional multi-page website
- ✅ 8+ ready-to-use pages
- ✅ Shared navigation and styling
- ✅ Mobile-responsive design
- ✅ Easy-to-expand structure
- ✅ Complete documentation

**Everything you need to build a professional website!**

---

## 🤝 Need Help?

Refer to:
1. **README.md** - Quick start
2. **SETUP_GUIDE.md** - Detailed setup
3. **PROJECT_DOCUMENTATION.md** - Full technical docs
4. **This file** - Overview and examples

---

**Enjoy building your BDDK website! 🎉**

*Last updated: February 2026*
