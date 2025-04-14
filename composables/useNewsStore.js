import { ref } from 'vue';

// Create a reactive global state
const newsItems = ref([
  {
    id: '1',
    title: 'Annual Sports Day Celebration',
    date: 'January 26, 2025',
    content: 'Our school celebrated its Annual Sports Day with great enthusiasm and sporting spirit. Students participated in various athletic events showcasing their talents and competitive abilities. The chief guest, Bishop of the Bagdogra Diocese Paul Simick, inspired everyone with his encouraging words.',
    image: '/images/sports/sports1.jpg',
    images: [
      { src: '/images/sports/sports1.jpg', alt: 'Students participating in races' },
      { src: '/images/sports/sports2.jpg', alt: 'Medal ceremony at Sports Day' },
      { src: '/images/sports/sports3.jpg', alt: 'Sports Day march past' },
      { src: '/images/sports/sports4.jpg', alt: 'Students showing their medals' },
      { src: '/images/sports/sports5.jpg', alt: 'Chief Guest addressing the students' }
    ],
    fullContent: `
      <p class="mb-4">The Annual Sports Day held on January 26, 2025, was a spectacular display of athletic prowess, team spirit, and sportsmanship. The event began with a grand march-past by all the houses, followed by the ceremonial lighting of the sports torch and the solemn taking of the sports oath.</p>
      
      <p class="mb-4">We were honored to have Bishop of the Bagdogra Diocese Paul Simick as our chief guest. In his inspiring address, he emphasized the importance of sports in character building and maintaining physical fitness. He congratulated the school for providing a platform for students to showcase their sporting talents and encouraged them to pursue excellence in both academics and sports.</p>
      
      <p class="mb-4">The day featured a wide range of track and field events, including 100m, 200m, and 400m races, long jump, high jump, shot put, and javelin throw. The inter-house relay races were particularly exciting, with students and parents cheering enthusiastically for their respective houses.</p>
      
      <p class="mb-4">In the team events, the football match between the senior boys was a highlight, showcasing exceptional teamwork and skill. The basketball and volleyball tournaments also saw fierce but friendly competition among the houses.</p>
      
      <p class="mb-4">The Red House emerged as the overall champion, with the Blue House as the runners-up. Individual championships were awarded to Rahul Sharma and Priya Patel in the senior category, and Amit Kumar and Meera Singh in the junior category.</p>
      
      <p class="mb-4">A special demonstration of yoga and gymnastics by our talented students added a unique dimension to the event, highlighting the school's emphasis on holistic physical development.</p>
      
      <p>The day concluded with the presentation of trophies and medals to the winners by our esteemed chief guest, followed by the vote of thanks. The Annual Sports Day 2025 will be remembered as a celebration of the physical prowess, competitive spirit, and sportsmanship of our students.</p>
    `
  }
]);

// Function to get a specific news item by ID
const getNewsItemById = (id) => {
  return newsItems.value.find(item => item.id === id) || null;
};

// Function to add a new news item
const addNewsItem = (item) => {
  newsItems.value.push(item);
};

// Export the composable
export const useNewsStore = () => {
  return {
    newsItems,
    getNewsItemById,
    addNewsItem
  };
};

