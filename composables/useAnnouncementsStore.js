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
