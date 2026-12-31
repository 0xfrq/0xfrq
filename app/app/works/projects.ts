export const projects = [
  {
    slug: "afk",
    name: "afk.",
    summary: "A desktop agent for Windows.",
    description: "Ask afk. to find a setting or explain a dialog. It reads the screen and shows its answer over the desktop as you work. I built on DeskDive’s Rust runtime, adding a Codex bridge, a choice of model providers, and local speech processing for English and Indonesian.",
    href: "https://github.com/0xfrq/afk.",
    alt: "The afk. pointer icon",
  },
  {
    slug: "portfolio",
    name: "0xfrq",
    summary: "My portfolio website.",
    description: "My portfolio brings my software projects, writing, and reading list together. On the home page, a line traces the two wings of a Lorenz attractor. Drag to turn it or tap twice near the same spot and watch how quickly the two paths drift apart. The browser calculates each path as it draws.",
    href: "https://github.com/0xfrq/0xfrq",
    alt: "The blue and pink wings of a Lorenz attractor on Fariq’s home page",
  },
  {
    slug: "vynl",
    name: "Vynl",
    summary: "An audio player for Android.",
    description: "Vynl is a mobile audio player based on Aeri. A Rust library handles the catalog, and Android’s Media3 handles playback. You can open files from your phone, queue tracks, and jump to a line by tapping the synchronized lyrics.",
    href: "https://github.com/0xfrq/vynl",
    alt: "Red cover artwork from Vynl beside a vinyl record",
  },
];

export type Project = typeof projects[number];
