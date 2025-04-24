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
  },
  {
    id: '2',
    title: 'Parents day Celebration',
    date: 'February 22, 2025',
    content: 'Our school hosted its Annual Meet Celebration with great joy and participation. Students showcased their talents through various cultural performances and educational displays. The event was attended by parents, alumni, and distinguished guests who appreciated the students\' efforts and achievements.',
    image: '/images/annual-meet/annual1.jpg',
    images: [
      { src: '/images/annual-meet/annual1.jpg', alt: 'Opening ceremony of Annual Meet' },
      { src: '/images/annual-meet/annual2.jpg', alt: 'Cultural performance by students' },
      { src: '/images/annual-meet/annual3.jpg', alt: 'Educational exhibitions' },
      { src: '/images/annual-meet/annual4.jpg', alt: 'Parents and guests at the Annual Meet' },
      { src: '/images/annual-meet/annual5.jpg', alt: 'Award ceremony during Annual Meet' },
      { src: '/images/annual-meet/annual6.jpg', alt: 'Alumni sharing their experiences' },
      { src: '/images/annual-meet/annual7.jpg', alt: 'Students performing a dance' },
      
      { src: '/images/annual-meet/annual8.jpg', alt: 'Drama performance by students' },
      { src: '/images/annual-meet/annual9.jpg', alt: 'Art exhibition at Annual Meet' },
      { src: '/images/annual-meet/annual10.jpg', alt: 'Closing ceremony of Annual Meet' },
      { src: '/images/annual-meet/annual11.jpg', alt: 'Group photo of students and teachers' },
      { src: '/images/annual-meet/annual12.jpg', alt: 'Guests enjoying the performances' }
    ],
    fullContent: `
      <p class="mb-4">The Annual Meet Celebration held on December 15, 2024, was a grand event showcasing the diverse talents and achievements of our students. The school campus was beautifully decorated for the occasion, creating a festive atmosphere that welcomed parents, alumni, and distinguished guests.</p>
      
      <p class="mb-4">The event began with a solemn inauguration ceremony, where the school principal delivered a welcome address highlighting the school's vision and accomplishments over the past year. This was followed by the lighting of the ceremonial lamp by the chief guest, symbolizing the spread of knowledge and wisdom.</p>
      
      <p class="mb-4">The cultural program was a vibrant display of our students' artistic abilities. The choir enchanted the audience with melodious songs, while the dance troupes performed traditional and contemporary dances that reflected India's rich cultural heritage. The drama club staged a thought-provoking play on environmental conservation, which received tremendous applause.</p>
      
      <p class="mb-4">A major highlight of the Annual Meet was the educational exhibition, where students from various grades displayed their innovative science projects, art creations, and literary works. The exhibition demonstrated the school's commitment to project-based learning and interdisciplinary education.</p>
      
      <p class="mb-4">The Annual Meet also served as a platform to recognize and reward outstanding students for their academic excellence, sports achievements, and contributions to community service. The proud parents beamed with joy as their children received medals and certificates from the chief guest.</p>
      
      <p class="mb-4">The Alumni Association took this opportunity to announce several new initiatives, including scholarships for deserving students and mentorship programs to guide current students in their career choices.</p>
      
      <p>The day concluded with a vote of thanks, expressing gratitude to everyone who contributed to making the Annual Meet a resounding success. As the school band played the farewell tune, attendees departed with fond memories of a day filled with celebration, recognition, and community spirit.</p>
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

