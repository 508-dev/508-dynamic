export const projectHighlights = [
  {
    name: "Soundboard",
    description:
      "Mix looping audio files on Android, even offline. Layer rain over café chatter and adjust the volume of each sound independently.",
    sourceLinks: [{ label: "Source", repo: "https://github.com/508-dev/soundboard" }],
    tags: ["Kotlin", "Android"],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=dev.co508.soundboard",
      },
      {
        label: "F-Droid",
        href: "https://f-droid.org/en/packages/dev.co508.soundboard/",
      },
    ],
    featured: true,
    screenshot: "/open-source/soundboard.png",
  },
  {
    name: "Paseo fork and plugins",
    description:
      "We maintain Paseo builds for Linux and macOS. Our plugins let you start a workspace from a GitHub issue, track pull request checks, and see which coding agents need your input.",
    sourceLinks: [
      { label: "Fork", repo: "https://github.com/508-dev/paseo" },
      { label: "Plugins", repo: "https://github.com/508-dev/paseo-plugins" },
    ],
    // getpaseo/paseo, packages/app/assets/images/favicon-dark.svg (see paseo-LICENSE.txt)
    icon: "/open-source/paseo.svg",
    tags: ["Linux", "macOS", "GitHub"],
    featured: true,
  },
];
