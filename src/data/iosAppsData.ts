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
  categoryVi: string;
  categoryEn: string;
  collected: boolean;
  linkedToUser: boolean;
  usedForTracking: boolean;
  purposeVi: string;
  purposeEn: string;
  dataPointsVi: string;
  dataPointsEn: string;
}

export interface IosAppItem {
  id: string;
  trackId: string;
  name: string;
  bundleId: string;
  category: Exclude<AppCategory, 'all'>;
  categoryLabelVi: string;
  categoryLabelEn: string;
  taglineVi: string;
  taglineEn: string;
  descriptionVi: string;
  descriptionEn: string;
  version: string;
  minIos: string;
  devices: string;
  pricingVi: string;
  pricingEn: string;
  rating: string;
  reviewCount: string;
  icon: string;
  image: string;
  accentHex: string;
  appStoreUrl: string;
  frameworks: string[];
  featuresVi: string[];
  featuresEn: string[];
  permissionsVi: { name: string; usage: string; required: boolean }[];
  permissionsEn: { name: string; usage: string; required: boolean }[];
  privacySummaryVi: string;
  privacySummaryEn: string;
  effectiveDate: string;
  nutritionLabels: PrivacyNutritionItem[];
  thirdPartySdks: { name: string; roleVi: string; roleEn: string; policyUrl: string }[];
  dataRetentionVi: string;
  dataRetentionEn: string;
  deletionStepsVi: string[];
  deletionStepsEn: string[];
}

export const HERO_SHOWCASE_IMAGE = animeSc1;
export const HERO_SECONDARY_IMAGE = catSc1;

export const STUDIO_METRICS = [
  {
    value: '05',
    labelVi: 'Ứng dụng iOS chính thức trên Apple App Store',
    labelEn: 'Live iOS apps published on Apple App Store',
  },
  {
    value: '250+',
    labelVi: 'Đánh giá người dùng thực tế tại US App Store',
    labelEn: 'Verified user ratings on US App Store',
  },
  {
    value: 'iOS 15.6+',
    labelVi: 'Tương thích rộng rãi trên iPhone & iPad',
    labelEn: 'Broad compatibility across iPhone & iPad',
  },
  {
    value: 'Free',
    labelVi: 'Tải xuống miễn phí với công cụ sáng tạo nhân vật',
    labelEn: 'Free to download with full creative editors',
  },
];

export const IOS_APPS: IosAppItem[] = [
  {
    id: 'fpe-oc-maker',
    trackId: '6819208087',
    name: 'FPE OC Maker: Avatar Creator',
    bundleId: 'com.fpe.ocmaker.avatar.creator',
    category: 'avatar',
    categoryLabelVi: 'Graphics & Design · OC Creator',
    categoryLabelEn: 'Graphics & Design · OC Creator',
    taglineVi: 'Thiết kế nhân vật gốc (OC), tùy biến trang phục & tạo avatar cá tính',
    taglineEn: 'Design original characters, customize outfits, and craft unique avatars',
    descriptionVi:
      'FPE OC Maker: Avatar Creator cho phép bạn tự tay xây dựng nhân vật gốc (OC) từ đầu với bộ công cụ chọn màu, đảo chiều (Flip), tạo ngẫu nhiên (Randomizer) và kết hợp hàng trăm kiểu tóc, biểu cảm, trang phục để xuất ảnh đại diện hoặc sticker.',
    descriptionEn:
      'Create your own unique characters with FPE OC Maker: Avatar Creator. Customize eyes, hairstyles, expressions, outfits, and accessories with a Color Picker, Flip Tool, and Randomizer, then export high-resolution avatars, PFPs, wallpapers, and stickers.',
    version: 'v1.0.3',
    minIos: 'iOS 15.6+',
    devices: 'iPhone · iPad',
    pricingVi: 'Miễn phí trên App Store',
    pricingEn: 'Free on App Store',
    rating: '1.7',
    reviewCount: '10 ratings',
    icon: fpeIcon,
    image: fpeSc1,
    accentHex: '#1D4ED8',
    appStoreUrl: 'https://apps.apple.com/us/app/fpe-oc-maker-avatar-creator/id6819208087',
    frameworks: ['UIKit / SwiftUI', 'CoreGraphics', 'PhotoKit', 'AppTrackingTransparency'],
    featuresVi: [
      'Tùy biến toàn diện mắt, kiểu tóc, biểu cảm, màu da và phụ kiện',
      'Công cụ Color Picker, Randomizer tạo ý tưởng nhanh & Flip Tool lật bố cục',
      'Xuất ảnh chất lượng cao làm avatar, ảnh đại diện (PFP), sticker hoặc hình nền',
      'Hoạt động mượt mà trên cả iPhone và iPad từ iOS 15.6 trở lên',
    ],
    featuresEn: [
      'Mix and match eyes, hairstyles, facial expressions, skin tones, and outfits',
      'Built-in Color Picker, instant Randomizer, and Flip composition tools',
      'Export crisp characters as avatars, profile pictures (PFPs), stickers, or wallpapers',
      'Designed as an independent character creation studio for personal creative use',
    ],
    permissionsVi: [
      {
        name: 'Thư viện ảnh (Photo Library Add Only)',
        usage: 'Chỉ dùng để lưu hình ảnh nhân vật OC bạn thiết kế vào Camera Roll trên iPhone/iPad.',
        required: false,
      },
      {
        name: 'Quyền theo dõi quảng cáo (App Tracking Transparency)',
        usage: 'Hiển thị hộp thoại xin phép theo chuẩn Apple ATT nếu thiết bị bật quảng cáo cá nhân hóa.',
        required: false,
      },
    ],
    permissionsEn: [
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
    privacySummaryVi:
      'Mọi nhân vật OC do bạn sáng tạo được dựng và lưu cục bộ ngay trên thiết bị iOS. Prime Faithful Limited không tải ảnh sáng tạo cá nhân của bạn lên máy chủ bên ngoài.',
    privacySummaryEn:
      'All custom OC designs are rendered and stored locally on your iOS device. Prime Faithful Limited does not upload your personal artwork to external servers.',
    effectiveDate: '2026-03-01',
    nutritionLabels: [
      {
        categoryVi: 'Tác phẩm & Ảnh nhân vật (User Artwork)',
        categoryEn: 'User-Created Artwork',
        collected: false,
        linkedToUser: false,
        usedForTracking: false,
        purposeVi: 'Xử lý hoàn toàn trên thiết bị và lưu vào Photos khi bạn nhấn Save',
        purposeEn: 'Rendered locally on-device and saved only to your local Photos library',
        dataPointsVi: 'Không thu thập về máy chủ nhà phát triển',
        dataPointsEn: 'Not collected by developer servers',
      },
      {
        categoryVi: 'Định danh thiết bị & Dữ liệu sử dụng (Identifiers / Usage)',
        categoryEn: 'Device Identifiers & Usage Data',
        collected: true,
        linkedToUser: false,
        usedForTracking: true,
        purposeVi: 'Phân phối quảng cáo miễn phí (chỉ khi bạn cho phép qua Apple ATT) & đo lỗi app',
        purposeEn: 'Ad delivery (subject to your ATT consent) and app stability analytics',
        dataPointsVi: 'IDFA (nếu được cấp phép), phiên bản iOS, sự kiện mở màn hình',
        dataPointsEn: 'IDFA (if ATT granted), iOS version, anonymized usage & crash logs',
      },
    ],
    thirdPartySdks: [
      {
        name: 'Apple StoreKit & PhotoKit',
        roleVi: 'Lưu ảnh về thư viện thiết bị & xử lý giao dịch App Store',
        roleEn: 'Saving artwork to Camera Roll and handling App Store entitlements',
        policyUrl: 'https://www.apple.com/legal/privacy/',
      },
      {
        name: 'Google AdMob & Firebase Crashlytics',
        roleVi: 'Hiển thị quảng cáo tuân thủ ATT & ghi nhận lỗi kỹ thuật ẩn danh',
        roleEn: 'ATT-compliant ad serving and anonymized crash reporting',
        policyUrl: 'https://policies.google.com/privacy',
      },
    ],
    dataRetentionVi:
      'Nhân vật lưu trên máy thuộc toàn quyền quản lý của bạn. Bạn có thể tắt cá nhân hóa quảng cáo bất kỳ lúc nào trong Cài đặt iOS → Quyền riêng tư & Bảo mật → Theo dõi.',
    dataRetentionEn:
      'Local creations remain on your device under your control. You can revoke tracking permissions anytime in iOS Settings → Privacy & Security → Tracking.',
    deletionStepsVi: [
      'Xóa từng nhân vật đã lưu trực tiếp trong bộ sưu tập của ứng dụng hoặc trong Apple Photos.',
      'Vào Cài đặt iPhone → Quyền riêng tư & Bảo mật → Theo dõi để tắt quyền theo dõi bất kỳ lúc nào.',
      'Gỡ cài đặt ứng dụng để xóa toàn bộ dữ liệu bộ nhớ đệm cục bộ trên thiết bị.',
    ],
    deletionStepsEn: [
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
    categoryLabelVi: 'Graphics & Design · Fantasy OC',
    categoryLabelEn: 'Graphics & Design · Fantasy OC',
    taglineVi: 'Sáng tạo Pony OC, kỳ lân (Unicorn) & ngựa có cánh (Pegasus) phong cách kỳ ảo',
    taglineEn: 'Create cute pony OCs, magical unicorns, and flying pegasi avatars',
    descriptionVi:
      'Pony Avatar: OC Maker giúp bạn tự thiết kế nhân vật Pony, Unicorn hay Pegasus trong thế giới phép thuật với hàng loạt kiểu bờm, đuôi, cánh, sừng, họa tiết và trình tạo Pony ngẫu nhiên đầy cảm hứng.',
    descriptionEn:
      'Bring your imagination to life with Pony Avatar: OC Maker. Customize colors, manes, tails, eyes, wings, horns, patterns, and outfits, or use the Random Pony Generator to discover endless fantasy combinations.',
    version: 'v1.0.2',
    minIos: 'iOS 15.6+',
    devices: 'iPhone · iPad',
    pricingVi: 'Miễn phí trên App Store',
    pricingEn: 'Free on App Store',
    rating: '4.2',
    reviewCount: '5 ratings',
    icon: ponyIcon,
    image: ponySc1,
    accentHex: '#7C3AED',
    appStoreUrl: 'https://apps.apple.com/us/app/pony-avatar-oc-maker/id6809542368',
    frameworks: ['UIKit / SwiftUI', 'CoreGraphics', 'PhotoKit', 'AppTrackingTransparency'],
    featuresVi: [
      'Kết hợp bờm, đuôi, đôi mắt, cánh Pegasus, sừng Unicorn và phụ kiện trang phục',
      'Trình tạo ngẫu nhiên (Random Pony Generator) gợi ý phối màu và kiểu dáng mới',
      'Lưu bộ sưu tập Pony OC yêu thích và xuất ảnh làm avatar hoặc hình nền',
      'Giao diện trực quan phù hợp với người yêu thích thiết kế nhân vật OC kỳ ảo',
    ],
    featuresEn: [
      'Mix and match manes, tails, eyes, wings, horns, patterns, and fantasy accessories',
      'Random Pony Generator for instant character and color palette inspiration',
      'Save favorite pony OCs to your personal gallery and export as PFPs or wallpapers',
      'Simple touch-friendly canvas built for creative OC designers',
    ],
    permissionsVi: [
      {
        name: 'Thư viện ảnh (Photo Library Add Only)',
        usage: 'Lưu ảnh Pony OC đã hoàn thiện về thư viện ảnh cá nhân trên thiết bị.',
        required: false,
      },
      {
        name: 'App Tracking Transparency (ATT)',
        usage: 'Chỉ kích hoạt nếu bạn đồng ý cho phép hiển thị quảng cáo phù hợp sở thích.',
        required: false,
      },
    ],
    permissionsEn: [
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
    privacySummaryVi:
      'Ứng dụng không yêu cầu đăng nhập tài khoản hay thu thập tên, email người dùng. Mọi mẫu thiết kế Pony OC được lưu giữ riêng tư ngay trên máy của bạn.',
    privacySummaryEn:
      'No account registration, name, or email is required. All custom pony designs are stored locally on your device.',
    effectiveDate: '2026-03-01',
    nutritionLabels: [
      {
        categoryVi: 'Thông tin liên hệ (Tên, Email, SĐT)',
        categoryEn: 'Contact Info (Name, Email, Phone)',
        collected: false,
        linkedToUser: false,
        usedForTracking: false,
        purposeVi: 'Ứng dụng không yêu cầu đăng ký tài khoản',
        purposeEn: 'No account sign-up required',
        dataPointsVi: 'Không thu thập',
        dataPointsEn: 'Not collected',
      },
      {
        categoryVi: 'Định danh & Dữ liệu chẩn đoán',
        categoryEn: 'Identifiers & Diagnostics',
        collected: true,
        linkedToUser: false,
        usedForTracking: true,
        purposeVi: 'Hỗ trợ quảng cáo tuân thủ ATT & cải thiện độ ổn định ứng dụng',
        purposeEn: 'ATT-governed advertising and anonymous crash diagnostics',
        dataPointsVi: 'ID thiết bị (khi ATT bật) và báo cáo lỗi ẩn danh',
        dataPointsEn: 'Advertising ID (only if ATT allowed) and crash logs',
      },
    ],
    thirdPartySdks: [
      {
        name: 'Apple PhotoKit & StoreKit',
        roleVi: 'Xuất ảnh vào Photos và hỗ trợ giao dịch trong ứng dụng',
        roleEn: 'Exporting artwork to Photos and StoreKit purchases',
        policyUrl: 'https://www.apple.com/legal/privacy/',
      },
      {
        name: 'Google AdMob & Firebase',
        roleVi: 'Quảng cáo miễn phí theo chuẩn ATT & theo dõi lỗi kỹ thuật',
        roleEn: 'ATT-compliant ad serving and crash diagnostics',
        policyUrl: 'https://policies.google.com/privacy',
      },
    ],
    dataRetentionVi:
      'Tất cả dữ liệu thiết kế chỉ tồn tại cục bộ trên iPhone/iPad. Dữ liệu chẩn đoán kỹ thuật ẩn danh tự động hết hạn theo chu kỳ 90 ngày.',
    dataRetentionEn:
      'All artwork stays strictly on-device. Anonymized technical crash logs automatically expire after 90 days.',
    deletionStepsVi: [
      'Xóa các mẫu Pony đã lưu trong bộ sưu tập cá nhân của ứng dụng.',
      'Điều chỉnh hoặc tắt quyền Theo dõi trong Cài đặt iOS → Quyền riêng tư & Bảo mật.',
    ],
    deletionStepsEn: [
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
    categoryLabelVi: 'Graphics & Design · Anime Duo',
    categoryLabelEn: 'Graphics & Design · Anime Duo',
    taglineVi: 'Thiết kế cặp đôi Anime dễ thương, tùy biến trang phục & tạo ảnh đại diện đôi',
    taglineEn: 'Create adorable anime couples, matching avatars, and romantic PFPs',
    descriptionVi:
      'Anime Avatar: Couple Maker cho phép bạn thiết kế đồng thời hai nhân vật anime trên cùng một khung hình với hàng trăm bộ trang phục học đường, dạo phố, phụ kiện và tư thế đôi lãng mạn để làm ảnh đại diện cặp (PFP) hoặc hình nền.',
    descriptionEn:
      'Design two anime characters together on one canvas in Anime Avatar: Couple Maker. Customize hairstyles, expressions, couple poses, school uniforms, and modern outfits with custom recoloring to craft matching PFPs and wallpapers.',
    version: 'v1.0.9',
    minIos: 'iOS 15.6+',
    devices: 'iPhone · iPad',
    pricingVi: 'Miễn phí · Có tùy chọn nâng cấp',
    pricingEn: 'Free · Optional In-App Items',
    rating: '4.1',
    reviewCount: '27 ratings',
    icon: animeIcon,
    image: animeSc1,
    accentHex: '#DB2777',
    appStoreUrl: 'https://apps.apple.com/us/app/anime-avatar-couple-maker/id6796694852',
    frameworks: ['UIKit / SwiftUI', 'CoreGraphics', 'PhotoKit', 'StoreKit'],
    featuresVi: [
      'Thiết kế hai nhân vật cùng lúc trên một màn hình với nhiều tư thế cặp đôi',
      'Hàng trăm bộ trang phục: đồng phục học sinh, đồ dạo phố, thể thao, trang phục mùa lễ hội',
      'Tùy chỉnh màu sắc trang phục, kiểu tóc, mắt, nơ, kính và hiệu ứng nền lãng mạn',
      'Lưu ảnh độ phân giải cao làm matching PFP hoặc chia sẻ nhanh cho bạn bè',
    ],
    featuresEn: [
      'Customize two anime characters side-by-side with romantic couple poses',
      'Hundreds of outfits including school uniforms, streetwear, and seasonal costumes',
      'Full recoloring for outfits, hair, eyes, accessories, and background effects',
      'High-resolution export ideal for matching couple PFPs and mobile wallpapers',
    ],
    permissionsVi: [
      {
        name: 'Thư viện ảnh (Photo Library Add Only)',
        usage: 'Lưu hình ảnh cặp đôi anime vào thư viện ảnh trên thiết bị.',
        required: false,
      },
      {
        name: 'App Tracking Transparency (ATT)',
        usage: 'Xin phép rõ ràng trước khi sử dụng định danh quảng cáo theo quy định của Apple.',
        required: false,
      },
    ],
    permissionsEn: [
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
    privacySummaryVi:
      'Các bản thiết kế cặp đôi anime của bạn được dựng hoàn toàn trên thiết bị. Chúng tôi không thu thập ảnh cá nhân hay nội dung riêng tư từ thư viện ảnh của bạn.',
    privacySummaryEn:
      'Your anime couple creations are rendered directly on-device. We never read or collect personal photos from your Photo Library.',
    effectiveDate: '2026-03-01',
    nutritionLabels: [
      {
        categoryVi: 'Ảnh & Sáng tạo người dùng',
        categoryEn: 'Photos & Artwork',
        collected: false,
        linkedToUser: false,
        usedForTracking: false,
        purposeVi: 'Chỉ ghi file ảnh đầu ra khi bạn nhấn Save vào Photos',
        purposeEn: 'Write-only export when you save your finished avatar',
        dataPointsVi: 'Không thu thập về máy chủ',
        dataPointsEn: 'Not collected by servers',
      },
      {
        categoryVi: 'Lịch sử mua hàng & Chẩn đoán',
        categoryEn: 'Purchases & Diagnostics',
        collected: true,
        linkedToUser: false,
        usedForTracking: false,
        purposeVi: 'Mở khóa vật phẩm qua Apple StoreKit & khắc phục lỗi kỹ thuật',
        purposeEn: 'Verify App Store entitlements and monitor crash stability',
        dataPointsVi: 'Biên lai App Store ẩn danh & log lỗi iOS',
        dataPointsEn: 'Anonymous StoreKit receipt and crash stack traces',
      },
      {
        categoryVi: 'Định danh quảng cáo (nếu bật ATT)',
        categoryEn: 'Advertising Identifiers (ATT Optional)',
        collected: true,
        linkedToUser: false,
        usedForTracking: true,
        purposeVi: 'Hiển thị quảng cáo phù hợp khi người dùng cấp quyền ATT',
        purposeEn: 'Ad personalization only if permitted via iOS ATT prompt',
        dataPointsVi: 'IDFA (khi được cho phép)',
        dataPointsEn: 'IDFA (strictly opt-in via ATT)',
      },
    ],
    thirdPartySdks: [
      {
        name: 'Apple StoreKit & PhotoKit',
        roleVi: 'Thanh toán App Store & lưu ảnh về Camera Roll',
        roleEn: 'App Store billing and local Photos export',
        policyUrl: 'https://www.apple.com/legal/privacy/',
      },
      {
        name: 'Google AdMob & Firebase Crashlytics',
        roleVi: 'Quảng cáo miễn phí chuẩn ATT & chẩn đoán lỗi văng ứng dụng',
        roleEn: 'ATT-compliant ads and crash diagnostics',
        policyUrl: 'https://policies.google.com/privacy',
      },
    ],
    dataRetentionVi:
      'Ảnh cặp đôi nằm hoàn toàn trong bộ nhớ máy của bạn. Nếu có giao dịch in-app, quyền lợi mở khóa gắn với Apple ID của bạn thông qua StoreKit.',
    dataRetentionEn:
      'Saved avatars stay exclusively on your device. In-app entitlements are managed securely by your Apple ID via StoreKit.',
    deletionStepsVi: [
      'Xóa tác phẩm đã lưu trong mục Bộ sưu tập hoặc trong ứng dụng Ảnh (Photos) của iOS.',
      'Tắt quyền Theo dõi (Tracking) cho Anime Avatar trong Cài đặt iPhone để ngừng IDFA.',
    ],
    deletionStepsEn: [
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
    categoryLabelVi: 'Graphics & Design · Cat Stickers',
    categoryLabelEn: 'Graphics & Design · Cat Stickers',
    taglineVi: 'Tạo avatar mèo kawaii, emoji mèo meme & bộ sticker cho TikTok, Discord, WhatsApp',
    taglineEn: 'Design custom cat avatars, aesthetic emojis, and viral meme stickers',
    descriptionVi:
      'Cat Emoji Maker: Cute Emoji là ứng dụng được yêu thích nhất của studio với gần 200 đánh giá trên App Store, giúp bạn phối hàng trăm mẫu tai, mắt, biểu cảm mèo meme, áo hoodie, kính mắt và xuất ảnh nền trong suốt chuẩn khung vuông cho TikTok, Discord, Instagram.',
    descriptionEn:
      'Turn your love for cats into expressive profile pictures and chat stickers. Mix and match hundreds of eyes, ears, fur patterns, streetwear hoodies, and viral meme moods, then export crisp transparent or square PNGs for Discord, TikTok, Instagram, and WhatsApp.',
    version: 'v1.0.9',
    minIos: 'iOS 15.6+',
    devices: 'iPhone · iPad',
    pricingVi: 'Miễn phí trên App Store',
    pricingEn: 'Free on App Store',
    rating: '4.3',
    reviewCount: '187 ratings',
    icon: catIcon,
    image: catSc1,
    accentHex: '#0284C7',
    appStoreUrl: 'https://apps.apple.com/us/app/cat-emoji-maker-cute-emoji/id6788326625',
    frameworks: ['UIKit / SwiftUI', 'CoreImage', 'PhotoKit', 'AppTrackingTransparency'],
    featuresVi: [
      'Phối hàng trăm mẫu mắt, miệng, tai mèo, hoa văn lông và phụ kiện streetwear',
      'Xuất ảnh vuông độ phân giải cao hoặc nền trong suốt làm Sticker cho Discord, WhatsApp, TikTok',
      'Bảng màu đa dạng từ pastel dịu mắt đến neon cá tính và tông màu tự nhiên',
      'Xem trước trực tiếp theo thời gian thực và lưu nhanh một chạm về Camera Roll',
    ],
    featuresEn: [
      'Mix hundreds of eyes, mouths, cat ears, fur patterns, hoodies, and glasses',
      'Export crisp square PFPs and transparent-background stickers for Discord & WhatsApp',
      'Custom color palettes spanning soft pastels, vibrant neon, and classic fur tones',
      'Instant live canvas preview with one-tap Camera Roll export',
    ],
    permissionsVi: [
      {
        name: 'Thư viện ảnh (Photo Library Add Only)',
        usage: 'Lưu sticker mèo và ảnh PFP chất lượng cao vào Camera Roll của bạn.',
        required: false,
      },
      {
        name: 'App Tracking Transparency (ATT)',
        usage: 'Xin phép hiển thị quảng cáo phù hợp theo quy định của Apple.',
        required: false,
      },
    ],
    permissionsEn: [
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
    privacySummaryVi:
      'Cat Emoji Maker không truy cập tin nhắn Discord, WhatsApp hay thư viện ảnh cá nhân của bạn; ứng dụng chỉ ghi tệp sticker mới khi bạn chủ động nhấn Export.',
    privacySummaryEn:
      'Cat Emoji Maker never reads your Discord, WhatsApp, or existing Photo Library items; it only writes exported sticker images when you tap Save.',
    effectiveDate: '2026-03-01',
    nutritionLabels: [
      {
        categoryVi: 'Sticker & Avatar mèo tự tạo',
        categoryEn: 'Created Cat Stickers',
        collected: false,
        linkedToUser: false,
        usedForTracking: false,
        purposeVi: 'Tạo và lưu cục bộ trong thiết bị của người dùng',
        purposeEn: 'Created and saved locally on your iOS device',
        dataPointsVi: 'Không thu thập về máy chủ',
        dataPointsEn: 'Not collected by developer servers',
      },
      {
        categoryVi: 'Định danh quảng cáo & Chẩn đoán',
        categoryEn: 'Identifiers & Crash Diagnostics',
        collected: true,
        linkedToUser: false,
        usedForTracking: true,
        purposeVi: 'Duy trì ứng dụng miễn phí qua quảng cáo chuẩn ATT & sửa lỗi',
        purposeEn: 'Ad-supported free access (ATT governed) and stability monitoring',
        dataPointsVi: 'IDFA (nếu cho phép ATT), phiên bản iOS & log lỗi',
        dataPointsEn: 'IDFA (only if ATT granted), iOS version & crash telemetry',
      },
    ],
    thirdPartySdks: [
      {
        name: 'Apple PhotoKit & UIActivityViewController',
        roleVi: 'Lưu ảnh vào Photos & chia sẻ nhanh qua bảng chia sẻ gốc của iOS',
        roleEn: 'Saving stickers to Photos and native iOS share sheet',
        policyUrl: 'https://www.apple.com/legal/privacy/',
      },
      {
        name: 'Google AdMob & Firebase Crashlytics',
        roleVi: 'Hiển thị quảng cáo tuân thủ ATT & ghi nhận lỗi kỹ thuật',
        roleEn: 'ATT-compliant ad serving and anonymized crash logs',
        policyUrl: 'https://policies.google.com/privacy',
      },
    ],
    dataRetentionVi:
      'Mọi bộ sticker mèo nằm hoàn toàn trên iPhone/iPad của bạn. Nhật ký lỗi kỹ thuật ẩn danh tự động xóa sau 90 ngày.',
    dataRetentionEn:
      'All custom cat stickers remain locally on your device. Anonymized crash diagnostics automatically purge after 90 days.',
    deletionStepsVi: [
      'Xóa sticker đã xuất trong Apple Photos hoặc xóa mẫu lưu trong ứng dụng.',
      'Vào Cài đặt iOS → Cat Emoji Maker → tắt quyền Theo dõi (Tracking) hoặc Ảnh nếu muốn.',
    ],
    deletionStepsEn: [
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
    categoryLabelVi: 'Graphics & Design · Emoji Studio',
    categoryLabelEn: 'Graphics & Design · Emoji Studio',
    taglineVi: 'Trình trộn & thiết kế Emoji đa lớp (Layer), vẽ tay & chèn chữ sáng tạo',
    taglineEn: 'Layer-based emoji creator to mix, draw, and customize expressive icons',
    descriptionVi:
      'Emoji Maker: Emoji Creator (hỗ trợ iOS 17.6+) cung cấp trình chỉnh sửa đa lớp (Layers) chuyên sâu cho phép bạn trộn các biểu cảm khuôn mặt, phóng to thu nhỏ, xoay lật, vẽ nét tự do, thêm văn bản và xây dựng bộ sưu tập emoji độc bản cho mọi cuộc trò chuyện.',
    descriptionEn:
      'Build custom emojis from scratch with Emoji Maker: Emoji Creator. Combine expressions and accessories, resize, flip, duplicate, draw directly on your canvas, add custom text, and organize multi-layer designs into personal emoji collections.',
    version: 'v1.0.7',
    minIos: 'iOS 17.6+',
    devices: 'iPhone · iPad',
    pricingVi: 'Miễn phí trên App Store',
    pricingEn: 'Free on App Store',
    rating: '3.9',
    reviewCount: '23 ratings',
    icon: emojiIcon,
    image: emojiSc1,
    accentHex: '#D97706',
    appStoreUrl: 'https://apps.apple.com/us/app/emoji-maker-emoji-creator/id6809412418',
    frameworks: ['SwiftUI', 'PencilKit / CoreGraphics', 'PhotoKit', 'AppTrackingTransparency'],
    featuresVi: [
      'Trộn biểu cảm (Emoji Mix) từ hàng trăm khuôn mặt, mắt, miệng và phụ kiện',
      'Chỉnh sửa đa lớp (Layers): sắp xếp thứ tự trên/dưới, phóng to, lật và nhân bản phần tử',
      'Vẽ tay trực tiếp lên emoji và thêm văn bản biểu cảm theo phong cách riêng',
      'Lưu bộ sưu tập emoji cá nhân để sử dụng và chia sẻ mọi lúc',
    ],
    featuresEn: [
      'Mix and combine faces, expressions, colors, and playful accessories',
      'Multi-layer editor to reorder elements forward/backward, resize, flip, and duplicate',
      'Direct freehand drawing and custom text overlays right on your emoji canvas',
      'Save and organize personal custom emoji collections locally on your device',
    ],
    permissionsVi: [
      {
        name: 'Thư viện ảnh (Photo Library Add Only)',
        usage: 'Lưu các mẫu emoji tự thiết kế vào thư viện ảnh trên iPhone/iPad.',
        required: false,
      },
      {
        name: 'App Tracking Transparency (ATT)',
        usage: 'Hỏi ý kiến người dùng trước khi cá nhân hóa quảng cáo theo chuẩn iOS.',
        required: false,
      },
    ],
    permissionsEn: [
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
    privacySummaryVi:
      'Bộ sưu tập emoji, nét vẽ và chữ bạn tạo hoàn toàn nằm trong phân vùng cục bộ trên iOS 17.6+. Chúng tôi không thu thập nội dung tin nhắn hay bàn phím của bạn.',
    privacySummaryEn:
      'Your custom emoji layers, drawings, and collections stay strictly inside your iOS sandbox. We never monitor your keyboard or chat messages.',
    effectiveDate: '2026-03-01',
    nutritionLabels: [
      {
        categoryVi: 'Bộ sưu tập Emoji tự tạo',
        categoryEn: 'Custom Emoji Collections',
        collected: false,
        linkedToUser: false,
        usedForTracking: false,
        purposeVi: 'Lưu cục bộ trên iPhone/iPad của bạn',
        purposeEn: 'Stored locally on your iPhone/iPad',
        dataPointsVi: 'Không thu thập về máy chủ',
        dataPointsEn: 'Not collected by developer servers',
      },
      {
        categoryVi: 'Định danh & Dữ liệu sử dụng',
        categoryEn: 'Identifiers & Usage Data',
        collected: true,
        linkedToUser: false,
        usedForTracking: true,
        purposeVi: 'Hiển thị quảng cáo chuẩn ATT & phân tích lỗi ứng dụng',
        purposeEn: 'ATT-compliant ad serving and anonymized diagnostics',
        dataPointsVi: 'IDFA (chỉ khi ATT được bật) & log chẩn đoán iOS',
        dataPointsEn: 'IDFA (if ATT granted) & anonymized iOS diagnostics',
      },
    ],
    thirdPartySdks: [
      {
        name: 'Apple PhotoKit & CoreGraphics',
        roleVi: 'Render đồ họa vector/raster cục bộ & lưu vào Photos',
        roleEn: 'On-device layer rendering and Photos export',
        policyUrl: 'https://www.apple.com/legal/privacy/',
      },
      {
        name: 'Google AdMob & Firebase Crashlytics',
        roleVi: 'Quảng cáo miễn phí chuẩn ATT & báo cáo lỗi ổn định',
        roleEn: 'ATT-compliant ads and crash reporting',
        policyUrl: 'https://policies.google.com/privacy',
      },
    ],
    dataRetentionVi:
      'Mọi emoji tự thiết kế được lưu trên máy cho đến khi bạn xóa khỏi bộ sưu tập hoặc gỡ ứng dụng.',
    dataRetentionEn:
      'Custom emojis stay on your device until you delete them from your collection or uninstall the app.',
    deletionStepsVi: [
      'Xóa các emoji đã lưu trong mục Bộ sưu tập (Collections) ngay trong ứng dụng.',
      'Gỡ ứng dụng hoặc tắt quyền Theo dõi trong Cài đặt iPhone → Quyền riêng tư & Bảo mật.',
    ],
    deletionStepsEn: [
      'Remove saved designs from your in-app Collections tab.',
      'Uninstall the app or disable Tracking in iPhone Settings → Privacy & Security.',
    ],
  },
];

export const STUDIO_PRINCIPLES = [
  {
    number: '01',
    titleVi: 'Sản Phẩm Tự Chủ — Không Gia Công',
    titleEn: 'Proprietary Products — Not an Agency',
    descVi:
      'Prime Faithful Limited trực tiếp nghiên cứu, thiết kế và tự phát hành toàn bộ các ứng dụng sáng tạo nhân vật OC, Avatar và Emoji mang thương hiệu của riêng mình trên Apple App Store.',
    descEn:
      'Prime Faithful Limited researches, designs, engineers, and operates its own proprietary consumer creative apps—including OC makers, anime avatar studios, and emoji creators—directly on the Apple App Store.',
  },
  {
    number: '02',
    titleVi: 'Sáng Tạo Nhân Vật & Đồ Họa Cục Bộ',
    titleEn: 'On-Device Creative Canvas',
    descVi:
      'Từ phối lớp emoji đa tầng, công cụ chọn màu, đảo chiều cho tới kết xuất PNG/PFP độ phân giải cao đều xử lý mượt mà ngay trên iPhone & iPad mà không cần tải ảnh riêng tư lên máy chủ.',
    descEn:
      'Multi-layer emoji mixing, color pickers, flip composition, and high-resolution PNG/PFP exports run locally on iPhone and iPad with fast tactile feedback and zero forced cloud uploads.',
  },
  {
    number: '03',
    titleVi: 'Minh Bạch Tuyệt Đối Chuẩn App Store',
    titleEn: 'App Store Privacy & ATT Transparency',
    descVi:
      'Mỗi ứng dụng đều có trang Privacy Policy riêng, bảng kê khai App Privacy rõ ràng, tôn trọng lựa chọn App Tracking Transparency (ATT) của Apple và hướng dẫn xóa dữ liệu theo Guideline 5.1.1.',
    descEn:
      'Every title includes a dedicated Privacy Policy, clear App Privacy disclosures, full respect for Apple App Tracking Transparency (ATT) choices, and explicit data-deletion controls.',
  },
];

export const APP_FAQS = [
  {
    questionVi: 'Prime Faithful Limited có nhận lập trình ứng dụng thuê (outsource) không?',
    questionEn: 'Does Prime Faithful Limited accept client outsourcing projects?',
    answerVi:
      'Không. Prime Faithful Limited tập trung 100% nguồn lực để phát triển, cập nhật và vận hành các ứng dụng iOS thuộc sở hữu của công ty trên Apple App Store như FPE OC Maker, Pony Avatar, Anime Avatar: Couple Maker, Cat Emoji Maker và Emoji Maker.',
    answerEn:
      'No. Prime Faithful Limited focuses 100% on developing, publishing, and supporting our own proprietary iOS applications on the Apple App Store, including FPE OC Maker, Pony Avatar, Anime Avatar: Couple Maker, Cat Emoji Maker, and Emoji Maker.',
  },
  {
    questionVi: 'Tôi có thể dùng avatar, OC hoặc emoji tự tạo cho ảnh đại diện và sticker không?',
    questionEn: 'Can I save and use my created avatars and emojis for profile pictures or stickers?',
    answerVi:
      'Có. Tất cả 5 ứng dụng đều hỗ trợ xuất hình ảnh độ phân giải cao về Camera Roll (Photos) để bạn sử dụng làm ảnh đại diện (PFP), hình nền hoặc sticker cá nhân trên TikTok, Discord, Instagram và WhatsApp.',
    answerEn:
      'Yes. All five apps support high-resolution local export to your Photos library for personal creative use as profile pictures (PFPs), wallpapers, and stickers across TikTok, Discord, Instagram, and WhatsApp.',
  },
  {
    questionVi: 'Ứng dụng có đọc ảnh cá nhân trong thư viện Photos của tôi không?',
    questionEn: 'Do your apps read personal photos from my iPhone Photo Library?',
    answerVi:
      'Không. Các ứng dụng chỉ sử dụng quyền ghi/thêm ảnh (Add-Only Photo Library access) khi bạn chủ động nhấn nút Save/Export để lưu tác phẩm bạn vừa tạo vào Camera Roll.',
    answerEn:
      'No. Our apps only request Add-Only Photo Library permission when you tap Save or Export to store the avatar or emoji you created into your Camera Roll.',
  },
  {
    questionVi: 'Làm thế nào để tắt theo dõi quảng cáo (ATT) hoặc xóa dữ liệu ứng dụng?',
    questionEn: 'How can I manage App Tracking Transparency (ATT) or delete app data?',
    answerVi:
      'Bạn có thể bật/tắt quyền Theo dõi bất kỳ lúc nào trong Cài đặt iPhone → Quyền riêng tư & Bảo mật → Theo dõi. Vì tác phẩm được lưu cục bộ trên thiết bị, bạn chỉ cần xóa mẫu trong app hoặc gỡ ứng dụng để xóa sạch dữ liệu.',
    answerEn:
      'You can toggle tracking permissions anytime in iPhone Settings → Privacy & Security → Tracking. Since creations are stored locally on your device, deleting items inside the app or uninstalling the app removes all local data.',
  },
];

export const STUDIO_CONTACT = {
  companyLegalVi: 'PRIME FAITHFUL LIMITED',
  companyLegalEn: 'PRIME FAITHFUL LIMITED',
  motto: 'Innovating The Future on iOS',
  supportEmail: 'support@primefaithful.com',
  privacyEmail: 'privacy@primefaithful.com',
  phone: '+85259971776',
  addressVi: 'UNIT A, 3/F., CHEONG SUN TOWER, 116-118 WING LOK STREET, SHEUNG WAN, HONG KONG',
  addressEn: 'UNIT A, 3/F., CHEONG SUN TOWER, 116-118 WING LOK STREET, SHEUNG WAN, HONG KONG',
  hoursVi: 'Thứ 2 – Thứ 6 (09:00 – 18:00 HKT) · Tiếp nhận hỗ trợ App Store 24/7 qua Email',
  hoursEn: 'Mon – Fri (09:00 – 18:00 HKT) · 24/7 App Store Support via Email',
};
