export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  originalPrice?: number;
  coverImage: string;
  category: string;
  description: string;
  rating: number;
  reviews: number;
  isNew?: boolean;
  isBestSeller?: boolean;
}

export const categories = [
  "Fiction",
  "Non-Fiction",
  "Science Fiction",
  "Fantasy",
  "Mystery",
  "Biography",
  "Self-Help",
  "Business",
  "History",
  "Children",
];

export const books: Book[] = [
  {
    id: "1",
    title: "The Silent Patient",
    author: "Alex Michaelides",
    price: 450,
    originalPrice: 600,
    coverImage: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop",
    category: "Mystery",
    description: "The Silent Patient is a shocking psychological thriller of a woman's act of violence against her husband—and of the therapist obsessed with uncovering her motive.",
    rating: 4.5,
    reviews: 1250,
    isBestSeller: true,
  },
  {
    id: "2",
    title: "Atomic Habits",
    author: "James Clear",
    price: 350,
    coverImage: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=800&auto=format&fit=crop",
    category: "Self-Help",
    description: "No matter your goals, Atomic Habits offers a proven framework for improving--every day. James Clear, one of the world's leading experts on habit formation, reveals practical strategies that will teach you exactly how to form good habits, break bad ones, and master the tiny behaviors that lead to remarkable results.",
    rating: 4.8,
    reviews: 3420,
    isBestSeller: true,
  },
  {
    id: "3",
    title: "Dune",
    author: "Frank Herbert",
    price: 550,
    originalPrice: 700,
    coverImage: "https://images.unsplash.com/photo-1614544048536-0d28caf77f41?q=80&w=800&auto=format&fit=crop",
    category: "Science Fiction",
    description: "Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble family tasked with ruling an inhospitable world where the only thing of value is the 'spice' melange.",
    rating: 4.7,
    reviews: 890,
  },
  {
    id: "4",
    title: "The Midnight Library",
    author: "Matt Haig",
    price: 400,
    coverImage: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=800&auto=format&fit=crop",
    category: "Fiction",
    description: "Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived.",
    rating: 4.3,
    reviews: 2100,
    isNew: true,
  },
  {
    id: "5",
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    price: 600,
    originalPrice: 800,
    coverImage: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?q=80&w=800&auto=format&fit=crop",
    category: "Non-Fiction",
    description: "The phenomenal New York Times Bestseller by Nobel Prize-winner Daniel Kahneman, Thinking, Fast and Slow offers a whole new look at the way our minds work.",
    rating: 4.6,
    reviews: 1560,
  },
  {
    id: "6",
    title: "Project Hail Mary",
    author: "Andy Weir",
    price: 480,
    coverImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
    category: "Science Fiction",
    description: "Ryland Grace is the sole survivor on a desperate, last-chance mission—and if he fails, humanity and the earth itself will perish.",
    rating: 4.9,
    reviews: 4200,
    isNew: true,
    isBestSeller: true,
  },
  {
    id: "7",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    price: 300,
    coverImage: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=800&auto=format&fit=crop",
    category: "Business",
    description: "Doing well with money isn't necessarily about what you know. It's about how you behave. And behavior is hard to teach, even to really smart people.",
    rating: 4.7,
    reviews: 2800,
  },
  {
    id: "8",
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    price: 500,
    originalPrice: 650,
    coverImage: "https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=800&auto=format&fit=crop",
    category: "History",
    description: "In Sapiens, Dr Yuval Noah Harari spans the whole of human history, from the very first earthlings to walk the planet to the radical – and sometimes devastating – breakthroughs of the Cognitive, Agricultural and Scientific Revolutions.",
    rating: 4.6,
    reviews: 5100,
    isBestSeller: true,
  }
];
