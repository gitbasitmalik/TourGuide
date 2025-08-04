export interface Tour {
  id: number;
  title: string;
  price: number;
  rating: number;
  totalReviews: number;
  location: string;
  image: string;
  description: string;
  highlights: string[];
  itinerary: {
    title: string;
    description: string;
  }[];
  guide: {
    name: string;
    avatar: string;
    rating: number;
    totalReviews: number;
    languages: string[];
    bio: string;
    quote: string;
  };
  reviews: {
    id: number;
    name: string;
    avatar: string;
    rating: number;
    date: string;
    comment: string;
  }[];
  included: string[];
  notIncluded: string[];
  meetingPoint: string;
  cancellationPolicy: string;
  duration: string;
  maxGuests: number;
  tags: string[];
}

export const tours: Tour[] = [
  {
    id: 1,
    title: "Historic London Walking Tour",
    price: 75,
    rating: 4.9,
    totalReviews: 127,
    location: "London, England",
    image: "https://images.unsplash.com/photo-1512734099960-65a682cbfe2b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8SGlzdG9yaWMlMjBMb25kb258ZW58MHwwfDB8fHwy ",
    description:
      "Immerse yourself in London's rich history and vibrant pub culture on this unique walking tour. Led by a passionate local guide, you'll discover hidden alleys, iconic landmarks, and historic pubs that have shaped the city's narrative for centuries. From Shakespearean haunts to Dickensian dens, this tour offers a blend of fascinating stories, architectural marvels, and the chance to enjoy a traditional British pint (optional, not included) in authentic surroundings. Perfect for history buffs and those looking for an immersive cultural experience beyond the usual tourist trails.",
    highlights: [
      "Visit 4-5 historic pubs with unique stories",
      "Explore hidden courtyards and ancient pathways",
      "Learn fascinating anecdotes from an expert local guide",
      "Opportunity to taste local ales and traditional snacks",
    ],
    itinerary: [
      {
        title: "Morning: Uncovering Ancient London",
        description:
          "Start at the historic Tower of London area, exploring the ancient streets and learning about the city's Roman origins. Visit the first pub of the day, a 16th-century establishment with fascinating stories.",
      },
      {
        title: "Midday: Literary & Legal Legends",
        description:
          "Walk through the legal district, discovering pubs frequented by famous writers and lawyers. Learn about the literary connections and legal history that shaped this area.",
      },
      {
        title: "Afternoon: Riverside Tales & Pub Tradition",
        description:
          "Follow the Thames to discover riverside pubs with maritime history. Learn about London's trading past and enjoy the atmosphere of traditional British pub culture.",
      },
      {
        title: "Evening: Optional Extended Experience",
        description:
          "For those who want to continue, we can extend the tour to include dinner at a historic pub, with additional stories and insights about London's evening entertainment history.",
      },
    ],
    guide: {
      name: "Eleanor Thompson",
      avatar: "/placeholder-user.jpg",
      rating: 4.9,
      totalReviews: 127,
      languages: ["English", "French"],
      bio: "Eleanor is a lifelong Londoner with a passion for history and storytelling. A qualified Blue Badge Tourist Guide, she specializes in revealing the city's hidden narratives and sharing her favorite local spots. With over 15 years of experience, Eleanor creates engaging and memorable experiences for every guest.",
      quote:
        "I love sharing the stories that make London come alive - the hidden corners, the forgotten tales, and the living history that surrounds us every day.",
    },
    reviews: [
      {
        id: 1,
        name: "Sarah M.",
        avatar: "/placeholder-user.jpg",
        rating: 5,
        date: "October 26, 2023",
        comment:
          "Eleanor brought London to life! Her knowledge of history and her charming storytelling made this tour absolutely unforgettable. The pubs were fantastic, each with its own character. Highly recommend!",
      },
      {
        id: 2,
        name: "Michael R.",
        avatar: "/placeholder-user.jpg",
        rating: 4,
        date: "September 18, 2023",
        comment:
          "A great way to see London beyond the usual tourist spots. Eleanor was very informative and engaging. Learned so much about the city's past. Some parts felt a bit rushed, but overall a solid experience.",
      },
      {
        id: 3,
        name: "Emma L.",
        avatar: "/placeholder-user.jpg",
        rating: 5,
        date: "August 05, 2023",
        comment:
          "Fantastic tour! As a solo traveler, I felt very welcomed and had a wonderful time. Eleanor was brilliant, and the stories were captivating. Perfect for anyone wanting a deeper dive into London.",
      },
    ],
    included: [
      "Professional local guide",
      "Historical insights and stories",
      "Pub recommendations and tips",
      "Route map and recommendations",
    ],
    notIncluded: [
      "Food and drinks",
      "Transportation to meeting point",
      "Entry fees to attractions",
      "Personal expenses",
    ],
    meetingPoint: "Tower Hill Underground Station, London EC3N 1JL",
    cancellationPolicy: "Free cancellation up to 24 hours before the tour starts",
    duration: "3 hours",
    maxGuests: 6,
    tags: ["History", "Walking", "Culture"],
  },
  {
    id: 2,
    title: "Edinburgh Castle & Royal Mile",
    price: 85,
    rating: 4.8,
    totalReviews: 89,
    location: "Edinburgh, Scotland",
    image: "https://images.unsplash.com/photo-1635151657931-672713c3fc17?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fEVkaW5idXJnaCUyMENhc3RsZSUyMCUyNiUyMFJveWFsJTIwTWlsZXxlbnwwfHwwfHx8Mg%3D%3D",
    description:
      "Discover the dramatic history of Scotland's capital on this comprehensive tour of Edinburgh Castle and the historic Royal Mile. Your expert guide will bring to life the stories of kings, queens, battles, and legends that shaped this magnificent city. From the imposing castle perched on volcanic rock to the atmospheric closes and wynds of the Old Town, you'll experience the very essence of Scottish heritage.",
    highlights: [
      "Skip-the-line access to Edinburgh Castle",
      "Explore the atmospheric Royal Mile",
      "Learn about Scottish royal history",
      "Discover hidden closes and wynds",
    ],
    itinerary: [
      {
        title: "Morning: Edinburgh Castle",
        description:
          "Begin at the iconic Edinburgh Castle, exploring the Crown Jewels, Stone of Destiny, and the Great Hall. Learn about the castle's strategic importance and its role in Scottish history.",
      },
      {
        title: "Midday: Royal Mile Discovery",
        description:
          "Walk down the historic Royal Mile, discovering the stories behind St. Giles' Cathedral, the Heart of Midlothian, and the many closes that branch off this ancient thoroughfare.",
      },
      {
        title: "Afternoon: Old Town Secrets",
        description:
          "Explore the atmospheric closes and wynds of the Old Town, learning about the city's medieval past and the characters who once walked these streets.",
      },
    ],
    guide: {
      name: "James MacLeod",
      avatar: "/placeholder-user.jpg",
      rating: 4.8,
      totalReviews: 89,
      languages: ["English", "Gaelic"],
      bio: "James is a proud Scot with deep roots in Edinburgh's history. A qualified Blue Badge Guide, he specializes in Scottish heritage and brings the city's dramatic past to life with passion and authenticity.",
      quote:
        "Edinburgh's history is written in every stone and every street. I love sharing the stories that make this city so special.",
    },
    reviews: [
      {
        id: 1,
        name: "David Chen",
        avatar: "/placeholder-user.jpg",
        rating: 5,
        date: "November 15, 2023",
        comment:
          "James was an incredible guide! His knowledge of Scottish history was impressive, and he made the castle come alive with stories. Highly recommend!",
      },
      {
        id: 2,
        name: "Maria Schmidt",
        avatar: "/placeholder-user.jpg",
        rating: 4,
        date: "October 22, 2023",
        comment:
          "Great tour of Edinburgh's highlights. James was very informative and the castle visit was spectacular. Would definitely recommend.",
      },
    ],
    included: [
      "Professional Blue Badge guide",
      "Skip-the-line castle entry",
      "Historical insights and stories",
      "Small group experience",
    ],
    notIncluded: [
      "Food and drinks",
      "Transportation to meeting point",
      "Additional castle attractions",
      "Personal expenses",
    ],
    meetingPoint: "Edinburgh Castle Esplanade, Edinburgh EH1 2NG",
    cancellationPolicy: "Free cancellation up to 24 hours before the tour starts",
    duration: "4 hours",
    maxGuests: 8,
    tags: ["History", "Castles", "Architecture"],
  },
  {
    id: 3,
    title: "Lake District Hiking Adventure",
    price: 95,
    rating: 4.7,
    totalReviews: 156,
    location: "Lake District, England",
    image: "https://images.unsplash.com/photo-1649771482867-21eaffe6fcd0?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8TGFrZSUyMERpc3RyaWN0JTIwSGlraW5nJTIwQWR2ZW50dXJlJTIwdWt8ZW58MHx8MHx8fDI%3D",
    description:
      "Experience the breathtaking beauty of the Lake District on this guided hiking adventure. Your expert guide will lead you through some of the most stunning landscapes in England, sharing local knowledge about the area's geology, wildlife, and literary connections. From gentle lakeside walks to more challenging fell climbs, this tour offers the perfect introduction to England's most beautiful national park.",
    highlights: [
      "Stunning Lake District landscapes",
      "Expert local guide",
      "Flexible difficulty levels",
      "Literary and historical insights",
    ],
    itinerary: [
      {
        title: "Morning: Lakeside Introduction",
        description:
          "Start with a gentle lakeside walk, learning about the area's geology and the formation of the lakes. Your guide will point out local wildlife and share stories about the region's literary heritage.",
      },
      {
        title: "Midday: Fell Climbing",
        description:
          "Venture into the fells for more challenging terrain, with spectacular views across the lakes and mountains. Learn about the area's farming history and traditional sheep farming methods.",
      },
      {
        title: "Afternoon: Hidden Valleys",
        description:
          "Explore lesser-known valleys and discover the Lake District's hidden gems, away from the tourist crowds. Your guide will share local legends and stories passed down through generations.",
      },
    ],
    guide: {
      name: "Sarah Wilson",
      avatar: "/placeholder-user.jpg",
      rating: 4.7,
      totalReviews: 156,
      languages: ["English"],
      bio: "Sarah is a qualified mountain leader with over 10 years of experience guiding in the Lake District. She's passionate about sharing the area's natural beauty and helping visitors connect with the landscape.",
      quote:
        "The Lake District has been my home for over a decade. There's nothing I love more than sharing its beauty with visitors and helping them discover its hidden treasures.",
    },
    reviews: [
      {
        id: 1,
        name: "Emma Rodriguez",
        avatar: "/placeholder-user.jpg",
        rating: 5,
        date: "September 10, 2023",
        comment:
          "Sarah was an amazing guide! The Lake District is absolutely stunning and she knew all the best viewpoints. The hike was perfectly paced and very informative.",
      },
      {
        id: 2,
        name: "Thomas Brown",
        avatar: "/placeholder-user.jpg",
        rating: 4,
        date: "August 28, 2023",
        comment:
          "Great hiking experience in the Lake District. Sarah was knowledgeable about the area and the views were spectacular. Highly recommend for nature lovers.",
      },
    ],
    included: [
      "Professional mountain leader",
      "Safety equipment",
      "Local knowledge and insights",
      "Small group experience",
    ],
    notIncluded: [
      "Food and drinks",
      "Transportation to meeting point",
      "Personal hiking equipment",
      "Accommodation",
    ],
    meetingPoint: "Keswick Tourist Information Centre, Lake District",
    cancellationPolicy: "Free cancellation up to 24 hours before the tour starts",
    duration: "6 hours",
    maxGuests: 4,
    tags: ["Nature", "Hiking", "Outdoors"],
  },
  {
    id: 4,
    title: "Bath Roman Baths & City Tour",
    price: 65,
    rating: 4.6,
    totalReviews: 203,
    location: "Bath, England",
    image: "https://images.unsplash.com/photo-1691419676867-f419c868da9a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8QmF0aCUyMFJvbWFuJTIwQmF0aHMlMjB1a3xlbnwwfDB8MHx8fDI%3D",
    description:
      "Step back in time to Roman Britain on this fascinating tour of Bath's ancient baths and historic city center. Your expert guide will reveal the secrets of this UNESCO World Heritage site, from the Roman engineering marvels to the Georgian architecture that made Bath famous. Discover how the Romans harnessed the natural hot springs and how the city evolved into one of England's most elegant destinations.",
    highlights: [
      "Guided tour of Roman Baths",
      "Explore Georgian architecture",
      "Learn about Roman engineering",
      "Discover Bath's literary connections",
    ],
    itinerary: [
      {
        title: "Morning: Roman Baths",
        description:
          "Begin at the Roman Baths, exploring the ancient bathing complex and learning about Roman engineering and daily life. See the Great Bath, the Sacred Spring, and the Roman temple.",
      },
      {
        title: "Midday: Georgian Bath",
        description:
          "Walk through the elegant Georgian streets, discovering the Royal Crescent, the Circus, and the Pump Room. Learn about Bath's 18th-century social scene and literary connections.",
      },
      {
        title: "Afternoon: Hidden Bath",
        description:
          "Explore the lesser-known corners of Bath, discovering hidden courtyards, ancient churches, and the stories of the people who shaped this beautiful city.",
      },
    ],
    guide: {
      name: "Michael Roberts",
      avatar: "/placeholder-user.jpg",
      rating: 4.6,
      totalReviews: 203,
      languages: ["English", "Spanish"],
      bio: "Michael is a qualified Blue Badge Guide with a passion for Roman history and Georgian architecture. He brings Bath's rich heritage to life with engaging storytelling and deep historical knowledge.",
      quote:
        "Bath is a city where every building tells a story. I love sharing the fascinating history that makes this place so special.",
    },
    reviews: [
      {
        id: 1,
        name: "Anna Kowalski",
        avatar: "/placeholder-user.jpg",
        rating: 5,
        date: "October 5, 2023",
        comment:
          "Michael was an excellent guide! The Roman Baths were fascinating and his knowledge of Bath's history was impressive. Highly recommend!",
      },
      {
        id: 2,
        name: "John Smith",
        avatar: "/placeholder-user.jpg",
        rating: 4,
        date: "September 18, 2023",
        comment:
          "Great tour of Bath's highlights. The Roman Baths were incredible and the Georgian architecture was beautiful. Michael was very informative.",
      },
    ],
    included: [
      "Professional Blue Badge guide",
      "Roman Baths entry",
      "Historical insights",
      "Small group experience",
    ],
    notIncluded: [
      "Food and drinks",
      "Transportation to meeting point",
      "Additional attractions",
      "Personal expenses",
    ],
    meetingPoint: "Bath Abbey, Bath BA1 1LT",
    cancellationPolicy: "Free cancellation up to 24 hours before the tour starts",
    duration: "3.5 hours",
    maxGuests: 10,
    tags: ["History", "Roman", "Architecture"],
  },
  {
    id: 5,
    title: "Cornwall Coastal Photography",
    price: 120,
    rating: 4.9,
    totalReviews: 78,
    location: "Cornwall, England",
    image: "https://images.unsplash.com/photo-1597494956656-4a23c89e74b4?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q29ybndhbGwlMjBDb2FzdGFsJTIwdWt8ZW58MHwwfDB8fHwy",
    description:
      "Capture the dramatic beauty of Cornwall's coastline on this photography-focused tour. Your professional photographer guide will help you master landscape photography techniques while exploring some of the most photogenic locations in England. From rugged cliffs to hidden coves, you'll learn to capture the essence of Cornwall's wild beauty through your lens.",
    highlights: [
      "Professional photography guidance",
      "Stunning coastal locations",
      "Camera technique instruction",
      "Hidden photography spots",
    ],
    itinerary: [
      {
        title: "Morning: Golden Hour at the Coast",
        description:
          "Start early to capture the magical golden hour light at one of Cornwall's most dramatic coastal locations. Learn about composition, lighting, and camera settings for landscape photography.",
      },
      {
        title: "Midday: Hidden Coves",
        description:
          "Explore lesser-known coves and beaches, discovering unique angles and perspectives. Your guide will share local knowledge about the best photography spots.",
      },
      {
        title: "Afternoon: Cliff-top Views",
        description:
          "Venture to spectacular cliff-top viewpoints, learning advanced techniques for capturing the drama of Cornwall's coastline and the ever-changing light.",
      },
    ],
    guide: {
      name: "Emma Davies",
      avatar: "/placeholder-user.jpg",
      rating: 4.9,
      totalReviews: 78,
      languages: ["English"],
      bio: "Emma is a professional landscape photographer with over 15 years of experience capturing Cornwall's beauty. She's passionate about helping others develop their photography skills while exploring this stunning region.",
      quote:
        "Cornwall's coastline is a photographer's dream. I love helping visitors capture its magic and develop their photography skills in such a beautiful setting.",
    },
    reviews: [
      {
        id: 1,
        name: "Carlos Mendez",
        avatar: "/placeholder-user.jpg",
        rating: 5,
        date: "August 12, 2023",
        comment:
          "Emma was an incredible photography guide! I learned so much about landscape photography and captured some amazing shots of Cornwall's coastline. Highly recommend!",
      },
      {
        id: 2,
        name: "Lisa Thompson",
        avatar: "/placeholder-user.jpg",
        rating: 5,
        date: "July 25, 2023",
        comment:
          "Fantastic photography tour! Emma knew all the best spots and her technical advice was invaluable. The locations were absolutely stunning.",
      },
    ],
    included: [
      "Professional photographer guide",
      "Photography instruction",
      "Transportation between locations",
      "Small group experience",
    ],
    notIncluded: [
      "Camera equipment",
      "Food and drinks",
      "Transportation to meeting point",
      "Personal expenses",
    ],
    meetingPoint: "St Ives Tourist Information Centre, Cornwall",
    cancellationPolicy: "Free cancellation up to 24 hours before the tour starts",
    duration: "5 hours",
    maxGuests: 6,
    tags: ["Photography", "Coastal", "Nature"],
  },
  {
    id: 6,
    title: "York Medieval Mystery Walk",
    price: 55,
    rating: 4.5,
    totalReviews: 142,
    location: "York, England",
    image: "https://images.unsplash.com/photo-1664993981856-2076348ed8f9?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8WW9yayUyME1lZGlldmFsJTIwTXlzdGVyeXxlbnwwfDB8MHx8fDI%3D",
    description:
      "Uncover the secrets and mysteries of medieval York on this atmospheric walking tour. Your expert guide will lead you through the ancient streets, sharing tales of ghosts, legends, and historical mysteries that have fascinated visitors for centuries. From the shadowy Shambles to the mysterious York Minster, discover the darker side of this beautiful medieval city.",
    highlights: [
      "Atmospheric medieval streets",
      "Ghost stories and legends",
      "Historical mysteries",
      "Expert local guide",
    ],
    itinerary: [
      {
        title: "Evening: The Shambles",
        description:
          "Begin in the atmospheric Shambles, York's most famous medieval street. Learn about the street's gruesome history and the ghosts that are said to haunt its ancient buildings.",
      },
      {
        title: "Night: York Minster Secrets",
        description:
          "Explore the mysterious York Minster, discovering its hidden secrets and the legends that surround this magnificent cathedral. Learn about the building's supernatural connections.",
      },
      {
        title: "Late Night: City Walls",
        description:
          "Walk the ancient city walls by night, hearing stories of medieval battles, royal intrigue, and the ghosts that still walk these historic ramparts.",
      },
    ],
    guide: {
      name: "Thomas Brown",
      avatar: "/placeholder-user.jpg",
      rating: 4.5,
      totalReviews: 142,
      languages: ["English"],
      bio: "Thomas is a local historian and storyteller with a passion for York's medieval past. He specializes in bringing the city's mysterious history to life with engaging storytelling and deep historical knowledge.",
      quote:
        "York's medieval streets hold countless secrets. I love sharing the stories that make this city so mysterious and fascinating.",
    },
    reviews: [
      {
        id: 1,
        name: "Sophie Williams",
        avatar: "/placeholder-user.jpg",
        rating: 5,
        date: "October 30, 2023",
        comment:
          "Thomas was a fantastic guide! The ghost stories were spine-chilling and his knowledge of York's medieval history was impressive. Perfect for a spooky evening!",
      },
      {
        id: 2,
        name: "Mark Johnson",
        avatar: "/placeholder-user.jpg",
        rating: 4,
        date: "September 15, 2023",
        comment:
          "Great atmospheric tour of York's medieval past. Thomas was very engaging and the stories were fascinating. Highly recommend for history lovers.",
      },
    ],
    included: [
      "Expert local guide",
      "Historical insights",
      "Ghost stories and legends",
      "Small group experience",
    ],
    notIncluded: [
      "Food and drinks",
      "Transportation to meeting point",
      "Entry to attractions",
      "Personal expenses",
    ],
    meetingPoint: "York Minster, York YO1 7HH",
    cancellationPolicy: "Free cancellation up to 24 hours before the tour starts",
    duration: "2.5 hours",
    maxGuests: 8,
    tags: ["History", "Mystery", "Walking"],
  },
];

export const getTourById = (id: number): Tour | undefined => {
  return tours.find(tour => tour.id === id);
}; 