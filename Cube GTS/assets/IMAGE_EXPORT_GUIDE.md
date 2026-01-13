# Image Export Guide

## Quick Reference for Exporting Images from Figma

### Step-by-Step Export Process:

1. **Select the element** you want to export in Figma
2. **Check the right sidebar** for the Export section
3. **Click the "+" icon** next to Export
4. **Choose format:**
   - PNG: For logos, icons, graphics with transparency
   - JPG: For photographs and images without transparency
5. **Set size:** 
   - 1x for standard displays
   - 2x for retina/high-DPI displays (recommended)
6. **Click Export** and save to the `assets` folder

### Required Image Files:

#### Logo
- `logo.png` - Header logo (export from header section)

#### Product Gallery - Main Images
- `product-main-1.jpg` - First main product image
- `product-main-2.jpg` - Second main product image  
- `product-main-3.jpg` - Third main product image
- `product-main-4.jpg` - Fourth main product image

#### Product Gallery - Thumbnails
- `product-thumb-1.jpg` - First thumbnail (matches main-1)
- `product-thumb-2.jpg` - Second thumbnail (matches main-2)
- `product-thumb-3.jpg` - Third thumbnail (matches main-3)
- `product-thumb-4.jpg` - Fourth thumbnail (matches main-4)

### Tips:

- **Naming Convention:** Use lowercase with hyphens (kebab-case)
- **File Formats:** 
  - Use JPG for photos (smaller file size)
  - Use PNG for logos/icons (supports transparency)
- **Optimization:** Compress images after export using tools like:
  - TinyPNG (https://tinypng.com)
  - Squoosh (https://squoosh.app)
  - ImageOptim (Mac app)

### Image Dimensions (Recommended):

- **Logo:** 200px width (or as per design)
- **Main Product Images:** 800-1200px width (or as per design)
- **Thumbnails:** 150-200px width (or as per design)

### After Export:

1. Place all exported images in this `assets` folder
2. Verify filenames match exactly (case-sensitive)
3. Test the webpage to ensure all images load correctly
4. Optimize images if file sizes are too large (>500KB)

