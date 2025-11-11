# Announcement Images

This folder contains images used for announcement modals and detail pages.

## Folder Structure
```
public/images/announcements/
├── README.md (this file)
├── admission-class-xi.jpg       # For Class XI admission announcements
├── admission-nursery.jpg        # For Nursery to IX admission announcements
├── sports-day-2025.jpg          # For Sports Day events
└── default.jpg                  # Default fallback (optional)
```

## Image Specifications

### Recommended Dimensions
- **Width:** 1200px - 1600px
- **Height:** 600px - 800px
- **Aspect Ratio:** 16:9 or 2:1
- **Format:** JPG or PNG
- **File Size:** < 500KB (optimize for web)

### Image Guidelines
1. **High Quality:** Use sharp, professional images
2. **Relevant Content:** Match image to announcement topic
3. **Good Lighting:** Ensure images are well-lit and clear
4. **Composition:** Keep important elements centered (they'll be visible under header overlay)
5. **Brightness:** Images are automatically darkened (brightness: 0.7), so use bright source images

## Usage in Announcements

### Adding Image to Announcement
In `composables/useAnnouncementsStore.js`:

```javascript
{
  id: '2',
  title: 'Your Announcement Title',
  content: '...',
  image: '/images/announcements/your-image.jpg', // ← Add this field
  publishDate: '2025-11-01',
  endDate: '2026-01-20',
  isHighlight: true
}
```

### Fallback Behavior
If no `image` field is provided, the system automatically uses:
- `/images/NS4.jpg` (current school image)

This ensures announcements work even without custom images.

## Example Images to Add

### For Admissions:
- Classroom photos
- Students studying
- School building exterior
- Welcome signs
- Registration desk

### For Events:
- Sports field/ground
- Students participating in activities
- Previous year's event photos
- Event banners/posters

### For Notices:
- School logo
- Notice board
- General school photos

## Adding New Images

1. **Prepare Image:**
   - Resize to recommended dimensions
   - Optimize for web (compress to < 500KB)
   - Save with descriptive name (e.g., `science-fair-2025.jpg`)

2. **Place in Folder:**
   - Save to `public/images/announcements/`

3. **Reference in Announcement:**
   ```javascript
   image: '/images/announcements/science-fair-2025.jpg'
   ```

4. **Test:**
   - View announcement modal on homepage
   - Check announcement detail page
   - Verify image loads correctly

## Current Image Paths

| Announcement | Image Path | Status |
|-------------|------------|--------|
| Class XI Admission | `/images/announcements/admission-class-xi.jpg` | 📁 To be added |
| Nursery-IX Admission | `/images/announcements/admission-nursery.jpg` | 📁 To be added |
| Sports Day 2025 | `/images/announcements/sports-day-2025.jpg` | 📁 To be added |
| Default Fallback | `/images/NS4.jpg` | ✅ Exists |

## Tips for Best Results

1. **Consistency:** Use similar style images across announcements
2. **Branding:** Include school colors or logo when appropriate
3. **Seasonal:** Update images for different academic terms
4. **Rotation:** Consider using different images periodically to keep content fresh
5. **Testing:** Always preview on both desktop and mobile devices

## Need Help?

- Image too large? Use online tools like TinyPNG or ImageOptim
- Need free stock photos? Try Unsplash or Pexels (ensure proper licensing)
- Can't find suitable image? The fallback will work fine!
