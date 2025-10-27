# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React-based web application that converts Markdown text to PDF. The app provides a split-pane interface with a Markdown editor on the left and a live preview on the right, with a button to download the rendered content as a PDF.

## Development Commands

**Install dependencies:**
```bash
npm install
```

**Run development server:**
```bash
npm run dev
```
The dev server runs on port 5173 by default with hot module replacement (HMR).

**Build for production:**
```bash
npm run build
```
Outputs to `dist/` directory.

**Preview production build:**
```bash
npm run preview
```

**Lint code:**
```bash
npm run lint
```

## Architecture

### Core Technology Stack
- **React 19** with functional components and hooks
- **Vite** as the build tool and dev server
- **Material-UI (MUI)** for UI components and styling
- **react-markdown** for Markdown parsing and rendering
- **html2canvas** to capture the rendered Markdown preview as an image
- **jsPDF** to generate the PDF from the canvas image

### Application Flow
The app uses a single-component architecture (`App.jsx`):

1. **Markdown Input**: User types Markdown in a Material-UI TextField (left pane)
2. **Live Preview**: ReactMarkdown renders the Markdown in real-time in a Paper component (right pane)
3. **PDF Generation**: When "Download PDF" is clicked:
   - The preview Box (referenced by `previewRef`) is captured using `html2canvas` at 2x scale
   - The canvas is converted to a PNG data URL
   - jsPDF creates a PDF with dimensions matching the canvas
   - The image is added to the PDF and downloaded as `download.pdf`

### Key Implementation Details
- The preview element uses a ref (`previewRef`) to enable html2canvas to capture it
- PDF dimensions are calculated from canvas dimensions divided by 2 to account for the 2x scale
- Material-UI's `CssBaseline` is used for consistent baseline styles
- Custom MUI `sx` props adjust heading sizes in the preview for better PDF output

### File Structure
```
src/
  App.jsx       # Main component with Markdown editor, preview, and PDF generation
  main.jsx      # React app entry point with StrictMode
  index.css     # Global styles
  assets/       # Static assets (SVG, images)
```

## Configuration Files

**vite.config.js**: Minimal Vite config with React plugin

**eslint.config.js**: ESLint configuration using flat config format
- Targets `.js` and `.jsx` files
- Uses recommended rules for React hooks and React Refresh
- Custom rule: allows unused variables if they start with uppercase or underscore
- Ignores `dist/` directory
