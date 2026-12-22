export const desktopApps = [
  {
    slug: "508code",
    name: "508 Code",
    icon: "/508logo.png",
    description:
      "Work with a coding agent, review its changes and run a terminal alongside your local project.",
    repo: "https://github.com/508-dev/t3code",
    tag: "508-code-v0.1.16-preview.1",
    version: "0.1.16 preview 1",
    detail:
      "Our fork of T3 Code keeps a separate profile in ~/.508-code. Product telemetry and automatic updates are off by default. Your chosen AI provider still receives your requests.",
    caution:
      "This Linux preview opened in an isolated test. Normal desktop launch and provider sign-in still need testing. Keep the sandbox enabled. There’s no public Mac build yet.",
    start:
      "Open a sample repository, choose an installed agent CLI and sign in if prompted. Ask it to explain the README.",
    downloads: [
      { platform: "Linux x86-64", file: "508-Code-0.1.16-x86_64.AppImage" },
    ],
  },
  {
    slug: "paseo",
    name: "508 Paseo",
    icon: "/open-source/paseo.svg",
    description:
      "Manage coding agents across machines. Jump between projects, hosts and schedules with one search.",
    repo: "https://github.com/508-dev/paseo",
    tag: "desktop-v0.21.5-db976235-7dab80f0",
    version: "0.21.5",
    detail:
      "Our community build of Paseo adds host filters and typo-tolerant project search. Scheduled tasks can reuse a workspace or an agent.",
    caution:
      "The Mac build is ad-hoc signed and unnotarized. macOS may block it. If a draft reports a workspace placement change, check whether it already launched before retrying.",
    start:
      "Choose a test host and project, then press Cmd+K on Mac or Ctrl+K on Linux. Search for the project and start an agent in its workspace.",
    downloads: [
      {
        platform: "macOS · Apple silicon",
        file: "Paseo-508-0.21.5-mac-arm64-unnotarized-clean.dmg",
      },
      {
        platform: "Linux x86-64",
        file: "Paseo-508-0.21.5-linux-x86_64.AppImage",
      },
    ],
  },
];
