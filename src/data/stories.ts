export type Story = {
  category: string;
  date: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  readTime: string;
  slug: string;
  title: string;
};

const stories: Story[] = [
  {
    slug: "nintendo-duo",
    category: "Games",
    title: "Nintendo Duo Revives the DS and Brings Back Final Fantasy VI",
    excerpt:
      "Nintendo's new dual-screen handheld costs $159.99, promises a second life for the DS library, and has attracted some surprisingly ambitious software projects. Including one very unexpected Final Fantasy announcement.",
    date: "December 17, 2026",
    readTime: "8 min read",
    image:
      "https://media.wired.com/photos/59eab1c1ce22fd0cca3c532a/master/w_2240,c_limit/pr_nintendo_dsi_f.jpg",
    imageAlt: "Nintendo DSi handheld",
  },
  {
    slug: "remembering-the-snes-pro",
    category: "Games",
    title: "The Super Nintendo Pro Was Nintendo's Weirdest, Smartest Console",
    excerpt:
      "Twenty years ago, Nintendo released a more powerful Super Nintendo that played all your old games. It had widescreen graphics, better effects, and absolutely no business being as important as it became.",
    date: "November 21, 2013",
    readTime: "7 min read",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Nintendo-Super-NES-Console-FL.jpg/1280px-Nintendo-Super-NES-Console-FL.jpg",
    imageAlt: "A Super Nintendo console photographed on a white background",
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
];

export default stories;
