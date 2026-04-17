import { ref, readonly } from 'vue';

/**
 * ANNOUNCEMENTS STORE
 * 
 * Manages all school announcements with automatic image fallback system.
 * 
 * ADDING NEW ANNOUNCEMENTS:
 * 1. Add announcement object to the announcements array below
 * 2. Include all required fields:
 *    - id: Unique identifier (string)
 *    - title: Announcement title
 *    - content: Full announcement text (supports multi-line with backticks)
 *    - publishDate: Start date (YYYY-MM-DD)
 *    - endDate: End date (YYYY-MM-DD)
 *    - isHighlight: Show in modal/homepage (boolean)
 * 3. OPTIONAL - Add custom image:
 *    - image: '/images/announcements/your-image.jpg'
 *    - If omitted, defaults to '/images/NS4.jpg'
 * 
 * IMAGE GUIDELINES:
 * - Place images in: public/images/announcements/
 * - Recommended size: 1200x600px to 1600x800px
 * - Format: JPG or PNG
 * - Keep file size < 500KB
 * - See public/images/announcements/README.md for details
 */

// Create a state that will be shared across components
const announcements = ref([
  {
    id: '1',
    title: 'ADMISSION FORM FOR CLASS XI (WBCHSE -H.S. CODE-207182) ARTS & COMMERCE STREAM',
    content: 'Applications are now open for Class XI (Arts & Commerce Stream) for the Academic Session 2025-2026. Admissions started on April 15th and are currently active. For more queries, please contact or visit our school office. The online application portal will be open shortly.',
    image: '/images/announcements/admission-class-xi.JPG',
    publishDate: '2025-04-15',
    endDate: '2025-08-31',
    isHighlight: false // Expired – archived
  },
  {
    id: '2',
    title: 'NEW ADMISSION: NEW ACADEMIC YEAR JAN 2026-DEC 2026',
    content: `Admission forms for Classes Nursery to IX are available at the school office on all working days from 8:45 am to 2:50 pm for a fee of ₹300.

Documents Required at the Time of Admission:
1. Birth Certificate (Xerox Copy). Minimum Age criteria for Nursery: 2 Years & 6 Months
2. Passport Size Photo - 2 pcs
3. Transfer Certificate (for Class-I to IX) ORIGINAL
4. Mark-sheet of previous Class (I-VIII)

Documents Required after Six Months from the Date of Admission:
5. Aadhar Card (Xerox Copy)

IMPORTANT NOTICE: Hostel is available only for GIRLS for Class I – XII.

For more information, please visit the school office during working hours or contact us.`,
    image: '/images/announcements/admission-class-xi.JPG',
    publishDate: '2025-11-01',
    endDate: '2026-01-20',
    isHighlight: false // Expired – archived
  },
  {
    id: '3',
    title: 'ADMISSION OPEN: CLASS XI (WBCHSE – H.S. CODE-207182) ARTS & COMMERCE STREAM – ACADEMIC SESSION 2026-2027',
    content: `Admissions are now open for Class XI (Arts & Commerce Stream) for the Academic Session 2026-2027.

Admission forms are available at the school office on all working days from 8:45 am to 2:50 pm.
Form Fee: ₹300/-

Documents Required at the Time of Admission:
1. Madhyamik / Class X Mark-sheet (Original + Xerox Copy)
2. Madhyamik / Class X Admit Card (Original + Xerox Copy)
3. Transfer Certificate from previous school (Original)
4. Birth Certificate (Xerox Copy)
5. Passport Size Photo – 3 pcs
6. Aadhar Card (Xerox Copy)

Available Streams:
• Arts
• Commerce

IMPORTANT NOTICE:
• Hostel facility is available only for GIRLS (Class I – XII).
• Last date to submit admission forms: 30th May 2026.

For more information, please visit the school office during working hours or contact us.`,
    image: '/images/announcements/admission-class-xi.JPG',
    publishDate: '2026-04-15',
    endDate: '2026-05-30',
    isHighlight: true // Active – shown in modal and homepage
  }
]);

// Helper function to format dates for display
const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

// Helper function to get announcement image with fallback
const getAnnouncementImage = (announcement) => {
  // Return custom image if provided, otherwise fallback to default
  return announcement.image || '/images/NS4.jpg';
};

// Get highlighted announcements for homepage
const getHighlightedAnnouncements = () => {
  return announcements.value
    .filter(a => a.isHighlight)
    .map(a => ({
      id: a.id,
      title: a.title,
      date: formatDate(a.publishDate),
      content: a.content,
      image: getAnnouncementImage(a)
    }));
};

// Get all announcements sorted by publish date (newest first)
const getAllAnnouncements = () => {
  return [...announcements.value]
    .sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate))
    .map(a => ({
      ...a,
      image: getAnnouncementImage(a),
      publishDateFormatted: formatDate(a.publishDate),
      endDateFormatted: formatDate(a.endDate)
    }));
};

// Get a single announcement by ID
const getAnnouncementById = (id) => {
  const announcement = announcements.value.find(a => a.id === id);
  if (announcement) {
    return {
      ...announcement,
      image: getAnnouncementImage(announcement),
      publishDateFormatted: formatDate(announcement.publishDate),
      endDateFormatted: formatDate(announcement.endDate)
    };
  }
  return null;
};

// Export the store functions
export function useAnnouncementsStore() {
  return {
    announcements: readonly(announcements),
    getHighlightedAnnouncements,
    getAllAnnouncements,
    getAnnouncementById
  };
}
