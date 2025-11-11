import { ref, readonly } from 'vue';

// Create a state that will be shared across components
const announcements = ref([
  {
    id: '1',
    title: 'ADMISSION FORM FOR CLASS XI (WBCHSE -H.S. CODE-207182) ARTS & COMMERCE STREAM',
    content: 'Applications are now open for Class XI (Arts & Commerce Stream) for the Academic Session 2025-2026. Admissions started on April 15th and are currently active. For more queries, please contact or visit our school office. The online application portal will be open shortly.',
    publishDate: '2025-04-15',
    endDate: '2025-08-31', // Setting end date to future since it's currently active
    isHighlight: true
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
    publishDate: '2025-11-01',
    endDate: '2026-01-20',
    isHighlight: true
  }
]);

// Helper function to format dates for display
const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

// Get highlighted announcements for homepage
const getHighlightedAnnouncements = () => {
  return announcements.value
    .filter(a => a.isHighlight)
    .map(a => ({
      id: a.id,
      title: a.title,
      date: formatDate(a.publishDate),
      content: a.content
    }));
};

// Get all announcements sorted by publish date (newest first)
const getAllAnnouncements = () => {
  return [...announcements.value]
    .sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate))
    .map(a => ({
      ...a,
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
