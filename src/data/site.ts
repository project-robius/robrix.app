/**
 * Every fact on this site comes from the Robrix repository, its README, or the
 * release pinned in release.json. Keep it that way — no invented benchmarks,
 * no fake testimonials. See docs/release-updates.md when a new release ships.
 */

import release from './release.json';

export const RELEASE = {
  version: release.tag.replace(/^v/, ''),
  tag: release.tag,
  date: release.publishedAt.slice(0, 10),
  dateLabel: new Intl.DateTimeFormat('en-US', {
    month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(release.publishedAt)),
  base: `https://github.com/project-robius/robrix/releases/download/${release.tag}`,
} as const;

export const SITE = {
  name: 'Robrix',
  domain: 'robrix.app',
  url: 'https://robrix.app',
  tagline: 'A fast, powerful Matrix chat client written from scratch in Rust.',
  description:
    'Make room for your conversations. Robrix is a native Matrix client built in Rust, with dockable rooms and threads on macOS, Linux, Windows, Android and iOS.',
} as const;

export const LINKS = {
  github: 'https://github.com/project-robius/robrix',
  releases: 'https://github.com/project-robius/robrix/releases',
  // Deliberately floats: GitHub's "latest" page, so the release-notes links never go stale.
  // Everything else about the release (version, downloads, sizes, highlights) stays pinned to release.json.
  latestRelease: 'https://github.com/project-robius/robrix/releases/latest',
  issues: 'https://github.com/project-robius/robrix/issues',
  license: 'https://github.com/project-robius/robrix/blob/main/LICENSE-MIT',
  matrixRoom: 'https://matrix.to/#/#robius-robrix:matrix.org',
  matrixGeneral: 'https://matrix.to/#/#robius:matrix.org',
  robius: 'https://github.com/project-robius',
  makepad: 'https://github.com/makepad/makepad',
  matrixSdk: 'https://github.com/matrix-org/matrix-rust-sdk',
  matrixOrg: 'https://matrix.org',
  rust: 'https://www.rust-lang.org',
  testflight: 'https://testflight.apple.com/join/cQPRgdVY',
} as const;

export const REPO = {
  stars: 487,
  forks: 69,
  license: 'MIT',
} as const;

const download = (file: string) => {
  const asset = release.assets.find((asset) => asset.name === file);
  if (!asset) throw new Error(`Missing published asset for ${RELEASE.tag}: ${file}. See docs/release-updates.md.`);
  return { file, href: asset.url, size: `${(asset.size / 1_000_000).toFixed(1)} MB` };
};

/* Arch package versions omit the prerelease hyphen. */
const archVersion = RELEASE.version.replace('-', '');

/* Once Robrix is on Google Play, a release has a single APK for aarch64 and armv7, signed by Google Play. */
const googlePlayApk = `Robrix-${RELEASE.version}-android.apk`;
const hasGooglePlayApk = release.assets.some((asset) => asset.name === googlePlayApk);

export type DownloadFile = {
  label: string;
  detail: string;
  file?: string;
  href: string;
  size?: string;
  primary?: boolean;
};

export type Platform = {
  id: string;
  name: string;
  icon: string;
  /** matched against navigator.userAgent / platform to pre-select a tab */
  detect: string[];
  status: 'stable' | 'preview';
  note?: string;
  install?: string[];
  files: DownloadFile[];
};

export const PLATFORMS: Platform[] = [
  {
    id: 'macos',
    name: 'macOS',
    icon: 'tabler:brand-apple',
    detect: ['mac'],
    status: 'stable',
    install: ['Open the .dmg and drag Robrix to your Applications folder.'],
    files: [
      {
        label: 'Apple Silicon',
        detail: 'M1 and later',
        ...download(`Robrix_${RELEASE.version}_aarch64.dmg`),
        primary: true,
      },
      {
        label: 'Intel',
        detail: 'x86_64',
        ...download(`Robrix_${RELEASE.version}_x64.dmg`),
      },
    ],
  },
  {
    id: 'windows',
    name: 'Windows',
    icon: 'tabler:brand-windows',
    detect: ['win'],
    status: 'stable',
    note: 'Windows 10 and 11.',
    install: ['Download and run the installer.'],
    files: [
      {
        label: 'Installer',
        detail: 'x86_64',
        ...download(`robrix-${RELEASE.version}-windows-x86_64.exe`),
        primary: true,
      },
    ],
  },
  {
    id: 'linux',
    name: 'Linux',
    icon: 'tabler:device-desktop',
    detect: ['linux', 'x11'],
    status: 'stable',
    note: 'Pick the build that matches your distro and CPU architecture.',
    install: [
      'Debian/Ubuntu: open the .deb in your Software Center, or run sudo apt install ./<file>.deb',
      'Arch: sudo pacman -U <file>.pkg.tar.zst',
      'AppImage: chmod +x the file and run it.',
    ],
    files: [
      {
        label: 'Ubuntu 24.04+',
        detail: 'x86_64 · .deb',
        ...download(`robrix-${RELEASE.version}-ubuntu-24.04-x86_64.deb`),
        primary: true,
      },
      {
        label: 'Ubuntu 24.04+',
        detail: 'aarch64 · .deb',
        ...download(`robrix-${RELEASE.version}-ubuntu-24.04-arm-aarch64.deb`),
      },
      {
        label: 'Ubuntu 22.04',
        detail: 'x86_64 · .deb',
        ...download(`robrix-${RELEASE.version}-ubuntu-22.04-x86_64.deb`),
      },
      {
        label: 'Ubuntu 22.04',
        detail: 'aarch64 · .deb',
        ...download(`robrix-${RELEASE.version}-ubuntu-22.04-arm-aarch64.deb`),
      },
      {
        label: 'Arch Linux',
        detail: 'x86_64 · pkg.tar.zst',
        ...download(`robrix-${archVersion}-1-x86_64.pkg.tar.zst`),
      },
      {
        label: 'Arch Linux',
        detail: 'aarch64 · pkg.tar.zst',
        ...download(`robrix-${archVersion}-1-aarch64.pkg.tar.zst`),
      },
      {
        label: 'AppImage',
        detail: 'x86_64 · any distro',
        ...download(`robrix-${RELEASE.version}-x86_64.AppImage`),
      },
      {
        label: 'AppImage',
        detail: 'aarch64 · any distro',
        ...download(`robrix-${RELEASE.version}-aarch64.AppImage`),
      },
    ],
  },
  {
    id: 'ios',
    name: 'iOS & iPadOS',
    icon: 'tabler:device-mobile',
    detect: ['iphone', 'ipad', 'ipod'],
    status: 'stable',
    note: 'Distributed through TestFlight while Robrix is in beta.',
    files: [
      {
        label: 'TestFlight beta',
        detail: 'iPhone and iPad',
        href: LINKS.testflight,
        primary: true,
      },
    ],
  },
  {
    id: 'android',
    name: 'Android',
    icon: 'tabler:brand-android',
    detect: ['android'],
    status: 'stable',
    note: hasGooglePlayApk
      ? 'This APK has the same signature as Robrix on Google Play, so either one can update the other. Older APKs, with aarch64 or armv7 in their name, had a different one: uninstall those first. That deletes the encryption keys on your device, so make sure you have your recovery key or another session.'
      : 'Since 1.0.0-beta.1 the package ID is rs.robius.robrix, so this installs alongside an old 1.0.0-alpha.2 build rather than over it — uninstall that one once you are happy.',
    install: ['Sideload the APK — you will need to allow installing from unknown sources.'],
    files: hasGooglePlayApk
      ? [{ label: 'APK', detail: 'aarch64 and armv7', ...download(googlePlayApk), primary: true }]
      : [
          {
            label: 'APK',
            detail: 'aarch64',
            ...download(`Robrix-${RELEASE.version}-android-aarch64.apk`),
            primary: true,
          },
          {
            label: 'APK',
            detail: 'armv7 · 32-bit devices',
            ...download(`Robrix-${RELEASE.version}-android-armv7.apk`),
          },
        ],
  },
];

/**
 * How the download cards pack on wide screens. Linux carries eight builds and
 * everything else carries one or two, so it gets a column to itself and the
 * short cards pair up beside it. Ids refer to PLATFORMS above.
 */
export const DOWNLOAD_COLUMNS: string[][] = [
  ['macos', 'ios'],
  ['windows', 'android'],
  ['linux'],
];

/**
 * Build targets, straight from the README support table. `download` points at
 * the matching card on the download page; OpenHarmony has no build yet.
 */
export const TARGETS = [
  { name: 'macOS', host: 'macOS', icon: 'tabler:brand-apple', status: 'ready' as const, download: 'macos' },
  { name: 'Linux', host: 'Linux', icon: 'tabler:device-desktop', status: 'ready' as const, download: 'linux' },
  { name: 'Windows', host: 'Windows', icon: 'tabler:brand-windows', status: 'ready' as const, download: 'windows' },
  { name: 'Android', host: 'any OS', icon: 'tabler:brand-android', status: 'ready' as const, download: 'android' },
  { name: 'iOS & iPadOS', host: 'macOS', icon: 'tabler:device-mobile', status: 'ready' as const, download: 'ios' },
  { name: 'OpenHarmony', host: 'any OS', icon: 'tabler:devices', status: 'wip' as const, download: null },
];

/**
 * The same crate, aimed at three different targets. Commands are verbatim from
 * the repository README — if the build instructions change, change them here.
 */
export const BUILDS = [
  {
    target: 'Desktop',
    detail: 'macOS · Linux · Windows',
    command: 'cargo run --release',
  },
  {
    target: 'Android',
    detail: 'API 26 and up',
    command: 'cargo makepad android run -p robrix --release',
  },
  {
    target: 'iOS & iPadOS',
    detail: 'simulator or device',
    command: 'cargo makepad apple ios --org=rs.robius --app=robrix run-sim -p robrix --release',
  },
];

export type Feature = { title: string; body: string; icon: string };

export const SIGNATURE: Feature[] = [
  {
    title: 'Dockable tabs',
    body: 'Arrange rooms and threads side by side, or stack them in tabs. Your layout is saved between launches.',
    icon: 'tabler:layout-columns',
  },
  {
    title: 'A timeline that stays put',
    body: 'Keep your place in a conversation while older messages, images, and previews load around you — even when you rotate your phone or switch themes.',
    icon: 'tabler:arrow-autofit-height',
  },
  {
    title: 'Native sliding sync',
    body: 'Get connected and bring your rooms up to date with native sliding sync. Requires a homeserver that supports it.',
    icon: 'tabler:refresh',
  },
];

/**
 * "Highlights from this release" on the download page. Summarised from the
 * highlights on the pinned release's notes page, and
 * replaced wholesale each time release.json moves to a new tag. Keep the count a
 * multiple of 4: the download page lays them out four across (two on medium
 * screens), and a short last row would leave empty cells.
 */
export const HIGHLIGHTS: Feature[] = [
  {
    title: 'Push notifications',
    body: 'Robrix now tells you about new messages even when it is not running, especially useful on Android and iOS. Push servers cannot see your messages: Robrix fetches and decrypts them on your device.',
    icon: 'tabler:bell-ringing',
  },
  {
    title: 'Notification settings',
    body: 'Choose Off, Silent or Sound for DMs, mentions, keywords, invites and more.',
    icon: 'tabler:bell',
  },
  {
    title: 'A new Settings screen',
    body: 'Redesigned with a sidebar and full search.',
    icon: 'tabler:settings',
  },
  {
    title: 'A full offline mode',
    body: 'Send, react, vote, pin, edit, favorite and mark rooms as read while offline, and undo them too. Everything goes out when you reconnect.',
    icon: 'tabler:cloud-off',
  },
  {
    title: 'Jump to what you missed',
    body: "New buttons take you to a room's first unread message or mention.",
    icon: 'tabler:arrow-bar-to-up',
  },
  {
    title: 'A rotating room info strip',
    body: 'At the bottom of the timeline, it shows who is typing, who is around, and other room facts.',
    icon: 'tabler:info-circle',
  },
  {
    title: 'Your messages on the right',
    body: 'A new timeline layout option shows your own messages on the right side. A speech bubble layout is coming soon.',
    icon: 'tabler:layout-align-right',
  },
  {
    title: 'Edit history',
    body: 'Click a message\'s "edited" label to see its full edit history.',
    icon: 'tabler:history',
  },
  {
    title: 'Deep links',
    body: 'matrix:, matrix.to and robrix: links open directly in Robrix. Room addresses and user IDs in messages are clickable, even as plain text.',
    icon: 'tabler:link',
  },
  {
    title: 'Better video and photo previews',
    body: 'Sending videos and photos now generates a better preview, and it is faster.',
    icon: 'tabler:video',
  },
  {
    title: 'Keywords highlighted',
    body: "Keywords that notified you are highlighted in the message. Click or tap a sender's name to mention them.",
    icon: 'tabler:highlight',
  },
  {
    title: 'Verify with a recovery key',
    body: 'A new button verifies your device with a recovery key.',
    icon: 'tabler:key',
  },
];

export const FEATURES: Feature[] = [
  {
    title: 'Light and dark themes',
    body: 'Choose light, dark or Auto in Settings → Appearance. Auto follows your system, the theme changes instantly without restarting Robrix, and your choice is remembered the next time you open the app.',
    icon: 'tabler:moon',
  },
  {
    title: 'Android adapts with you',
    body: 'Fold or unfold your phone, resize Robrix, or enter and leave split-screen without restarting the app or losing your place.',
    icon: 'tabler:device-mobile',
  },
  {
    title: 'Back, forward and history',
    body: 'Go back and forward through rooms, threads and spaces with the title-bar buttons or your mouse. Press and hold a navigation button to jump to a place in your history.',
    icon: 'tabler:history',
  },
  {
    title: 'Swipe to go back',
    body: "Swipe right to return to the previous screen on mobile, or use Android's back gesture. The screen follows your finger as you swipe.",
    icon: 'tabler:hand-move',
  },
  {
    title: 'Matrix links open in Robrix',
    body: 'matrix:, matrix.to and robrix: links open directly in Robrix, so you can follow a conversation without leaving the app. Room addresses and user IDs in messages are clickable, even as plain text.',
    icon: 'tabler:link',
  },
  {
    title: 'End-to-end encryption',
    body: 'Device verification in one click from Account Settings, encrypted media, and a send button that tells you whether the room is encrypted.',
    icon: 'tabler:shield-lock',
  },
  {
    title: 'Key backup and recovery',
    body: 'Back up your encryption keys with a recovery key and restore them on a new device. Robrix reminds you at launch if you have no backup yet, so your history is not lost. A button verifies a new device with your recovery key.',
    icon: 'tabler:key',
  },
  {
    title: 'Every message, tracked',
    body: 'Each message shows where it actually is: uploading, sent, queued because you are offline, or failed. Retry or cancel anything that did not make it, attachments included.',
    icon: 'tabler:checks',
  },
  {
    title: 'Voice dictation',
    body: 'Tap the mic in the message box and talk. Dictation uses the speech recognition built into macOS, iOS, Android and Windows, and you can keep typing while it listens.',
    icon: 'tabler:microphone',
  },
  {
    title: 'Members, pins and threads',
    body: "A room's action bar opens panes for its members, pinned messages and threads. Resize them, move them to any side, or pop one out into its own tab.",
    icon: 'tabler:layout-sidebar-right',
  },
  {
    title: 'Threads and replies',
    body: 'Threaded replies, replies into a new thread, and reply previews that expand, collapse and render full rich text.',
    icon: 'tabler:message-2-share',
  },
  {
    title: 'A tidier timeline',
    body: 'Runs of joins, leaves and profile changes fold into one short summary, even across days or months. Expand a group whenever you like, and the timeline stays where you left it.',
    icon: 'tabler:fold',
  },
  {
    title: 'Mentions that keep up',
    body: 'Autocomplete for users, rooms and @room stays fast even in huge rooms, with a proper pop-up that keeps up as you type.',
    icon: 'tabler:at',
  },
  {
    title: 'Slash commands',
    body: '/me, /notice, /spoiler, /shrug, /rainbow, /invite, /dm, /whois, /ignore, /nick, /leave, /kick, /ban and /unban, sharing the autocomplete pop-up that mentions use.',
    icon: 'tabler:terminal-2',
  },
  {
    title: 'Files and media',
    body: 'Upload, download and share attachments, including encrypted media, with captions. Downloads go straight into your Downloads folder and open from the timeline. Animated GIFs, WebP, APNG and stickers play in the timeline. A redesigned image viewer puts metadata and controls in floating overlays, with pinch-to-zoom.',
    icon: 'tabler:paperclip',
  },
  {
    title: 'Works offline',
    body: 'A persistent event cache means your history is there before the network is. While you are offline you can send, react, vote, pin, edit, favorite and mark rooms as read, and undo all of those too. Everything goes out when you reconnect.',
    icon: 'tabler:cloud-off',
  },
  {
    title: 'Read receipts you control',
    body: 'Send them publicly or privately, mark a room read on scroll or by hand, or hide receipts altogether. Click the avatars beside a message to see its full read receipts. Unread badges stay in sync across every category in the rooms list.',
    icon: 'tabler:eye-check',
  },
  {
    title: 'Sign in your way',
    body: "The login screen shows only what your homeserver supports: browser login over OAuth 2.0, legacy SSO, or a password. You can create a new account there too.",
    icon: 'tabler:login',
  },
  {
    title: 'Spaces, DMs and invites',
    body: "Dedicated views for spaces and direct messages, keyword filters over the rooms list, and knock to join. Invites show the room's topic and member count, and you can reject and block in one step.",
    icon: 'tabler:layout-grid',
  },
  {
    title: 'Keyboard and text input',
    body: 'Single and multi-line inputs that behave the way you expect, with full keyboard navigation, selection shortcuts and CJK IME support.',
    icon: 'tabler:keyboard',
  },
  {
    title: 'Cleaner message formatting',
    body: 'Paragraphs, lists and quotes use consistent spacing. Narrower timestamp columns leave more room for messages on small screens, and reactions can use the full timeline width.',
    icon: 'tabler:align-left',
  },
  {
    title: 'Scrolling that feels right',
    body: 'Kinetic movement, correct acceleration and bounce on touch and trackpad — tuned to match the native apps on each platform. Touch scrolling also works inside dialogs, including View Event Source.',
    icon: 'tabler:hand-move',
  },
  {
    title: 'Zoom the whole UI',
    body: 'Smoothly scale the entire interface up or down on every platform with the shortcuts you already use.',
    icon: 'tabler:zoom-in',
  },
  {
    title: 'Faster on Linux and Android',
    body: 'On Wayland, Robrix renders with Vulkan when a hardware driver is available and falls back to OpenGL ES when not. Screens open faster the first time, especially on Android.',
    icon: 'tabler:bolt',
  },
  {
    title: 'Notifications that follow your rules',
    body: 'Push notifications reach you even when Robrix is not running, especially useful on Android and iOS. Push servers cannot see your messages: Robrix fetches and decrypts them on your device. Choose Off, Silent or Sound for DMs, mentions, keywords and invites, and use the Reply and Mark as Read buttons on desktop notifications.',
    icon: 'tabler:bell-ringing',
  },
  {
    title: 'Polls',
    body: 'Create and edit polls, vote, change your vote, and end the polls you started. Poll edits update the room preview correctly.',
    icon: 'tabler:chart-bar',
  },
  {
    title: 'Quick message actions',
    body: 'Hover over a message on desktop, or swipe left on a touchscreen, for reply, edit and react. Double-tap does what you choose: quick react, or reply and edit.',
    icon: 'tabler:click',
  },
  {
    title: 'Devices and sessions',
    body: 'A user\'s profile pane lists every device and session they use, and which of them are verified.',
    icon: 'tabler:devices',
  },
  {
    title: 'Hide images and avatars',
    body: 'Settings to hide images and avatars in public rooms, in invites, or everywhere.',
    icon: 'tabler:photo-off',
  },
  {
    title: 'Feedback you can feel',
    body: 'Haptic feedback on long presses, swipes and other actions that do something, on both iOS and Android. Long presses that do nothing no longer vibrate on Android.',
    icon: 'tabler:device-mobile-vibration',
  },
  {
    title: 'A Settings screen with search',
    body: 'A redesigned Settings screen with a sidebar and full search, so you can find any option by name.',
    icon: 'tabler:settings',
  },
  {
    title: 'Jump to unread',
    body: "Buttons take you to a room's first unread message or mention, and Robrix marks messages as read once you lift your finger while scrolling.",
    icon: 'tabler:arrow-bar-to-up',
  },
  {
    title: 'Room info at a glance',
    body: 'A rotating strip at the bottom of the timeline shows who is typing, who is around, and other room facts.',
    icon: 'tabler:info-circle',
  },
  {
    title: 'Edit history',
    body: 'Click a message\'s "edited" label to see every earlier version. Messages edited several times always show the latest edit.',
    icon: 'tabler:history',
  },
  {
    title: 'Your messages on the right',
    body: 'An optional timeline layout puts your own messages on the right side. A speech bubble layout is coming soon.',
    icon: 'tabler:layout-align-right',
  },
  {
    title: 'Account and room safeguards',
    body: 'Confirm twice before leaving a room or space you moderate or admin, and delete your account from Settings if you need to.',
    icon: 'tabler:shield-check',
  },
];

export type RoadmapItem = { label: string; issue?: number };

/**
 * The unchecked rows of the README's feature status tracker, kept in its order:
 * that list says it is sorted by priority, so the order carries information and
 * must not be rearranged for looks. `issue` is the filed issue where one exists
 * — the rest are planned but untracked, and the absence is worth showing.
 * Animated images and GIFs are shipped; audio/video message support is still
 * unfinished. Keep that distinction when reviewing future releases.
 * The README dropped its tracker after beta.8, so this list now reflects the last
 * published tracker (with the room settings/info screen, marked done upstream
 * on 2026-12-18, removed). Re-confirm it when a new source appears.
 */
export const ROADMAP: RoadmapItem[] = [
  { label: 'Audio and video message events', issue: 120 },
  { label: 'Search messages within a room', issue: 122 },
  { label: 'Room browser and public room search' },
];

export const STACK = [
  {
    name: 'Rust',
    role: 'Language',
    body: 'The language behind Robrix, bringing memory safety and native performance to desktop and mobile.',
    href: LINKS.rust,
    icon: 'tabler:brand-rust',
  },
  {
    name: 'Makepad',
    role: 'UI toolkit',
    body: 'A GPU-rendered, shader-driven UI toolkit for Rust. Robrix is its flagship app, and the team contributes to it heavily.',
    href: LINKS.makepad,
    icon: 'tabler:app-window',
  },
  {
    name: 'matrix-rust-sdk',
    role: 'Protocol',
    body: 'The official Rust implementation of Matrix, including the encryption stack and the sliding sync client.',
    href: LINKS.matrixSdk,
    icon: 'tabler:network',
  },
  {
    name: 'Project Robius',
    role: 'App framework',
    body: 'The framework and platform integrations that help bring Rust applications like Robrix to desktop and mobile.',
    href: LINKS.robius,
    icon: 'tabler:box',
  },
];

/* The talk that has not happened yet. `ends` is the day after the last day of the
   event, in the venue's timezone: the announcement takes itself down from then
   on, so a finished conference is never advertised as upcoming. Once the
   recording is out, move the talk into TALKS and point this at the next one. */
export const NEXT_TALK = {
  event: 'RustChinaConf 2026',
  href: 'https://rustchinaconf.org/',
  city: 'Shenzhen, China',
  month: 'Oct',
  days: '15–17',
  year: '2026',
  starts: '2026-10-15',
  ends: '2026-10-18T00:00:00+08:00',
  body: 'There will be a talk on Robrix at RustChinaConf 2026, held alongside GOSIM Shenzhen. The day and time will be posted here once the conference publishes its schedule.',
} as const;

export type Talk = {
  title: string;
  event: string;
  date: string;
  youtube: string;
  bilibili?: string;
  slides?: { label: string; href: string }[];
  body: string;
};

export const TALKS: Talk[] = [
  {
    title: 'A complex, multi-platform app in Rust for secure chat using Matrix',
    event: 'Rust China Conf 2025',
    date: '2025',
    youtube: 'kB-JdmG5kE4',
    bilibili: 'https://www.bilibili.com/video/BV1XJnjzKEZQ',
    slides: [
      {
        label: 'PDF (13 MB)',
        href: 'https://github.com/project-robius/files/blob/6e34bb5a650a42e0e33e47dfb987424fbf58ab8a/GOSIM%20China%202025/Robrix%20Taslk%20GOSIM%20China%20Hangzhou%202025.pdf',
      },
    ],
    body: 'The most recent deep dive: how Robrix is architected, what it takes to run one Rust codebase across desktop and mobile, and where the hard parts were.',
  },
  {
    title: 'A pure Rust multi-platform app for chat and beyond',
    event: 'GOSIM China 2024',
    date: 'October 2024',
    youtube: 'DO5C7aITVyU',
    bilibili: 'https://www.bilibili.com/video/BV1BxUUYcEy5/',
    slides: [
      {
        label: 'PDF (6 MB)',
        href: 'https://github.com/project-robius/files/blob/main/GOSIM%20China%202024/Robrix%20Talk%20GOSIM%20China%20October%2017%2C%202024.pdf',
      },
    ],
    body: 'Robrix as more than a chat client — the case for Rust as a serious application language, and what Project Robius is building toward.',
  },
  {
    title: 'An interview about Robrix on Matrix Live',
    event: 'Matrix Live',
    date: '2024',
    youtube: 'O_bChwDHE3U',
    body: 'The Matrix.org team talks to the Robrix developers about building a native client, sliding sync, and life outside the web stack.',
  },
  {
    title: 'A Matrix chat client and more',
    event: 'GOSIM Europe 2024',
    date: 'May 2024',
    youtube: 'P8RGF942A5g',
    bilibili: 'https://www.bilibili.com/video/BV1oS411N7k6/',
    slides: [
      {
        label: 'PDF (16 MB)',
        href: 'https://github.com/project-robius/files/blob/3ac0a9d2e9f3c78ea51b4875abe02d288fa3685f/RustNL%202024%20and%20GOSIM%20Europe%202024/Robrix%20Talk%20GOSIM%20Europe%20May%206%2C%202024.pdf',
      },
    ],
    body: 'An introduction to Robrix and the Matrix ecosystem it plugs into, from the first public showing of the client.',
  },
  {
    title: 'Project Robius status update and demo',
    event: 'RustNL 2024',
    date: 'May 2024',
    youtube: 'Dg4hlfettn8',
    body: 'The first status update on Project Robius, with a live demo of the cross-platform story that Robrix proves out.',
  },
];

export const NAV = [
  { label: 'The layout', href: '/#dock' },
  { label: 'Features', href: '/#features' },
  { label: 'Platforms', href: '/#platforms' },
  { label: 'Download', href: '/download' },
  { label: 'Talks', href: '/presentations' },
];
