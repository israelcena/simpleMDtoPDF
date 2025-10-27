# Markdown to PDF Converter

A modern, web-based application that converts Markdown text to PDF documents in real-time. Built with React and Material-UI, this tool provides an intuitive split-pane interface with live preview and high-quality PDF generation capabilities.

## Overview

Markdown to PDF Converter is a single-page application that allows users to write Markdown content and instantly see a rendered preview, then export their work as a professionally formatted PDF document. The application features syntax highlighting, support for GitHub Flavored Markdown (GFM), and a responsive, user-friendly interface.

## Features

- **Live Markdown Preview**: Real-time rendering of Markdown content as you type
- **Split-Pane Interface**: Side-by-side editor and preview for seamless workflow
- **Fullscreen Editor Mode**: Distraction-free writing experience with vertical layout
- **PDF Export**: One-click conversion to high-quality PDF documents
- **GitHub Flavored Markdown**: Support for tables, task lists, strikethrough, and more
- **Syntax Highlighting**: Code blocks with automatic language detection and styling
- **Modern UI**: Clean, responsive design powered by Material-UI
- **Interactive Notifications**: User feedback via SweetAlert2 for PDF generation status
- **Browser-Based**: No server required - all processing happens in your browser

## Technology Stack

### Core Technologies
- **React 19** - Modern UI library with functional components and hooks
- **Vite** - Lightning-fast build tool and development server
- **Material-UI (MUI)** - Comprehensive component library and design system

### Markdown & PDF Processing
- **react-markdown** - Markdown parsing and rendering engine
- **remark-gfm** - GitHub Flavored Markdown support
- **prism-react-renderer** + **refractor** - Syntax highlighting for code blocks
- **html2canvas** - HTML-to-canvas conversion for PDF generation
- **jsPDF** - PDF document creation and export

### UI Enhancement
- **SweetAlert2** - Beautiful, responsive alert notifications
- **@mui/icons-material** - Material Design icon set

## Prerequisites

- **Node.js** (version 18 or higher recommended)
- **npm** or **yarn** package manager
- Modern web browser with ES6+ support

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd md-to-pdf
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

## Usage

### Development Mode

Start the development server with hot module replacement (HMR):
```bash
npm run dev
```

### Building for Production

Create an optimized production build:
```bash
npm run build
```

The build output will be generated in the `dist/` directory.

### Preview Production Build

Test the production build locally:
```bash
npm run preview
```

### Code Linting

Run ESLint to check code quality:
```bash
npm run lint
```

## Gitflow Workflow

This project follows the **Gitflow** branching model for organized and collaborative development:

### Branch Structure

- **`main`**: Production-ready code. All releases are tagged here.
- **`develop`**: Integration branch for features. Latest development code resides here.
- **`feature/*`**: Feature branches created from `develop` for new functionality.
- **`hotfix/*`**: Emergency fixes created from `main` for critical production issues.
- **`release/*`**: Release preparation branches created from `develop`.

### Workflow Guidelines

#### Creating a Feature Branch
```bash
# Ensure you're on develop and it's up to date
git checkout develop
git pull origin develop

# Create a new feature branch
git checkout -b feature/your-feature-name
```

#### Working on a Feature
```bash
# Make your changes and commit regularly
git add .
git commit -m "feat: add your feature description"

# Push your feature branch
git push origin feature/your-feature-name
```

#### Merging a Feature
```bash
# When feature is complete, merge back to develop
git checkout develop
git pull origin develop
git merge --no-ff feature/your-feature-name
git push origin develop

# Delete the feature branch
git branch -d feature/your-feature-name
git push origin --delete feature/your-feature-name
```

#### Creating a Hotfix
```bash
# Create hotfix from main
git checkout main
git checkout -b hotfix/issue-description

# Make your fix and commit
git add .
git commit -m "fix: resolve critical issue"

# Merge to both main and develop
git checkout main
git merge --no-ff hotfix/issue-description
git push origin main

git checkout develop
git merge --no-ff hotfix/issue-description
git push origin develop

# Delete hotfix branch
git branch -d hotfix/issue-description
```

### Commit Message Convention

Follow the Conventional Commits specification:

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, missing semicolons, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

Example:
```bash
git commit -m "feat: implement fullscreen editor with vertical layout"
git commit -m "fix: resolve <br> tags appearing in PDF output"
```

## Project Structure

```
md-to-pdf/
├── src/
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # React entry point
│   ├── index.css        # Global styles
│   └── assets/          # Static assets (images, icons)
├── public/              # Public assets served as-is
├── dist/                # Production build output (generated)
├── CLAUDE.md            # AI assistant project documentation
├── eslint.config.js     # ESLint configuration
├── vite.config.js       # Vite build configuration
├── package.json         # Project dependencies and scripts
└── README.md            # This file
```

## How It Works

1. **Markdown Input**: Users type or paste Markdown content in the left editor pane
2. **Live Rendering**: React-markdown processes the input and displays formatted HTML in the right preview pane
3. **PDF Generation**: When "Download PDF" is clicked:
   - The preview area is captured using `html2canvas` at 2x resolution
   - The canvas is converted to a PNG image
   - jsPDF creates a PDF document with appropriate dimensions
   - The image is embedded in the PDF and downloaded as `download.pdf`

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch following the gitflow convention (`feature/your-feature-name`)
3. Make your changes with clear, conventional commit messages
4. Test your changes thoroughly
5. Submit a pull request to the `develop` branch

## License

This project is private and not licensed for public use.

## Support

For issues, questions, or suggestions, please open an issue in the repository's issue tracker.

---

**Built with ❤️ using React, Vite, and Material-UI**
