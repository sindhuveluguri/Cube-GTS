# Background Image Setup Guide

## Quick Fix for Background Image Not Rendering

If your background image is not showing, follow these steps:

### 1. Check Image File Location
Make sure your background image is in the `assets` folder with one of these names:
- `hero-background.jpg`
- `hero-background.png`
- `background.jpg`
- `background.png`
- `hero.jpg`
- `hero.png`

### 2. Check Image File Name
The CSS is set up to look for images with these names. If your image has a different name, you have two options:

**Option A:** Rename your image file to `hero-background.jpg` (or `.png`)

**Option B:** Update the CSS file (`css/styles.css`) and change line 193 to match your image filename:
```css
background-image: url('../assets/YOUR-FILENAME.jpg');
```

### 3. Check File Path
The CSS uses a relative path: `../assets/hero-background.jpg`
- `../` means go up one folder (from `css/` folder)
- `assets/` is the assets folder
- `hero-background.jpg` is the filename

### 4. Common Issues and Solutions

**Issue:** Image not showing
- **Solution:** Check browser console (F12) for 404 errors
- **Solution:** Verify the file is actually in the `assets` folder
- **Solution:** Check file permissions

**Issue:** Image path incorrect
- **Solution:** If using a local server, the path should be relative: `../assets/filename.jpg`
- **Solution:** If opening HTML directly, you might need: `assets/filename.jpg` (without `../`)

**Issue:** Image loads but content is behind it
- **Solution:** This is already fixed with z-index in the CSS

### 5. Testing
1. Open browser developer tools (F12)
2. Go to the Network tab
3. Refresh the page
4. Look for your image file - if it shows 404, the path is wrong
5. Check the Console tab for any error messages

### 6. Alternative: Inline Style (Quick Test)
If you want to test quickly, you can add this directly to the HTML:

In `index.html`, find the `<section class="hero" id="home">` line and change it to:
```html
<section class="hero" id="home" style="background-image: url('assets/YOUR-FILENAME.jpg');">
```

Replace `YOUR-FILENAME.jpg` with your actual image filename.

### 7. Image Format Recommendations
- **JPG:** Best for photographs, smaller file size
- **PNG:** Best for graphics with transparency, larger file size
- **WebP:** Best compression, but check browser support

### 8. Image Optimization
Make sure your image is optimized for web:
- Recommended size: 1920px × 1080px or larger
- File size: Under 500KB if possible
- Use tools like TinyPNG or Squoosh to compress

## Still Not Working?

1. Check the browser console for errors
2. Verify the image file exists in the assets folder
3. Try using an absolute path temporarily to test
4. Make sure the image file isn't corrupted
5. Check file permissions

