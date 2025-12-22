# Creating Thumbnails for Your Gallery

## What You Need to Do

Your gallery is now set up to use **two versions** of each image:
- **Large version** (in `href`) - opens in the lightbox
- **Thumbnail version** (in `img src`) - displays in the gallery grid

## Current Setup

✅ **Large images location:** `images /square/`
✅ **Thumbnail location (needs images):** `images /thumbnails/`

## Batch Processing Instructions

You need to create thumbnail versions of all 9 images in your `square` folder.

### Using Photoshop (Batch Action)

1. **Create an Action:**
   - Open one image from `images /square/`
   - Window > Actions
   - Create new action called "Create Thumbnail"
   - Record these steps:
     - Image > Image Size
     - Set width to 400px (height will adjust proportionally)
     - Resolution: 72 ppi
     - Save As > JPEG (Quality: 8-10)
     - Save to `images /thumbnails/` folder
   - Stop recording

2. **Run Batch Process:**
   - File > Automate > Batch
   - Set: Your action set
   - Action: Create Thumbnail
   - Source: Folder (select `images /square/`)
   - Destination: Folder (select `images /thumbnails/`)
   - ✅ Check "Override Action 'Save As' Commands"
   - Click OK

### Alternative: Using Preview (Mac) - Manual but Simple

1. Select all 9 images in `images /square/`
2. Right-click > Open With > Preview
3. Edit > Select All (⌘+A)
4. Tools > Adjust Size
5. Set width to 400 pixels
6. ✅ Check "Scale proportionally"
7. Resolution: 72 pixels/inch
8. Click OK
9. File > Export Selected Images
10. Format: JPEG, Quality: Best
11. Save to `images /thumbnails/`

### Files You Need to Create

These 9 thumbnail files need to be in `images /thumbnails/`:
1. 251018-AyD-3.jpg
2. 251025-NyM-45.jpg
3. 251025-NyM-68.jpg
4. 251025-NyM-96.jpg
5. 251026-MyM-115.jpg
6. 251026-MyM-42.jpg
7. 251026-MyM-45.jpg
8. 251102-AyY-14.jpg
9. 251103-AyM-46.jpg

## Why This Matters

- **Faster page load:** Small thumbnails load quickly
- **Better UX:** Gallery appears instantly
- **Bandwidth savings:** Users only download large images when they click
- **Professional:** This is standard practice for web galleries

## What's Already Done

✅ HTML structure updated with proper GLightbox attributes
✅ `href` points to large images in `square` folder
✅ `img src` points to thumbnails folder
✅ Added proper alt text describing what's visible
✅ Added credits in figcaption
✅ Added data-description for lightbox
✅ aria-labels for accessibility

## Once Thumbnails Are Created

Your gallery will be fully functional! When users:
1. Visit the page → see small, fast-loading thumbnails
2. Click an image → lightbox opens with full-size version
3. Navigate between images in the lightbox

---
**Note:** Your folder name has a space: `images /` - this is fine as long as all your paths match!
