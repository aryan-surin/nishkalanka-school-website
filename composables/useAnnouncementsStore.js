import { ref, readonly } from 'vue';

// Create a state that will be shared across components
const announcements = ref([
  {
    id: '1',
    title: 'Summer Vacation',
    content: 'Summer vacation begins. School reopens on July 15, 2024.',
    publishDate: '2024-06-01',
    endDate: '2024-07-15',
    isHighlight: true
  },
  {
    id: '2',
    title: 'Final Examination Results',
    content: 'Final examination results to be declared on our website.',
    publishDate: '2024-05-20',
    endDate: '2024-05-30',
    isHighlight: true
  },
  {
    id: '3',
    title: 'Parent-Teacher Meeting',
    content: 'Parent-teacher meeting for all classes.',
    publishDate: '2024-05-15',
    endDate: '2024-05-20',
    isHighlight: true
  },
  {
    id: '4',
    title: 'Annual Day Celebration',
    content: 'Join us for our Annual Day Celebration featuring performances by our talented students.',
    publishDate: '2024-04-10',
    endDate: '2024-04-15',
    isHighlight: false
  },
  {
    id: '5',
    title: 'Sports Day Registration',
    content: 'Registration for annual sports day events is now open for all students.',
    publishDate: '2024-03-20',
    endDate: '2024-04-05',
    isHighlight: false
  },
  {
    id: '6',
    title: 'Science Exhibition',
    content: 'Students are invited to participate in the annual science exhibition. Register with your class teacher.',
    publishDate: '2024-03-15',
    endDate: '2024-03-30',
    isHighlight: false
  },
  {
    id: '7',
    title: 'School Field Trip',
    content: 'Permission forms for the upcoming field trip must be submitted by parents before the deadline.',
    publishDate: '2024-02-20',
    endDate: '2024-03-10',
    isHighlight: false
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
