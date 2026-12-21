export type Fee = { label: string; amount: string };

export type Astrologer = {
  slug: string;
  name: string;
  title: string;
  photo: string;
  /** Paragraphs. Wrap a phrase in **double asterisks** to bold it. */
  introduction: string[];
  experience: string[];
  interests: string[];
  gurus: string[];
  languages?: string;
  /** Leave undefined while fees are to be announced. */
  fees?: Fee[];
};

/** First entry is the hero of the page. */
export const ASTROLOGERS: Astrologer[] = [
  {
    slug: "abhimanyu-singh-rana",
    name: "Abhimanyu Singh Rana",
    title: "Founder, Peak Life",
    photo: "/astrologers/abhimanyu-singh-rana.jpg",
    introduction: [
      "**Abhimanyu Singh Rana leads Peak Life. He advises industrialists, celebrities and politicians.**",
      "Trained in the Sri Achyutananda Das tradition, he called the success of Chandrayaan-3 and predicted the passage of the Women's Reservation Bill in Parliament.",
      "Jyotish lost royal patronage under centuries of foreign rule. Its development stalled. Its first principles are universal, but they need to be fitted to the modern world. Convertible debt, for instance, is a valid model of growth capital today. Abhimanyu is one of the modern astrologers doing that fitting, for businesses, personal lives and products. A challenge and an opportunity. It excites him.",
      "No birth chart? He uses Vedic Praśna and KP Horary astrology, where the moment of the question becomes the chart.",
    ],
    experience: [
      "**Two schools: a centuries-old tradition, and modern business.**",
      "An IIT Delhi graduate, Abhimanyu began his career with an international consulting firm, working with colleagues on projects from Europe and the USA. He has since built successful businesses and advised the Prime Minister's Office while at the National Knowledge Commission. He serves on the Board of Governors of DPSRU, a Delhi government university, and has advised clients across sectors.",
      "This experience across domains and cultures lets him read the pressures behind a client's situation and open up the layers of Karma and possibilities. Then comes the useful part: how to navigate it.",
    ],
    interests: [
      "Applying the first principles of Karma to situations in life, business and politics. The aim: to help steer clients toward a more meaningful existence.",
    ],
    gurus: [
      "Pt. Sanjay Rath, Paramguru",
      "Freedom Cole, who encouraged Abhimanyu to become a professional practitioner",
      "Dr. Eric Rosenbush",
      "Vivēka Samala",
    ],
    fees: [
      { label: "Urgent (within the next 72 hours)", amount: "₹25,000" },
      { label: "First time", amount: "₹21,000" },
      { label: "Follow up", amount: "₹15,000" },
    ],
  },
  {
    slug: "gaurav-prakash",
    name: "Gaurav Prakash",
    title: "Vedic Astrologer | Vedic Jyotish, Praśna & KP Specialist | Noida",
    photo: "/astrologers/gaurav-prakash.jpg",
    introduction: [
      "Gaurav Prakash has studied Jyotish for 8 years. His training comes from the Śrī Achyutānanda Paramparā, the Orissa lineage of Jyotish carried forward by Pt. Sanjay Rath ji. His foundation is the classical texts, mainly Bṛhat Parāśara Horā Śāstra and the Jaimini Upadeśa Sūtras. He also uses Krishnamurti Paddhati (KP) when a question needs precise, event-level timing.",
    ],
    experience: [
      "Gaurav is an engineer by training, with a B.Tech from IIT Delhi, and serves as an Executive Committee Member of the IIT Delhi Alumni Association. He reads charts as rigorously as he would solve an engineering problem: he cross-checks one method against another, matches daśās with transits, and gives clear, practical guidance that respects the depth of the tradition.",
    ],
    interests: [
      "Parāśara and Jaimini chart analysis, Praśna (even without birth time), KP timing, Panchāṅga and Muhūrta. Consultations: career, finance, health, marriage and relationships, remedial measures.",
    ],
    gurus: ["Hemant Kathuria", "Freedom Cole (Science of Light)"],
    languages: "English and Hindi",
  },
];

export const LINEAGE_PARAGRAPHS: string[] = [
  "All Peak Life astrologers are trained in the Sri Achyutananda Das tradition of Vedic Jyotish, led by Pt. Sanjay Rath.",
  "Sri Achyutananda Das was a 16th-century poet and seer of Odisha, and one of the Pañca Sakhā, the five saints around Sri Chaitanya Mahaprabhu. The Rath family of Puri traces its Jyotish to him. The line runs through Pt. Jagannath Rath to Pt. Kashinath Rath, and then to Pt. Sanjay Rath.",
  "Pt. Rath teaches through the Sri Jagannath Center, founded in 1998, and the Devaguru Brihaspati Center, in the classical method of Maharishi Parashara and Jaimini.",
  "Pt. Rath has opened this divine knowledge to the sincere students and under his guidance there are today teachers and practitioners across the globe, bringing light to the lives of many.",
];
