export const NAV_LINKS = [
  { label: 'Overview', href: '/' },
  { label: 'Scale', href: '/#stats' },
  { label: 'Luxury', href: '/#retail' },
  { label: 'Platform', href: '/#entertainment' },
  { label: 'Events Module', href: '/events' },
  { label: 'Gallery', href: '/#gallery' },
];

export const STATS = [
  { id: 1, value: 105, suffix: 'M+', label: 'Annual Visitors' },
  { id: 2, value: 1200, suffix: '+', label: 'Retail Stores' },
  { id: 3, value: 5.9, suffix: 'M', label: 'Sq Ft Total Area' },
  { id: 4, value: 200, suffix: '+', label: 'F&B Outlets' },
];

export const MEDIA = {
  hero: {
    video: "/istockphoto-1932730269-640_adpp_is.mp4",
    poster: "https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&w=2560&q=80"
  },
  retail: {
    video: "/istockphoto-954296340-640_adpp_is.mp4",
    poster: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1920&q=80"
  },
  entertainmentFish: {
    video: "/istockphoto-1093625404-640_adpp_is.mp4",
    poster: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1920&q=80"
  },
  entertainmentEvent: {
    video: "/istockphoto-1454386940-640_adpp_is.mp4",
    poster: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1920&q=80"
  },
  entertainmentCrowd: {
    video: "",
    poster: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1920&q=80"
  },
};

export const EVENT_DATA = {
  venues: [
    {
      id: "dubai-opera",
      name: "Dubai Opera",
      capacity: "2,000",
      type: "Performing Arts",
      description: "A world-class destination for performing arts in Downtown Dubai, featuring a unique multi-format theatre.",
      image: "https://images.unsplash.com/photo-1518398188151-57e3f8fc8e1c?auto=format&fit=crop&w=1920&q=80"
    },
    {
      id: "coca-cola-arena",
      name: "Coca-Cola Arena",
      capacity: "17,000",
      type: "Multipurpose Arena",
      description: "The region's largest multipurpose indoor arena, fully air-conditioned and capable of hosting major international touring artists.",
      image: "https://images.unsplash.com/photo-1470229722913-7c090be5f5be?auto=format&fit=crop&w=1920&q=80"
    },
    {
      id: "burj-park",
      name: "Burj Park",
      capacity: "10,000+",
      type: "Open Air Venue",
      description: "An island park nestled between the Dubai Mall and Burj Khalifa, offering spectacular views of the Dubai Fountain.",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1920&q=80"
    }
  ]
};
