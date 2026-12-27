export type Video = { id: string; title: string; description?: string; url: string };

export const videos: Video[] = [
  {
    id: "NqDbhwUAUVw",
    title: "I'm Solving All 150 NeetCode Problems | #1: Two Sum",
    description: "Kicking off a series working through all 150 NeetCode problems.",
    url: "https://youtu.be/NqDbhwUAUVw",
  },
  {
    id: "g9E4klNhXWY",
    title: "I'm Solving All 150 NeetCode Problems | #2: Number of Connected Components in an Undirected Graph",
    description: "Problem 2 in the series.",
    url: "https://www.youtube.com/watch?v=g9E4klNhXWY",
  },
  {
    id: "ssAjBQmHbPQ",
    title: "I'm Solving All 150 NeetCode Problems | #3 & 4: House Robber I & II",
    description: "Problems 3 and 4 in the series.",
    url: "https://www.youtube.com/watch?v=ssAjBQmHbPQ",
  },
];

export const throwbacks: Video[] = [
  { id: "lQR-EAbDLmo", title: "Area of a circle with integration", url: "https://www.youtube.com/watch?v=lQR-EAbDLmo&t=81s" },
  { id: "4A8VBt65VRs", title: "Derivative of a function inside a function", url: "https://www.youtube.com/watch?v=4A8VBt65VRs&t=138s" },
  { id: "9cqLdMxG3d0", title: "Simplify any polynomial", url: "https://www.youtube.com/watch?v=9cqLdMxG3d0&t=191s" },
];
