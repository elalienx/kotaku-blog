export type Story = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  imageAlt: string;
};

const stories: Story[] = [
  {
    slug: "the-next-big-thing",
    category: "Games",
    title: "The next big thing is probably hiding in your backlog",
    excerpt:
      "A tiny, strange, deeply personal game is making the case for playing what you already own.",
    date: "May 14, 2016",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=1500&q=85",
    imageAlt: "A colorful arcade cabinet glowing in a dark room",
  },
  {
    slug: "weekend-side-quests",
    category: "Culture",
    title: "Weekend side quests: three weird things worth your time",
    excerpt: "A zine, a speedrun, and one very good sandwich.",
    date: "May 13, 2016",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Retro game controller on a desk",
  },
  {
    slug: "after-the-credits",
    category: "Movies",
    title: "After the credits, stay for the conversation",
    excerpt: "The best part of movie night might be the group chat afterward.",
    date: "May 12, 2016",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Rows of red cinema seats in a theater",
  },
];

export default stories;

