export interface Artifact {
  id: string;
  title: string;
  period: string;
  year: string;
  description: string;
  historicalContext: string;
  significance: string;
  location: string;
  material: string;
  dimensions?: string;
  image: string;
}

export const indianArtifacts: Artifact[] = [
  {
    id: "dancing-girl",
    title: "Dancing Girl of Mohenjo-daro",
    period: "Indus Valley Civilization",
    year: "2500-1900 BCE",
    description: "A bronze figurine of a young woman in a confident pose, representing one of the earliest known pieces of metal sculpture from the Indian subcontinent.",
    historicalContext: "Discovered in 1926 at Mohenjo-daro, this artifact provides insight into the sophisticated bronze-casting techniques of the Harappan civilization.",
    significance: "Demonstrates the advanced metallurgical skills and artistic sensibilities of the Indus Valley people, challenging assumptions about ancient civilizations.",
    location: "National Museum, New Delhi",
    material: "Bronze (copper-tin alloy)",
    dimensions: "10.5 cm height",
    image: "/artifacts/dancing-girl.jpg"
  },
  {
    id: "ashoka-pillar",
    title: "Lion Capital of Ashoka",
    period: "Mauryan Empire", 
    year: "250 BCE",
    description: "The magnificent lion capital that crowned Emperor Ashoka's pillar at Sarnath, featuring four lions standing back to back.",
    historicalContext: "Created during Emperor Ashoka's reign as part of his Buddhist missionary activities, representing the Dharma and imperial power.",
    significance: "Now the national emblem of India, symbolizing courage, strength, and national unity. Represents the height of Mauryan art.",
    location: "Sarnath Museum, Uttar Pradesh",
    material: "Chunar Sandstone",
    dimensions: "2.15 m height",
    image: "/artifacts/ashoka-pillar.jpg"
  },
  {
    id: "ajanta-caves",
    title: "Ajanta Cave Paintings",
    period: "Gupta Period",
    year: "2nd century BCE - 6th century CE",
    description: "Exquisite Buddhist cave paintings depicting Jataka tales and the life of Buddha, showcasing masterful use of natural pigments.",
    historicalContext: "Created by Buddhist monks over several centuries, these paintings adorned monastery walls in the Western Ghats of Maharashtra.",
    significance: "UNESCO World Heritage Site representing the pinnacle of ancient Indian painting, influencing art across Asia.",
    location: "Ajanta, Aurangabad, Maharashtra",
    material: "Natural pigments on rock surface",
    dimensions: "29 caves spanning 550 meters",
    image: "/artifacts/ajanta-caves.jpg"
  },
  {
    id: "ellora-kailash",
    title: "Kailash Temple, Ellora",
    period: "Rashtrakuta Dynasty",
    year: "8th century CE",
    description: "The world's largest monolithic structure, carved from a single rock to resemble Mount Kailash, Lord Shiva's abode.",
    historicalContext: "Commissioned by Rashtrakuta king Krishna I, representing the pinnacle of rock-cut architecture in medieval India.",
    significance: "Engineering marvel demonstrating advanced planning and execution, influencing temple architecture across South India.",
    location: "Ellora, Aurangabad, Maharashtra",
    material: "Basalt rock",
    dimensions: "32m x 16m x 30m",
    image: "/artifacts/ellora-kailash.jpg"
  },
  {
    id: "nataraja-bronze",
    title: "Nataraja Bronze Sculpture",
    period: "Chola Dynasty",
    year: "11th century CE",
    description: "The cosmic dance of Lord Shiva as Nataraja, representing the eternal cycle of creation and destruction.",
    historicalContext: "Created during the golden age of Chola art, when bronze sculpture reached its zenith in South India.",
    significance: "Considered the epitome of Indian bronze casting, symbolizing the cosmic functions of the divine.",
    location: "Government Museum, Chennai",
    material: "Bronze (Panchaloha)",
    dimensions: "108 cm height",
    image: "/artifacts/nataraja-bronze.jpg"
  },
  {
    id: "konark-chariot",
    title: "Konark Sun Temple Chariot Wheel",
    period: "Eastern Ganga Dynasty",
    year: "13th century CE",
    description: "Intricately carved stone wheel from the Sun Temple, designed as a colossal chariot for the Sun God Surya.",
    historicalContext: "Built by King Narasimhadeva I, the temple represents the chariot of Surya with 24 wheels and seven horses.",
    significance: "UNESCO World Heritage Site showcasing Kalinga architecture and astronomical knowledge of medieval India.",
    location: "Konark, Odisha",
    material: "Khondalite stone",
    dimensions: "3 meters diameter",
    image: "/artifacts/konark-chariot.jpg"
  },
  {
    id: "humayun-tomb",
    title: "Humayun's Tomb",
    period: "Mughal Empire",
    year: "1570 CE",
    description: "The first garden tomb on the Indian subcontinent, featuring Persian-inspired architecture with Indian elements.",
    historicalContext: "Commissioned by Humayun's widow Bega Begum, marking the beginning of Mughal architectural style in India.",
    significance: "Prototype for later Mughal architecture including the Taj Mahal, introducing the char bagh garden concept.",
    location: "Delhi, India",
    material: "Red sandstone and white marble",
    dimensions: "47m height",
    image: "/artifacts/humayun-tomb.jpg"
  },
  {
    id: "mughal-miniature",
    title: "Akbarnama Miniature Paintings",
    period: "Mughal Empire",
    year: "16th century CE",
    description: "Exquisite miniature paintings illustrating the reign of Emperor Akbar, blending Persian and Indian artistic traditions.",
    historicalContext: "Created in the royal atelier under Akbar's patronage, documenting court life and imperial achievements.",
    significance: "Represents the synthesis of Persian, Indian, and European artistic influences in Mughal court painting.",
    location: "Victoria & Albert Museum, London",
    material: "Pigments on paper",
    dimensions: "Various sizes (typically 35cm x 25cm)",
    image: "/artifacts/mughal-miniature.jpg"
  },
  {
    id: "mysore-painting",
    title: "Mysore Traditional Painting",
    period: "Kingdom of Mysore",
    year: "17th-18th century CE",
    description: "Traditional painting style featuring Hindu deities with intricate detailing, gold leaf work, and vegetable colors.",
    historicalContext: "Developed under the patronage of the Wodeyar rulers of Mysore, continuing the traditions of Vijayanagara art.",
    significance: "Distinctive South Indian painting style known for its elegance, refined colors, and spiritual themes.",
    location: "Various collections in Karnataka",
    material: "Natural pigments and gold leaf on cloth",
    dimensions: "Typically 60cm x 45cm",
    image: "/artifacts/mysore-painting.jpg"
  },
  {
    id: "patachitra",
    title: "Odisha Patachitra Painting",
    period: "Traditional Folk Art",
    year: "12th century CE - Present",
    description: "Traditional cloth-based scroll painting depicting mythological narratives, particularly stories of Lord Jagannath.",
    historicalContext: "Folk art tradition of Odisha, closely associated with the Jagannath temple culture and rural storytelling.",
    significance: "Living tradition that preserves ancient Indian storytelling methods and continues to evolve with contemporary themes.",
    location: "Raghurajpur, Odisha",
    material: "Natural colors on cloth",
    dimensions: "Various sizes",
    image: "/artifacts/patachitra.jpg"
  },
  {
    id: "tanjore-painting",
    title: "Tanjore Glass Painting",
    period: "Maratha Rule in Tanjore",
    year: "18th century CE",
    description: "Reverse glass painting technique featuring Hindu deities with rich colors, gold foil, and precious stones.",
    historicalContext: "Developed under Maratha patronage in Tanjore, combining traditional themes with innovative glass painting techniques.",
    significance: "Unique art form representing the synthesis of South Indian religious themes with European glass painting methods.",
    location: "Thanjavur Palace Museum, Tamil Nadu",
    material: "Pigments and gold foil on glass",
    dimensions: "Typically 40cm x 30cm",
    image: "/artifacts/tanjore-painting.jpg"
  },
  {
    id: "company-painting",
    title: "Company School Painting",
    period: "British Colonial Period",
    year: "18th-19th century CE",
    description: "Hybrid art form created by Indian artists for British patrons, documenting Indian flora, fauna, and culture.",
    historicalContext: "Emerged during British East India Company rule, representing cultural exchange between Indian and European artistic traditions.",
    significance: "Important documentation of colonial India, showing adaptation of traditional Indian painting to European tastes and subjects.",
    location: "British Library, London",
    material: "Watercolors on paper",
    dimensions: "Various sizes",
    image: "/artifacts/company-painting.jpg"
  }
];

// Timeline periods for easy navigation
export const timelinePeriods = [
  { name: "Indus Valley", range: "2500-1500 BCE", color: "heritage-saffron" },
  { name: "Mauryan", range: "322-185 BCE", color: "heritage-royal" },
  { name: "Gupta", range: "320-550 CE", color: "heritage-gold" },
  { name: "Medieval", range: "600-1200 CE", color: "heritage-green" },
  { name: "Mughal", range: "1526-1857 CE", color: "heritage-royal" },
  { name: "Colonial", range: "1757-1947 CE", color: "heritage-saffron" },
  { name: "Modern", range: "1947-Present", color: "heritage-gold" }
];