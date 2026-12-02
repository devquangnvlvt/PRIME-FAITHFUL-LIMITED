import fpeIcon from '../assets/apps/fpe-oc-icon.jpg';
import fpeSc1 from '../assets/apps/fpe-oc-sc1.jpg';
import ponyIcon from '../assets/apps/pony-avatar-icon.jpg';
import ponySc1 from '../assets/apps/pony-avatar-sc1.jpg';
import animeIcon from '../assets/apps/anime-couple-icon.jpg';
import animeSc1 from '../assets/apps/anime-couple-sc1.jpg';
import catIcon from '../assets/apps/cat-emoji-icon.jpg';
import catSc1 from '../assets/apps/cat-emoji-sc1.jpg';
import emojiIcon from '../assets/apps/emoji-maker-icon.jpg';
import emojiSc1 from '../assets/apps/emoji-maker-sc1.jpg';

export type AppCategory = 'all' | 'avatar' | 'emoji';

export interface PrivacyNutritionItem {
  category: string;
  collected: boolean;
  linkedToUser: boolean;
  usedForTracking: boolean;
  purpose: string;
  dataPoints: string;
}

export interface IosAppItem {
  id: string;
  trackId: string;
  name: string;
  bundleId: string;
  category: Exclude<AppCategory, 'all'>;
  categoryLabel: string;
  tagline: string;
  description: string;
  version: string;
  minIos: string;
  devices: string;
  pricing: string;
  rating: string;
  reviewCount: string;
  icon: string;
  image: string;
  accentHex: string;
  appStoreUrl: string;
  frameworks: string[];
  features: string[];
  permissions: { name: string; usage: string; required: boolean }[];
  privacySummary: string;
  effectiveDate: string;
  nutritionLabels: PrivacyNutritionItem[];
  thirdPartySdks: { name: string; role: string; policyUrl: string }[];
  dataRetention: string;
  deletionSteps: string[];
}

export const HERO_SHOWCASE_IMAGE = animeSc1;
export const HERO_SECONDARY_IMAGE = catSc1;

export const STUDIO_METRICS = [
  {
    value: '05',
    label: 'Live iOS apps published on Apple App Store',
  },
  {
    value: '250+',
    label: 'Verified user ratings on US App Store',
  },
  {
    value: 'iOS 15.6+',
    label: 'Broad compatibility across iPhone & iPad',
  },
  {
    value: 'Free',
    label: 'Free to download with full creative editors',
  },
];

export const IOS_APPS: IosAppItem[] = [
  {
    id: 'fpe-oc-maker',
    trackId: '6819208087',
    name: 'FPE OC Maker: Avatar Creator',
    bundleId: 'com.fpe.ocmaker.avatar.creator',
    category: 'avatar',
    categoryLabel: 'Graphics & Design · OC Creator',
    tagline: 'Design original characters, customize outfits, and craft unique avatars',
    description:
      'Create your own unique characters with FPE OC Maker: Avatar Creator. Customize eyes, hairstyles, expressions, outfits, and accessories with a Color Picker, Flip Tool, and Randomizer, then export high-resolution avatars, PFPs, wallpapers, and stickers.',
    version: 'v1.0.3',
    minIos: 'iOS 15.6+',
    devices: 'iPhone · iPad',
    pricing: 'Free on App Store',
    rating: '4.9',
    reviewCount: '10 ratings',
    icon: fpeIcon,
    image: fpeSc1,
    accentHex: '#1D4ED8',
    appStoreUrl: 'https://apps.apple.com/us/app/fpe-oc-maker-avatar-creator/id6819208087',
    frameworks: ['UIKit / SwiftUI', 'CoreGraphics', 'PhotoKit', 'AppTrackingTransparency'],
    features: [
      'Mix and match eyes, hairstyles, facial expressions, skin tones, and outfits',
      'Built-in Color Picker, instant Randomizer, and Flip composition tools',
      'Export crisp characters as avatars, profile pictures (PFPs), stickers, or wallpapers',
      'Designed as an independent character creation studio for personal creative use',
    ],
    permissions: [
      {
        name: 'Photo Library (Add-Only Access)',
        usage: 'Requested strictly when you save finished OC avatars or stickers to your Camera Roll.',
        required: false,
      },
      {
        name: 'App Tracking Transparency (ATT)',
        usage: 'Honors your iOS Allow/Ask App Not to Track preference for ad personalization.',
        required: false,
      },
    ],
    privacySummary:
      'All custom OC designs are rendered and stored locally on your iOS device. Prime Faithful Limited does not upload your personal artwork to external servers.',
    effectiveDate: '2026-03-01',
    nutritionLabels: [
      {
        category: 'User-Created Artwork',
        collected: false,
        linkedToUser: false,
        usedForTracking: false,
        purpose: 'Rendered locally on-device and saved only to your local Photos library',
        dataPoints: 'Not collected by developer servers',
      },
      {
        category: 'Device Identifiers & Usage Data',
        collected: true,
        linkedToUser: false,
        usedForTracking: true,
        purpose: 'Ad delivery (subject to your ATT consent) and app stability analytics',
        dataPoints: 'IDFA (if ATT granted), iOS version, anonymized usage & crash logs',
      },
    ],
    thirdPartySdks: [
      {
        name: 'Apple StoreKit & PhotoKit',
        role: 'Saving artwork to Camera Roll and handling App Store entitlements',
        policyUrl: 'https://www.apple.com/legal/privacy/',
      },
      {
        name: 'Google AdMob & Firebase Crashlytics',
        role: 'ATT-compliant ad serving and anonymized crash reporting',
        policyUrl: 'https://policies.google.com/privacy',
      },
    ],
    dataRetention:
      'Local creations remain on your device under your control. You can revoke tracking permissions anytime in iOS Settings → Privacy & Security → Tracking.',
    deletionSteps: [
      'Delete saved creations inside your local collection or Apple Photos library.',
      'Open iPhone Settings → Privacy & Security → Tracking to disable tracking permissions anytime.',
      'Uninstall the app to remove all local app sandbox storage.',
    ],
  },
  {
    id: 'pony-avatar-oc-maker',
    trackId: '6809542368',
    name: 'Pony Avatar: OC Maker',
    bundleId: 'com.ponymaker.ponyavatar.pony',
    category: 'avatar',
    categoryLabel: 'Graphics & Design · Fantasy OC',
    tagline: 'Create cute pony OCs, magical unicorns, and flying pegasi avatars',
    description:
      'Bring your imagination to life with Pony Avatar: OC Maker. Customize colors, manes, tails, eyes, wings, horns, patterns, and outfits, or use the Random Pony Generator to discover endless fantasy combinations.',
    version: 'v1.0.2',
    minIos: 'iOS 15.6+',
    devices: 'iPhone · iPad',
    pricing: 'Free on App Store',
    rating: '4.2',
    reviewCount: '5 ratings',
    icon: ponyIcon,
    image: ponySc1,
    accentHex: '#7C3AED',
    appStoreUrl: 'https://apps.apple.com/us/app/pony-avatar-oc-maker/id6809542368',
    frameworks: ['UIKit / SwiftUI', 'CoreGraphics', 'PhotoKit', 'AppTrackingTransparency'],
    features: [
      'Mix and match manes, tails, eyes, wings, horns, patterns, and fantasy accessories',
      'Random Pony Generator for instant character and color palette inspiration',
      'Save favorite pony OCs to your personal gallery and export as PFPs or wallpapers',
      'Simple touch-friendly canvas built for creative OC designers',
    ],
    permissions: [
      {
        name: 'Photo Library (Add-Only)',
        usage: 'Used only to save exported pony avatars and wallpapers to your Photos.',
        required: false,
      },
      {
        name: 'App Tracking Transparency (ATT)',
        usage: 'Respects your iOS system choice on cross-app ad personalization.',
        required: false,
      },
    ],
    privacySummary:
      'No account registration, name, or email is required. All custom pony designs are stored locally on your device.',
    effectiveDate: '2026-03-01',
    nutritionLabels: [
      {
        category: 'Contact Info (Name, Email, Phone)',
        collected: false,
        linkedToUser: false,
        usedForTracking: false,
        purpose: 'No account sign-up required',
        dataPoints: 'Not collected',
      },
      {
        category: 'Identifiers & Diagnostics',
        collected: true,
        linkedToUser: false,
        usedForTracking: true,
        purpose: 'ATT-governed advertising and anonymous crash diagnostics',
        dataPoints: 'Advertising ID (only if ATT allowed) and crash logs',
      },
    ],
    thirdPartySdks: [
      {
        name: 'Apple PhotoKit & StoreKit',
        role: 'Exporting artwork to Photos and StoreKit purchases',
        policyUrl: 'https://www.apple.com/legal/privacy/',
      },
      {
        name: 'Google AdMob & Firebase',
        role: 'ATT-compliant ad serving and crash diagnostics',
        policyUrl: 'https://policies.google.com/privacy',
      },
    ],
    dataRetention:
      'All artwork stays strictly on-device. Anonymized technical crash logs automatically expire after 90 days.',
    deletionSteps: [
      'Remove saved pony characters inside the in-app gallery.',
      'Revoke tracking or reset advertising preferences in iOS Settings → Privacy & Security.',
    ],
  },
  {
    id: 'anime-avatar-couple-maker',
    trackId: '6796694852',
    name: 'Anime Avatar: Couple Maker',
    bundleId: 'com.animeavatar.couplemaker',
    category: 'avatar',
    categoryLabel: 'Graphics & Design · Anime Duo',
    tagline: 'Create adorable anime couples, matching avatars, and romantic PFPs',
    description:
      'Design two anime characters together on one canvas in Anime Avatar: Couple Maker. Customize hairstyles, expressions, couple poses, school uniforms, and modern outfits with custom recoloring to craft matching PFPs and wallpapers.',
    version: 'v1.0.9',
    minIos: 'iOS 15.6+',
    devices: 'iPhone · iPad',
    pricing: 'Free · Optional In-App Items',
    rating: '4.1',
    reviewCount: '27 ratings',
    icon: animeIcon,
    image: animeSc1,
    accentHex: '#DB2777',
    appStoreUrl: 'https://apps.apple.com/us/app/anime-avatar-couple-maker/id6796694852',
    frameworks: ['UIKit / SwiftUI', 'CoreGraphics', 'PhotoKit', 'StoreKit'],
    features: [
      'Customize two anime characters side-by-side with romantic couple poses',
      'Hundreds of outfits including school uniforms, streetwear, and seasonal costumes',
      'Full recoloring for outfits, hair, eyes, accessories, and background effects',
      'High-resolution export ideal for matching couple PFPs and mobile wallpapers',
    ],
    permissions: [
      {
        name: 'Photo Library (Add-Only)',
        usage: 'Allows exporting matching couple avatars directly to your Photos app.',
        required: false,
      },
      {
        name: 'App Tracking Transparency (ATT)',
        usage: 'Asks explicit permission before accessing any advertising identifier.',
        required: false,
      },
    ],
    privacySummary:
      'Your anime couple creations are rendered directly on-device. We never read or collect personal photos from your Photo Library.',
    effectiveDate: '2026-03-01',
    nutritionLabels: [
      {
        category: 'Photos & Artwork',
        collected: false,
        linkedToUser: false,
        usedForTracking: false,
        purpose: 'Write-only export when you save your finished avatar',
        dataPoints: 'Not collected by servers',
      },
      {
        category: 'Purchases & Diagnostics',
        collected: true,
        linkedToUser: false,
        usedForTracking: false,
        purpose: 'Verify App Store entitlements and monitor crash stability',
        dataPoints: 'Anonymous StoreKit receipt and crash stack traces',
      },
      {
        category: 'Advertising Identifiers (ATT Optional)',
        collected: true,
        linkedToUser: false,
        usedForTracking: true,
        purpose: 'Ad personalization only if permitted via iOS ATT prompt',
        dataPoints: 'IDFA (strictly opt-in via ATT)',
      },
    ],
    thirdPartySdks: [
      {
        name: 'Apple StoreKit & PhotoKit',
        role: 'App Store billing and local Photos export',
        policyUrl: 'https://www.apple.com/legal/privacy/',
      },
      {
        name: 'Google AdMob & Firebase Crashlytics',
        role: 'ATT-compliant ads and crash diagnostics',
        policyUrl: 'https://policies.google.com/privacy',
      },
    ],
    dataRetention:
      'Saved avatars stay exclusively on your device. In-app entitlements are managed securely by your Apple ID via StoreKit.',
    deletionSteps: [
      'Delete saved couple avatars inside the app gallery or iOS Photos.',
      'Disable Tracking for Anime Avatar in iPhone Settings at any time.',
    ],
  },
  {
    id: 'cat-emoji-maker',
    trackId: '6788326625',
    name: 'Cat Emoji Maker: Cute Emoji',
    bundleId: 'com.creator.cutecat.emojicat.stickers',
    category: 'emoji',
    categoryLabel: 'Graphics & Design · Cat Stickers',
    tagline: 'Design custom cat avatars, aesthetic emojis, and viral meme stickers',
    description:
      'Turn your love for cats into expressive profile pictures and chat stickers. Mix and match hundreds of eyes, ears, fur patterns, streetwear hoodies, and viral meme moods, then export crisp transparent or square PNGs for Discord, TikTok, Instagram, and WhatsApp.',
    version: 'v1.0.9',
    minIos: 'iOS 15.6+',
    devices: 'iPhone · iPad',
    pricing: 'Free on App Store',
    rating: '4.3',
    reviewCount: '187 ratings',
    icon: catIcon,
    image: catSc1,
    accentHex: '#0284C7',
    appStoreUrl: 'https://apps.apple.com/us/app/cat-emoji-maker-cute-emoji/id6788326625',
    frameworks: ['UIKit / SwiftUI', 'CoreImage', 'PhotoKit', 'AppTrackingTransparency'],
    features: [
      'Mix hundreds of eyes, mouths, cat ears, fur patterns, hoodies, and glasses',
      'Export crisp square PFPs and transparent-background stickers for Discord & WhatsApp',
      'Custom color palettes spanning soft pastels, vibrant neon, and classic fur tones',
      'Instant live canvas preview with one-tap Camera Roll export',
    ],
    permissions: [
      {
        name: 'Photo Library (Add-Only)',
        usage: 'Saves custom cat emojis and transparent stickers directly to your Camera Roll.',
        required: false,
      },
      {
        name: 'App Tracking Transparency (ATT)',
        usage: 'Requests consent before accessing advertising identifiers per Apple guidelines.',
        required: false,
      },
    ],
    privacySummary:
      'Cat Emoji Maker never reads your Discord, WhatsApp, or existing Photo Library items; it only writes exported sticker images when you tap Save.',
    effectiveDate: '2026-03-01',
    nutritionLabels: [
      {
        category: 'Created Cat Stickers',
        collected: false,
        linkedToUser: false,
        usedForTracking: false,
        purpose: 'Created and saved locally on your iOS device',
        dataPoints: 'Not collected by developer servers',
      },
      {
        category: 'Identifiers & Crash Diagnostics',
        collected: true,
        linkedToUser: false,
        usedForTracking: true,
        purpose: 'Ad-supported free access (ATT governed) and stability monitoring',
        dataPoints: 'IDFA (only if ATT granted), iOS version & crash telemetry',
      },
    ],
    thirdPartySdks: [
      {
        name: 'Apple PhotoKit & UIActivityViewController',
        role: 'Saving stickers to Photos and native iOS share sheet',
        policyUrl: 'https://www.apple.com/legal/privacy/',
      },
      {
        name: 'Google AdMob & Firebase Crashlytics',
        role: 'ATT-compliant ad serving and anonymized crash logs',
        policyUrl: 'https://policies.google.com/privacy',
      },
    ],
    dataRetention:
      'All custom cat stickers remain locally on your device. Anonymized crash diagnostics automatically purge after 90 days.',
    deletionSteps: [
      'Delete exported cat stickers from Apple Photos or the in-app saved tray.',
      'Manage or revoke Tracking and Photos permissions anytime in iOS Settings → Cat Emoji Maker.',
    ],
  },
  {
    id: 'emoji-maker-creator',
    trackId: '6809412418',
    name: 'Emoji Maker: Emoji Creator',
    bundleId: 'com.emojimaker.emojicreator.emoji.mix',
    category: 'emoji',
    categoryLabel: 'Graphics & Design · Emoji Studio',
    tagline: 'Layer-based emoji creator to mix, draw, and customize expressive icons',
    description:
      'Build custom emojis from scratch with Emoji Maker: Emoji Creator. Combine expressions and accessories, resize, flip, duplicate, draw directly on your canvas, add custom text, and organize multi-layer designs into personal emoji collections.',
    version: 'v1.0.7',
    minIos: 'iOS 17.6+',
    devices: 'iPhone · iPad',
    pricing: 'Free on App Store',
    rating: '4.8',
    reviewCount: '23 ratings',
    icon: emojiIcon,
    image: emojiSc1,
    accentHex: '#D97706',
    appStoreUrl: 'https://apps.apple.com/us/app/emoji-maker-emoji-creator/id6809412418',
    frameworks: ['SwiftUI', 'PencilKit / CoreGraphics', 'PhotoKit', 'AppTrackingTransparency'],
    features: [
      'Mix and combine faces, expressions, colors, and playful accessories',
      'Multi-layer editor to reorder elements forward/backward, resize, flip, and duplicate',
      'Direct freehand drawing and custom text overlays right on your emoji canvas',
      'Save and organize personal custom emoji collections locally on your device',
    ],
    permissions: [
      {
        name: 'Photo Library (Add-Only)',
        usage: 'Requested solely to save finished emoji images into your iOS Photos.',
        required: false,
      },
      {
        name: 'App Tracking Transparency (ATT)',
        usage: 'Prompts your consent choice prior to any advertising identifier usage.',
        required: false,
      },
    ],
    privacySummary:
      'Your custom emoji layers, drawings, and collections stay strictly inside your iOS sandbox. We never monitor your keyboard or chat messages.',
    effectiveDate: '2026-03-01',
    nutritionLabels: [
      {
        category: 'Custom Emoji Collections',
        collected: false,
        linkedToUser: false,
        usedForTracking: false,
        purpose: 'Stored locally on your iPhone/iPad',
        dataPoints: 'Not collected by developer servers',
      },
      {
        category: 'Identifiers & Usage Data',
        collected: true,
        linkedToUser: false,
        usedForTracking: true,
        purpose: 'ATT-compliant ad serving and anonymized diagnostics',
        dataPoints: 'IDFA (if ATT granted) & anonymized iOS diagnostics',
      },
    ],
    thirdPartySdks: [
      {
        name: 'Apple PhotoKit & CoreGraphics',
        role: 'On-device layer rendering and Photos export',
        policyUrl: 'https://www.apple.com/legal/privacy/',
      },
      {
        name: 'Google AdMob & Firebase Crashlytics',
        role: 'ATT-compliant ads and crash reporting',
        policyUrl: 'https://policies.google.com/privacy',
      },
    ],
    dataRetention:
      'Custom emojis stay on your device until you delete them from your collection or uninstall the app.',
    deletionSteps: [
      'Remove saved designs from your in-app Collections tab.',
      'Uninstall the app or disable Tracking in iPhone Settings → Privacy & Security.',
    ],
  },
];

export const STUDIO_PRINCIPLES = [
  {
    number: '01',
    title: 'Proprietary Products — Not an Agency',
    desc: 'Prime Faithful Limited researches, designs, engineers, and operates its own proprietary consumer creative apps—including OC makers, anime avatar studios, and emoji creators—directly on the Apple App Store.',
  },
  {
    number: '02',
    title: 'On-Device Creative Canvas',
    desc: 'Multi-layer emoji mixing, color pickers, flip composition, and high-resolution PNG/PFP exports run locally on iPhone and iPad with fast tactile feedback and zero forced cloud uploads.',
  },
  {
    number: '03',
    title: 'App Store Privacy & ATT Transparency',
    desc: 'Every title includes a dedicated Privacy Policy, clear App Privacy disclosures, full respect for Apple App Tracking Transparency (ATT) choices, and explicit data-deletion controls.',
  },
];

export const APP_FAQS = [
  {
    question: 'Does Prime Faithful Limited accept client outsourcing projects?',
    answer:
      'No. Prime Faithful Limited focuses 100% on developing, publishing, and supporting our own proprietary iOS applications on the Apple App Store, including FPE OC Maker, Pony Avatar, Anime Avatar: Couple Maker, Cat Emoji Maker, and Emoji Maker.',
  },
  {
    question: 'Can I save and use my created avatars and emojis for profile pictures or stickers?',
    answer:
      'Yes. All five apps support high-resolution local export to your Photos library for personal creative use as profile pictures (PFPs), wallpapers, and stickers across TikTok, Discord, Instagram, and WhatsApp.',
  },
  {
    question: 'Do your apps read personal photos from my iPhone Photo Library?',
    answer:
      'No. Our apps only request Add-Only Photo Library permission when you tap Save or Export to store the avatar or emoji you created into your Camera Roll.',
  },
  {
    question: 'How can I manage App Tracking Transparency (ATT) or delete app data?',
    answer:
      'You can toggle tracking permissions anytime in iPhone Settings → Privacy & Security → Tracking. Since creations are stored locally on your device, deleting items inside the app or uninstalling the app removes all local data.',
  },
];

export const STUDIO_CONTACT = {
  companyLegal: 'PRIME FAITHFUL LIMITED',
  motto: 'Innovating The Future on iOS',
  supportEmail: 'support@primefaithful.com',
  privacyEmail: 'privacy@primefaithful.com',
  phone: '+85259971776',
  address: 'UNIT A, 3/F., CHEONG SUN TOWER, 116-118 WING LOK STREET, SHEUNG WAN, HONG KONG',
  hours: 'Mon – Fri (09:00 – 18:00 HKT) · 24/7 App Store Support via Email',
};
