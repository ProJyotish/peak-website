export type Astrologer = {
  slug: string;
  name: string;
  title: string;
  photo: string;
  introduction: string;
  experience: string;
  interests: string;
  gurus: string[];
  languages?: string;
};

/** First entry is the hero of the page. */
export const ASTROLOGERS: Astrologer[] = [
  {
    slug: "abhimanyu-singh-rana",
    name: "Abhimanyu Singh Rana",
    title: "Founder, Peak Life",
    photo: "/astrologers/abhimanyu-singh-rana.jpg",
    introduction:
      "Abhimanyu Singh Rana leads Peak Life. His analysis starts with the verdict, stated plainly, and every claim is tied to a specific chart factor. He gives dated windows you can test, and says the unflattering part when the chart shows it. An IIT Delhi graduate, he trained in the Sri Achyutananda Das tradition. His clients across the world, including the USA and Europe, include politicians and celebrities. He applies the same method to policy, public figures and product and launch outcomes, and reads a chart the way he reads a cap table: for where the money, power and Karma sit, and when they move.",
    experience:
      "Before Jyotish, Abhimanyu spent years in business consulting. He ran India's highest liquor-selling bar chain, built a VC-backed startup, and worked in a team reporting to the Prime Minister's office. He has run election campaigns and a minister's office. That shapes his analysis: he reads a chart as he would a business, looking at who decides, who pays and what the timing allows. Karma shows up in boardrooms and campaign offices exactly as it does in families. He watched it play out first, then learnt to read it in the chart.",
    interests:
      "Politics, policy, public figures, business, career and relationships. Vedic Praśna and KP astrology, product and launch outcomes, startup funding, and the Karma behind repeating patterns.",
    gurus: ["Pt. Sanjay Rath (Parashara Jyotish Course)", "Freedom Cole (Science of Light)"],
  },
  {
    slug: "gaurav-prakash",
    name: "Gaurav Prakash",
    title: "Vedic Astrologer | Vedic Jyotish, Praśna & KP Specialist | Noida",
    photo: "/astrologers/gaurav-prakash.jpg",
    introduction:
      "Gaurav Prakash has studied Jyotish for 8 years. His training comes from the Śrī Achyutānanda Paramparā, the Orissa lineage of Jyotish carried forward by Pt. Sanjay Rath ji. His foundation is the classical texts, mainly Bṛhat Parāśara Horā Śāstra and the Jaimini Upadeśa Sūtras. He also uses Krishnamurti Paddhati (KP) when a question needs precise, event-level timing.",
    experience:
      "Gaurav is an engineer by training, with a B.Tech from IIT Delhi, and serves as an Executive Committee Member of the IIT Delhi Alumni Association. He reads charts as rigorously as he would solve an engineering problem: he cross-checks one method against another, matches daśās with transits, and gives clear, practical guidance that respects the depth of the tradition.",
    interests:
      "Parāśara and Jaimini chart analysis, Praśna (even without birth time), KP timing, Panchāṅga and Muhūrta. Consultations: career, finance, health, marriage and relationships, remedial measures.",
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
