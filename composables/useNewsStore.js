import { ref } from 'vue';

// Create a reactive global state
const newsItems = ref([
  {
    id: '1',
    title: 'Annual Day Celebration',
    date: 'May 15, 2024',
    content: 'Our school\'s Annual Day celebration was a grand success with outstanding performances by students across all grades. The chief guest, Fr. Columbus, praised the students\' talents and dedication.',
    image: '/images/NS1.jpg',
    images: [
      { src: '/images/NS1.jpg', alt: 'Students performing on stage' },
      { src: '/images/NS2.jpg', alt: 'Award ceremony' },
      { src: '/images/NS3.jpg', alt: 'Group photo of participants' }
    ],
    fullContent: `
      <p class="mb-4">Our school's Annual Day celebration on May 15, 2024, was a resounding success, showcasing the incredible talents of our students across all grades. The event, themed "Unity in Diversity," brought together our entire school community for an evening of outstanding performances.</p>
      
      <p class="mb-4">The program began with a traditional lamp-lighting ceremony, followed by a welcome address from our Principal, Fr. Columbus. The cultural program featured classical and folk dances, musical performances, skits, and a special choir presentation that captivated the audience.</p>
      
      <p class="mb-4">The highlight of the evening was the magnificent dance drama that portrayed the rich cultural heritage of India. Students from classes 9 and 10 delivered a powerful message about environmental conservation through their thought-provoking skit.</p>
      
      <p class="mb-4">Our chief guest, Fr. Columbus, praised the students' talents and dedication in his address. He emphasized the importance of co-curricular activities in the holistic development of students and commended the school for providing a platform for students to showcase their abilities.</p>
      
      <p class="mb-4">The Annual Day also included an award ceremony, recognizing outstanding achievements in academics, sports, and extracurricular activities. The event concluded with a vote of thanks and the national anthem.</p>
      
      <p>Parents and guests expressed their appreciation for the well-organized event and the high quality of performances. The success of the Annual Day celebration is a testament to the hard work and commitment of our students, teachers, and staff members.</p>
    `
  },
  {
    id: '2',
    title: 'Inter-School Science Exhibition',
    date: 'April 28, 2024',
    content: 'Our students showcased their scientific talents at the Inter-School Science Exhibition and won the first prize for their innovative project on sustainable energy solutions.',
    image: '/images/NS3.jpg',
    images: [
      { src: '/images/NS3.jpg', alt: 'Science project display' },
      { src: '/images/NS4.jpg', alt: 'Students explaining their project' },
      { src: '/images/NS2.jpg', alt: 'Award ceremony' }
    ],
    fullContent: `
      <p class="mb-4">The Inter-School Science Exhibition held on April 28, 2024, at the City Convention Center was a remarkable event where our students demonstrated their scientific acumen and innovative thinking. The theme of this year's exhibition was "Science for Sustainable Future," focusing on solutions to contemporary environmental challenges.</p>
      
      <p class="mb-4">Our school was represented by a team of six students from classes 9 and 11, who presented three projects in different categories. The highlight was the project on "Solar-Powered Water Purification System" developed by Rahul Sharma and Priya Patel from Class 11, which won the first prize in the Innovation category.</p>
      
      <p class="mb-4">Their project featured a cost-effective water purification system powered entirely by solar energy, designed to address water scarcity issues in rural areas. The judges were particularly impressed by the practical application and the detailed research behind the project.</p>
      
      <p class="mb-4">Other notable projects from our school included "Biodegradable Plastic Alternatives" by Aman Gupta and Neha Singh, and "Smart Agriculture Monitoring System" by Vikram Verma and Anjali Mishra, both of which received honorable mentions.</p>
      
      <p class="mb-4">A total of 15 schools participated in the exhibition, making the competition fierce and the achievement even more significant. Our school's success is attributed to the guidance of our dedicated science teachers, especially Mr. Rajesh Kumar and Mrs. Sunita Gupta, who mentored the students throughout their project development.</p>
      
      <p>The exhibition not only provided a platform for students to showcase their talents but also fostered a spirit of scientific inquiry and innovation. The experience has motivated our students to pursue further research in their respective areas of interest.</p>
    `
  },
  {
    id: '3',
    title: 'Sports Day Achievements',
    date: 'March 12, 2024',
    content: "Our school's annual Sports Day was a grand success with students showcasing exceptional athletic skills. The event featured track and field competitions, team sports, and exciting relay races.",
    image: '/images/NS2.jpg',
    images: [
      { src: '/images/NS2.jpg', alt: 'Sports day opening ceremony' },
      { src: '/images/NS1.jpg', alt: 'Students participating in races' },
      { src: '/images/NS4.jpg', alt: 'Award distribution ceremony' }
    ],
    fullContent: `
      <p class="mb-4">The Annual Sports Day held on March 12, 2024, was marked by enthusiastic participation from students across all age groups. The day began with a grand march-past, followed by the lighting of the sports torch and the school sports pledge.</p>
      
      <p class="mb-4">Various athletic events including 100m, 200m, and 400m races, long jump, high jump, shot put, and javelin throw saw fierce but friendly competition among students. The inter-house relay races were particularly exciting, drawing loud cheers from spectators.</p>
      
      <p class="mb-4">Our school's senior football team demonstrated excellent teamwork in an exhibition match, showcasing the skills they've developed through rigorous training sessions throughout the year.</p>
      
      <p class="mb-4">The chief guest, renowned national athlete Ms. Priya Sharma, praised the students' sporting spirit and emphasized the importance of physical fitness alongside academic excellence in her inspirational address.</p>
      
      <p class="mb-4">The Blue House emerged as the overall champion, with the Red House as the runners-up. Individual championships were awarded to Arjun Patel and Meera Singh in the senior category, and Raj Kumar and Sneha Gupta in the junior category.</p>
      
      <p>The day concluded with the presentation of trophies and certificates to the winners, acknowledging their hard work and sporting excellence.</p>
    `
  },
  {
    id: '4',
    title: 'National Mathematics Olympiad Winners',
    date: 'February 28, 2024',
    content: 'Five students from our school have won medals at the National Mathematics Olympiad, demonstrating exceptional problem-solving skills and mathematical aptitude at the prestigious competition.',
    image: '/images/NS4.jpg',
    images: [
      { src: '/images/NS4.jpg', alt: 'Math Olympiad winners with certificates' },
      { src: '/images/NS2.jpg', alt: 'Students participating in the competition' },
      { src: '/images/NS3.jpg', alt: 'Awards ceremony' }
    ],
    fullContent: `
      <p class="mb-4">We are proud to announce that five students from our school have excelled at the National Mathematics Olympiad held at Delhi University on February 28, 2024. This prestigious competition saw participation from over 500 schools across the country.</p>
      
      <p class="mb-4">Rahul Mehta of Class 10 secured a gold medal, demonstrating exceptional prowess in advanced mathematical concepts and problem-solving. Priya Desai and Amit Shah of Class 9 won silver medals, while Sanjay Patel and Neha Sharma of Class 8 brought home bronze medals.</p>
      
      <p class="mb-4">The competition tested students on various mathematical domains including algebra, geometry, number theory, and combinatorics. The problems were designed to challenge students' analytical thinking and creative problem-solving abilities rather than routine calculations.</p>
      
      <p class="mb-4">Our school's Mathematics Department, led by Mr. Rajesh Verma, provided specialized training to the participants through a three-month intensive preparation program that included practice sessions, mock tests, and one-on-one mentoring.</p>
      
      <p class="mb-4">The achievements of our students have been recognized by the Indian Mathematical Society, and they have been invited to participate in a special mathematics camp at the Indian Institute of Science, Bangalore.</p>
      
      <p>The success at the Olympiad reflects our school's commitment to fostering excellence in STEM education and providing platforms for academically gifted students to showcase their talents at national and international levels.</p>
    `
  },
  {
    id: '5',
    title: 'Cultural Exchange Program with Japan',
    date: 'January 15, 2024',
    content: 'Ten students from our school participated in a two-week cultural exchange program with Sakura High School in Tokyo, Japan, gaining valuable international exposure and cross-cultural understanding.',
    image: '/images/NS1.jpg',
    images: [
      { src: '/images/NS1.jpg', alt: 'Students at Tokyo airport' },
      { src: '/images/NS3.jpg', alt: 'Cultural performance by our students' },
      { src: '/images/NS2.jpg', alt: 'Students with Japanese host families' }
    ],
    fullContent: `
      <p class="mb-4">In a significant step towards fostering global citizenship, ten students from Classes 9 and 10 participated in a cultural exchange program with Sakura High School in Tokyo, Japan from January 1-15, 2024. The program aimed at developing cross-cultural understanding and providing students with international exposure.</p>
      
      <p class="mb-4">During their stay, our students lived with Japanese host families, experiencing first-hand the unique aspects of Japanese culture, cuisine, and family life. They attended regular classes at Sakura High School, participating in various academic and co-curricular activities alongside their Japanese peers.</p>
      
      <p class="mb-4">Our students presented various aspects of Indian culture through a special cultural evening featuring classical dances, music performances, and a presentation on India's diversity and heritage. The event was highly appreciated by the Japanese students and faculty.</p>
      
      <p class="mb-4">The program included educational visits to historical sites like the Imperial Palace, Meiji Shrine, and the National Museum of Emerging Science and Innovation. Students also experienced traditional Japanese activities such as tea ceremony, calligraphy, and origami.</p>
      
      <p class="mb-4">As part of the exchange, Sakura High School will be sending their students to our school later this year, continuing this valuable cultural bridge between our institutions.</p>
      
      <p>The participants returned with a broader global perspective, enhanced language skills, and lasting friendships. This exchange program is part of our school's ongoing efforts to provide students with diverse learning experiences beyond traditional classroom education.</p>
    `
  },
  {
    id: '6',
    title: 'Environmental Awareness Campaign',
    date: 'December 5, 2023',
    content: 'Students from our Eco Club led a successful environmental awareness campaign in the local community, focusing on plastic waste reduction and promoting sustainable practices.',
    image: '/images/NS4.jpg',
    images: [
      { src: '/images/NS4.jpg', alt: 'Students planting trees' },
      { src: '/images/NS3.jpg', alt: 'Waste collection drive' },
      { src: '/images/NS2.jpg', alt: 'Environmental awareness workshop' }
    ],
    fullContent: `
      <p class="mb-4">The Eco Club of our school organized a week-long Environmental Awareness Campaign from December 1-7, 2023, focusing on the theme "Small Actions, Big Impact." The initiative aimed to sensitize students and the local community about pressing environmental issues and promote sustainable practices.</p>
      
      <p class="mb-4">The campaign began with a tree plantation drive at the school campus and the adjoining community park, where students planted over 100 native saplings. Each class took responsibility for maintaining specific trees, instilling a sense of environmental stewardship among students.</p>
      
      <p class="mb-4">A highlight of the campaign was the "Plastic-Free Challenge," where students and their families committed to reducing single-use plastics for a month. The Eco Club distributed cloth bags and steel water bottles to encourage sustainable alternatives.</p>
      
      <p class="mb-4">Students conducted door-to-door awareness sessions in the neighborhood, educating residents about waste segregation, composting, and responsible consumption. They also organized a cleanup drive at the local beach, collecting over 200 kg of waste, primarily plastic.</p>
      
      <p class="mb-4">The campaign featured creative competitions including poster making, slogan writing, and a fashion show using recycled materials. These activities helped convey environmental messages through artistic expression.</p>
      
      <p>The campaign concluded with an exhibition showcasing innovative models and projects developed by students that offered solutions to various environmental challenges. The event was attended by local environmental activists and municipal authorities, who praised our students' initiative and commitment to environmental conservation.</p>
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

