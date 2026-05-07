// config/eventData.js
const events = [
  {
    id: 1,
    title: "Hackathon 2025",
    shortDesc: "48-hour coding challenge to build innovative solutions",
    fullDesc: "Join the biggest hackathon of the year! Work with talented developers, designers, and product managers to create impactful projects. Win prizes worth $10,000 and get mentorship from industry experts. Food, swag, and networking opportunities included.",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=500&fit=crop",
    date: "March 15-17, 2025",
    venue: "Tech Hub, San Francisco, CA",
    organizer: "DevSociety",
    seatsAvailable: 250,
    category: "Technology",
    price: "Free"
  },
  {
    id: 2,
    title: "AI Workshop",
    shortDesc: "Hands-on workshop on machine learning fundamentals",
    fullDesc: "Learn the fundamentals of Artificial Intelligence and Machine Learning in this intensive 2-day workshop. Topics include neural networks, natural language processing, computer vision, and deploying ML models. Perfect for beginners and intermediate learners.",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&h=500&fit=crop",
    date: "April 5, 2025",
    venue: "Innovation Center, Austin, TX",
    organizer: "AI Foundation",
    seatsAvailable: 100,
    category: "Education",
    price: "$49"
  },
  {
    id: 3,
    title: "Music Festival",
    shortDesc: "3 days of incredible live performances",
    fullDesc: "Experience the ultimate music festival featuring top artists from around the world. Multiple stages, food trucks, art installations, and camping available. Don't miss the most anticipated musical event of the year!",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&h=500&fit=crop",
    date: "June 20-22, 2025",
    venue: "Sunset Park, Miami, FL",
    organizer: "LiveHarmony Events",
    seatsAvailable: 5000,
    category: "Music",
    price: "$199"
  },
  {
    id: 4,
    title: "Startup Meetup",
    shortDesc: "Network with founders and investors",
    fullDesc: "Connect with startup founders, angel investors, and venture capitalists. Pitch your ideas, find co-founders, and learn from successful entrepreneurs. Includes lightning talks and networking sessions.",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&h=500&fit=crop",
    date: "February 28, 2025",
    venue: "WeWork, New York, NY",
    organizer: "StartupGrind",
    seatsAvailable: 150,
    category: "Networking",
    price: "$25"
  },
  {
    id: 5,
    title: "Coding Competition",
    shortDesc: "Test your skills against top coders",
    fullDesc: "Annual coding competition for developers of all levels. Solve challenging algorithmic problems, compete for prizes, and earn recognition. Online round followed by on-site finals.",
    image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800&h=500&fit=crop",
    date: "March 8, 2025",
    venue: "Virtual + Seattle Convention Center",
    organizer: "CodeArena",
    seatsAvailable: 500,
    category: "Competition",
    price: "$15"
  },
  {
    id: 6,
    title: "Tech Conference",
    shortDesc: "Latest trends in technology and innovation",
    fullDesc: "Join industry leaders discussing AI, blockchain, cloud computing, and future tech trends. Keynote speeches, panel discussions, workshops, and exhibition hall. Certificate of participation included.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=500&fit=crop",
    date: "May 10-12, 2025",
    venue: "Convention Center, Chicago, IL",
    organizer: "TechForward",
    seatsAvailable: 1000,
    category: "Conference",
    price: "$299"
  }
];

module.exports = events;