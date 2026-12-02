import lenscraftImg from '../assets/images/app_lenscraft_ai_1796182290360.jpg';
import pulsenoteImg from '../assets/images/app_pulsenote_ai_1796182291670.jpg';
import auraflowImg from '../assets/images/app_auraflow_focus_1796182291824.jpg';
import vaultguardImg from '../assets/images/app_vaultguard_lock_1796182291901.jpg';
import swiftcastImg from '../assets/images/app_swiftcast_audio_1796182292471.jpg';

export type AppCategory = 'all' | 'productivity' | 'utilities' | 'lifestyle';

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
  downloads: string;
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

export const HERO_SHOWCASE_IMAGE = pulsenoteImg;

export const STUDIO_METRICS = [
  {
    value: '05',
    labelVi: 'Ứng dụng iOS đang phát hành trên App Store',
    labelEn: 'Proprietary iOS apps live on App Store',
  },
  {
    value: '1.8M+',
    labelVi: 'Lượt tải xuống từ người dùng iPhone & iPad toàn cầu',
    labelEn: 'Global downloads across iPhone & iPad',
  },
  {
    value: '4.8★',
    labelVi: 'Điểm đánh giá trung bình trên Apple App Store',
    labelEn: 'Average rating on Apple App Store',
  },
  {
    value: '0%',
    labelVi: 'Dữ liệu cá nhân bị bán hoặc chia sẻ cho quảng cáo bên thứ ba',
    labelEn: 'Personal data sold or shared with ad brokers',
  },
];

export const IOS_APPS: IosAppItem[] = [
  {
    id: 'lenscraft-ai',
    name: 'LensCraft AI',
    bundleId: 'com.primefaithful.lenscraft',
    category: 'productivity',
    categoryLabelVi: 'Năng suất & AI Tài liệu',
    categoryLabelEn: 'Productivity & AI Scan',
    taglineVi: 'Quét tài liệu PDF sắc nét & nhận diện văn bản OCR ngay trên iPhone',
    taglineEn: 'Intelligent PDF document scanner & on-device OCR assistant',
    descriptionVi:
      'LensCraft AI chuyển đổi camera iPhone thành máy quét tài liệu chuẩn phòng thu với khả năng tự động căn góc, khử bóng đổ và trích xuất văn bản tiếng Việt/tiếng Anh hoàn toàn ngoại tuyến bằng Apple Vision & CoreML.',
    descriptionEn:
      'LensCraft AI turns your iPhone camera into a studio-grade document scanner with automatic perspective correction, shadow removal, and offline multilingual OCR powered by Apple Vision and CoreML.',
    version: 'v2.4.1',
    minIos: 'iOS 16.0+',
    devices: 'iPhone · iPad',
    pricingVi: 'Miễn phí · Có gói Pro',
    pricingEn: 'Free · In-App Purchases',
    rating: '4.9',
    downloads: '640K+',
    image: lenscraftImg,
    accentHex: '#1D4ED8',
    appStoreUrl: 'https://apps.apple.com',
    frameworks: ['SwiftUI', 'VisionKit', 'CoreML', 'PDFKit', 'StoreKit 2'],
    featuresVi: [
      'Quét tài liệu nhiều trang, tự động cắt viền và làm phẳng nếp gấp',
      'Trích xuất văn bản OCR (tiếng Việt, Anh, Nhật, Hàn) xử lý ngay trên chip Apple',
      'Ký tên điện tử trực tiếp lên file PDF và bảo vệ tệp xuất bằng mật khẩu',
      'Đồng bộ tài liệu an toàn qua iCloud riêng tư của người dùng (CloudKit)',
    ],
    featuresEn: [
      'Multi-page batch scanning with auto edge detection and shadow cleanup',
      'On-device OCR text extraction across 24 languages using Apple Neural Engine',
      'Apple Pencil & finger e-signature placement with encrypted PDF export',
      'Private cross-device syncing through your personal Apple iCloud container',
    ],
    permissionsVi: [
      {
        name: 'Camera',
        usage: 'Chỉ sử dụng khi người dùng mở màn hình quét tài liệu hoặc hóa đơn.',
        required: true,
      },
      {
        name: 'Thư viện ảnh (Photo Library)',
        usage: 'Chỉ truy cập những ảnh bạn chủ động chọn để chuyển đổi sang PDF (PHPicker).',
        required: false,
      },
      {
        name: 'Face ID / Touch ID',
        usage: 'Khóa thư mục tài liệu nhạy cảm ngay trên thiết bị.',
        required: false,
      },
    ],
    permissionsEn: [
      {
        name: 'Camera',
        usage: 'Accessed strictly while you actively capture pages or receipts.',
        required: true,
      },
      {
        name: 'Photo Library (Limited Picker)',
        usage: 'Only accesses specific photos you explicitly select for PDF conversion.',
        required: false,
      },
      {
        name: 'Face ID / Touch ID',
        usage: 'Optional biometric lock protecting confidential PDF folders locally.',
        required: false,
      },
    ],
    privacySummaryVi:
      'Toàn bộ ảnh chụp tài liệu và dữ liệu OCR được xử lý 100% trên thiết bị (On-Device). Prime Faithful không lưu trữ bản sao tài liệu của bạn trên máy chủ công ty.',
    privacySummaryEn:
      'All scanned pages and OCR recognition run 100% on-device. Prime Faithful never uploads or stores copies of your documents on company servers.',
    effectiveDate: '2026-03-01',
    nutritionLabels: [
      {
        categoryVi: 'Tài liệu & Ảnh quét',
        categoryEn: 'User Documents & Scans',
        collected: false,
        linkedToUser: false,
        usedForTracking: false,
        purposeVi: 'Xử lý hoàn toàn cục bộ trên thiết bị & iCloud riêng của bạn',
        purposeEn: 'Processed locally on-device and stored only in your private iCloud',
        dataPointsVi: 'Không thu thập về máy chủ nhà phát triển',
        dataPointsEn: 'Not collected by developer servers',
      },
      {
        categoryVi: 'Lịch sử giao dịch App Store',
        categoryEn: 'Purchase History',
        collected: true,
        linkedToUser: false,
        usedForTracking: false,
        purposeVi: 'Xác thực trạng thái gói Pro và khôi phục giao dịch (Restore)',
        purposeEn: 'Verify Pro subscription entitlement and restore purchases',
        dataPointsVi: 'Biên lai ẩn danh qua Apple StoreKit 2',
        dataPointsEn: 'Anonymous App Store receipt token via StoreKit 2',
      },
      {
        categoryVi: 'Chẩn đoán lỗi (Crash Logs)',
        categoryEn: 'Crash Diagnostics',
        collected: true,
        linkedToUser: false,
        usedForTracking: false,
        purposeVi: 'Khắc phục lỗi treo ứng dụng và tối ưu hiệu năng iOS',
        purposeEn: 'Diagnose unexpected crashes and improve iOS stability',
        dataPointsVi: 'Phiên bản iOS, dòng máy, stack trace ẩn danh',
        dataPointsEn: 'iOS version, device model, anonymized stack trace',
      },
    ],
    thirdPartySdks: [
      {
        name: 'Apple StoreKit 2 & CloudKit',
        roleVi: 'Thanh toán thuê bao App Store & đồng bộ iCloud cá nhân',
        roleEn: 'App Store subscription billing and private iCloud container sync',
        policyUrl: 'https://www.apple.com/legal/privacy/',
      },
      {
        name: 'Firebase Crashlytics (No Ad ID)',
        roleVi: 'Báo cáo lỗi kỹ thuật ẩn danh (đã tắt IDFA & Analytics quảng cáo)',
        roleEn: 'Anonymized crash diagnostics (IDFA & ad personalization disabled)',
        policyUrl: 'https://firebase.google.com/support/privacy',
      },
    ],
    dataRetentionVi:
      'Tệp tài liệu chỉ tồn tại trên thiết bị và tài khoản iCloud cá nhân của bạn cho đến khi bạn xóa. Nhật ký lỗi ẩn danh tự động bị xóa sau 90 ngày.',
    dataRetentionEn:
      'Documents exist solely on your iPhone/iPad and personal iCloud until deleted by you. Anonymized crash logs automatically expire after 90 days.',
    deletionStepsVi: [
      'Mở LensCraft AI → Cài đặt → Dữ liệu & Quyền riêng tư.',
      'Chọn "Xóa toàn bộ tài liệu cục bộ & iCloud" để xóa vĩnh viễn ngay lập tức.',
      'Gỡ cài đặt ứng dụng để xóa mọi bộ nhớ đệm còn lại trên iOS.',
    ],
    deletionStepsEn: [
      'Open LensCraft AI → Settings → Data & Privacy.',
      'Tap "Erase All Local & iCloud Documents" for immediate permanent deletion.',
      'Uninstall the app from iOS Home Screen to purge remaining sandbox caches.',
    ],
  },
  {
    id: 'pulsenote-ai',
    name: 'PulseNote',
    bundleId: 'com.primefaithful.pulsenote',
    category: 'productivity',
    categoryLabelVi: 'Ghi chú & Chuyển giọng nói',
    categoryLabelEn: 'Voice & Smart Notes',
    taglineVi: 'Ghi âm cuộc họp, chuyển đổi văn bản tức thì & tóm tắt ý chính thông minh',
    taglineEn: 'Real-time voice transcription and structured meeting summaries',
    descriptionVi:
      'PulseNote giúp đội ngũ và sinh viên ghi lại bài giảng, cuộc họp bằng âm thanh chất lượng cao trên iPhone, iPad và Apple Watch, tự động tách người nói và tạo danh sách việc cần làm rõ ràng.',
    descriptionEn:
      'PulseNote captures crystal-clear meetings and lectures across iPhone, iPad, and Apple Watch, delivering accurate speech-to-text transcripts and concise action items.',
    version: 'v1.9.4',
    minIos: 'iOS 16.4+',
    devices: 'iPhone · iPad · Apple Watch',
    pricingVi: 'Miễn phí · Có gói Pro',
    pricingEn: 'Free · In-App Purchases',
    rating: '4.8',
    downloads: '420K+',
    image: pulsenoteImg,
    accentHex: '#0284C7',
    appStoreUrl: 'https://apps.apple.com',
    frameworks: ['AVFoundation', 'Speech Framework', 'WatchConnectivity', 'SwiftData'],
    featuresVi: [
      'Ghi âm nhanh từ màn hình khóa (Live Activities) và Apple Watch',
      'Chuyển đổi giọng nói thành văn bản hỗ trợ tiếng Việt và tiếng Anh chuẩn xác',
      'Tạo tóm tắt ý chính & danh sách đầu việc sau mỗi cuộc họp',
      'Xuất bản ghi sang Markdown, PDF hoặc chia sẻ nhanh qua AirDrop',
    ],
    featuresEn: [
      'One-tap recording from Lock Screen Live Activities and Apple Watch',
      'High-accuracy speech-to-text transcription in Vietnamese and English',
      'Automated key takeaways and action-item extraction for meetings',
      'Clean export to Markdown, PDF, or instant AirDrop sharing',
    ],
    permissionsVi: [
      {
        name: 'Micro (Microphone)',
        usage: 'Chỉ kích hoạt khi bạn nhấn nút Bắt đầu ghi âm; luôn hiển thị chỉ báo cam của iOS.',
        required: true,
      },
      {
        name: 'Nhận diện giọng nói (Speech Recognition)',
        usage: 'Chuyển âm thanh thành văn bản trực tiếp bằng Apple Speech hoặc xử lý mã hóa TLS.',
        required: false,
      },
    ],
    permissionsEn: [
      {
        name: 'Microphone',
        usage: 'Active solely when you explicitly start a recording session.',
        required: true,
      },
      {
        name: 'Speech Recognition',
        usage: 'Converts spoken audio to text via Apple Speech or TLS-encrypted transcription.',
        required: false,
      },
    ],
    privacySummaryVi:
      'Bản ghi âm và văn bản thuộc toàn quyền sở hữu của người dùng. Chúng tôi không sử dụng giọng nói hoặc nội dung cuộc họp của bạn để huấn luyện mô hình AI bên ngoài.',
    privacySummaryEn:
      'Your recordings and transcripts belong strictly to you. We never use your voice audio or meeting notes to train external AI models.',
    effectiveDate: '2026-03-01',
    nutritionLabels: [
      {
        categoryVi: 'Dữ liệu âm thanh (Audio Data)',
        categoryEn: 'Audio Recordings',
        collected: false,
        linkedToUser: false,
        usedForTracking: false,
        purposeVi: 'Lưu cục bộ trên thiết bị; chỉ xử lý tạm thời qua kênh mã hóa nếu bạn bật AI Summary',
        purposeEn: 'Stored locally; transmitted ephemerally over TLS only if cloud AI summary is triggered',
        dataPointsVi: 'Không lưu trữ lâu dài trên máy chủ hãng',
        dataPointsEn: 'Zero server-side retention after processing',
      },
      {
        categoryVi: 'Thông tin tài khoản (Sign in with Apple)',
        categoryEn: 'Account Identifiers',
        collected: true,
        linkedToUser: true,
        usedForTracking: false,
        purposeVi: 'Đồng bộ hạn mức phút AI Pro giữa iPhone và iPad của bạn',
        purposeEn: 'Sync Pro transcription quota across your iPhone and iPad',
        dataPointsVi: 'Mã định danh ẩn danh Apple User ID & email chuyển tiếp (nếu chọn)',
        dataPointsEn: 'Opaque Sign in with Apple User ID',
      },
    ],
    thirdPartySdks: [
      {
        name: 'Sign in with Apple & StoreKit 2',
        roleVi: 'Xác thực tối giản không cần mật khẩu và quản lý gói thuê bao',
        roleEn: 'Privacy-preserving authentication and App Store billing',
        policyUrl: 'https://www.apple.com/legal/privacy/',
      },
    ],
    dataRetentionVi:
      'Dữ liệu chuyển đổi giọng nói tạm thời bị hủy ngay sau khi trả kết quả về thiết bị. Tài khoản Sign in with Apple có thể xóa hoàn toàn chỉ với 1 chạm.',
    dataRetentionEn:
      'Transient transcription payloads are purged immediately upon returning text to your device. Account records can be permanently deleted in one tap.',
    deletionStepsVi: [
      'Vào PulseNote → Hồ sơ → Xóa tài khoản & toàn bộ dữ liệu.',
      'Xác nhận bằng Face ID để xóa ngay lập tức mã tài khoản trên hệ thống.',
      'Hoặc gửi yêu cầu qua biểu mẫu hỗ trợ bên dưới kèm mã tài khoản.',
    ],
    deletionStepsEn: [
      'Navigate to PulseNote → Profile → Delete Account & All Data.',
      'Confirm via Face ID to immediately purge your account record.',
      'Alternatively submit a deletion request via our Privacy Support form below.',
    ],
  },
  {
    id: 'auraflow-focus',
    name: 'AuraFlow',
    bundleId: 'com.primefaithful.auraflow',
    category: 'lifestyle',
    categoryLabelVi: 'Sức khỏe & Tập trung',
    categoryLabelEn: 'Health & Focus',
    taglineVi: 'Đồng hồ tập trung sâu, nhịp thở điều hòa & theo dõi thói quen tối giản',
    taglineEn: 'Deep-focus timer, guided breathing cadence & mindful habit tracker',
    descriptionVi:
      'AuraFlow kết hợp phương pháp Pomodoro khoa học với bài tập hít thở điều hòa nhịp tim, hiển thị trực tiếp qua Dynamic Island và WidgetKit để giảm căng thẳng khi làm việc.',
    descriptionEn:
      'AuraFlow blends structured deep-work intervals with guided breathing cadences, integrated natively with Dynamic Island, WidgetKit, and Apple Watch.',
    version: 'v3.1.0',
    minIos: 'iOS 17.0+',
    devices: 'iPhone · Apple Watch',
    pricingVi: 'Miễn phí · Có gói Plus',
    pricingEn: 'Free · Optional Plus',
    rating: '4.9',
    downloads: '310K+',
    image: auraflowImg,
    accentHex: '#0F766E',
    appStoreUrl: 'https://apps.apple.com',
    frameworks: ['ActivityKit', 'WidgetKit', 'HealthKit', 'Haptics Engine'],
    featuresVi: [
      'Hiển thị đếm ngược tập trung trực tiếp trên Dynamic Island & StandBy Mode',
      'Ghi nhận phút tĩnh tâm (Mindful Minutes) vào Apple HealthKit (tùy chọn)',
      'Phản hồi rung Taptic Engine nhẹ nhàng không gây xao nhãng',
      'Âm thanh nền thiên nhiên không quảng cáo (Mưa, Rừng thông, Sóng biển)',
    ],
    featuresEn: [
      'Real-time focus countdown in Dynamic Island & iOS StandBy Mode',
      'Optional Mindful Minutes logging directly to Apple HealthKit',
      'Subtle Taptic Engine haptic pacing for eyes-closed breathing sessions',
      'Ad-free ambient soundscapes rendered offline with zero streaming lag',
    ],
    permissionsVi: [
      {
        name: 'Apple Health (HealthKit)',
        usage: 'Chỉ ghi nhận số phút thiền định/tĩnh tâm khi bạn chủ động bật kết nối.',
        required: false,
      },
      {
        name: 'Thông báo (Notifications)',
        usage: 'Nhắc nhẹ khi kết thúc phiên tập trung hoặc lịch uống nước hàng ngày.',
        required: false,
      },
    ],
    permissionsEn: [
      {
        name: 'Apple Health (HealthKit)',
        usage: 'Writes Mindful Minutes only if you explicitly grant write access.',
        required: false,
      },
      {
        name: 'Local Notifications',
        usage: 'Delivers local focus-timer alerts without remote push tracking.',
        required: false,
      },
    ],
    privacySummaryVi:
      'Dữ liệu Apple HealthKit KHÔNG BAO GIỜ được gửi ra ngoài thiết bị, không dùng cho quảng cáo và không chia sẻ với bất kỳ bên thứ ba nào (tuân thủ tuyệt đối quy định HealthKit của Apple).',
    privacySummaryEn:
      'Apple HealthKit data NEVER leaves your device, is never used for advertising or analytics, and is never shared with any third party.',
    effectiveDate: '2026-03-01',
    nutritionLabels: [
      {
        categoryVi: 'Dữ liệu Sức khỏe (HealthKit)',
        categoryEn: 'Health & Fitness (HealthKit)',
        collected: false,
        linkedToUser: false,
        usedForTracking: false,
        purposeVi: 'Đọc/Ghi trực tiếp trong ứng dụng Apple Health trên máy của bạn',
        purposeEn: 'Read/Written strictly inside local Apple Health store',
        dataPointsVi: 'Không thu thập ra ngoài thiết bị',
        dataPointsEn: 'Never collected or transmitted off-device',
      },
      {
        categoryVi: 'Dữ liệu theo dõi (Tracking)',
        categoryEn: 'Cross-App Tracking',
        collected: false,
        linkedToUser: false,
        usedForTracking: false,
        purposeVi: 'Không sử dụng IDFA, không hiển thị hộp thoại theo dõi quảng cáo',
        purposeEn: 'Zero IDFA usage and zero cross-app advertising tracking',
        dataPointsVi: 'Không thu thập',
        dataPointsEn: 'None',
      },
    ],
    thirdPartySdks: [
      {
        name: 'Apple HealthKit & ActivityKit',
        roleVi: 'Framework hệ thống của Apple (không sử dụng SDK bên thứ ba)',
        roleEn: 'Pure Apple system frameworks (zero third-party tracking SDKs)',
        policyUrl: 'https://www.apple.com/legal/privacy/',
      },
    ],
    dataRetentionVi:
      'Mọi lịch sử thói quen và phiên tập trung chỉ nằm trong cơ sở dữ liệu cục bộ của thiết bị và bản sao lưu iCloud của bạn.',
    dataRetentionEn:
      'Habit streaks and session history reside solely in local device storage and your personal iCloud backup.',
    deletionStepsVi: [
      'Mở AuraFlow → Cài đặt → Đặt lại toàn bộ thống kê.',
      'Để gỡ quyền HealthKit: Mở ứng dụng Sức khỏe (Health) của Apple → Chia sẻ → Ứng dụng → AuraFlow.',
    ],
    deletionStepsEn: [
      'Open AuraFlow → Settings → Reset All Habit History.',
      'To revoke HealthKit access: Open Apple Health → Sharing → Apps → AuraFlow.',
    ],
  },
  {
    id: 'vaultguard-lock',
    name: 'VaultGuard',
    bundleId: 'com.primefaithful.vaultguard',
    category: 'utilities',
    categoryLabelVi: 'Tiện ích & Bảo mật',
    categoryLabelEn: 'Utilities & Security',
    taglineVi: 'Két sắt mã hóa ảnh, giấy tờ tùy thân & ghi chú riêng tư bằng Face ID',
    taglineEn: 'AES-256 encrypted photo, document & password vault with Face ID',
    descriptionVi:
      'VaultGuard bảo vệ ảnh nhạy cảm, bản scan hộ chiếu và ghi chú bảo mật trong kho lưu trữ mã hóa AES-256 với khóa phần cứng Secure Enclave ngay trên iPhone, hoàn toàn không có máy chủ đám mây trung gian.',
    descriptionEn:
      'VaultGuard secures sensitive photos, ID documents, and private notes inside an AES-256 encrypted sandbox backed by Apple Secure Enclave — built with zero company cloud storage.',
    version: 'v2.2.0',
    minIos: 'iOS 16.0+',
    devices: 'iPhone · iPad',
    pricingVi: 'Miễn phí · Mua một lần Pro',
    pricingEn: 'Free · Lifetime Unlock',
    rating: '4.8',
    downloads: '275K+',
    image: vaultguardImg,
    accentHex: '#1E3A8A',
    appStoreUrl: 'https://apps.apple.com',
    frameworks: ['CryptoKit', 'LocalAuthentication', 'Secure Enclave', 'SwiftUI'],
    featuresVi: [
      'Mã hóa chuẩn AES-GCM 256-bit bằng Apple CryptoKit',
      'Mở khóa tức thì qua Face ID / Touch ID hoặc mã PIN 6 số độc lập',
      'Tự động khóa ngay khi chuyển ứng dụng hoặc úp màn hình điện thoại',
      'Hoạt động 100% ngoại tuyến (Offline-Only Architecture)',
    ],
    featuresEn: [
      'Hardware-backed AES-GCM 256-bit encryption via Apple CryptoKit',
      'Instant unlock using Face ID, Touch ID, or standalone 6-digit PIN',
      'Auto-lock trigger when switching apps or locking screen',
      '100% offline-only architecture with zero network telemetry',
    ],
    permissionsVi: [
      {
        name: 'Face ID / Touch ID',
        usage: 'Xác thực chủ sở hữu thiết bị để giải mã két sắt cục bộ.',
        required: true,
      },
      {
        name: 'Thư viện ảnh (Photo Library)',
        usage: 'Chỉ dùng để nhập ảnh bạn chọn vào két sắt và tùy chọn xóa bản gốc.',
        required: false,
      },
    ],
    permissionsEn: [
      {
        name: 'Face ID / Touch ID',
        usage: 'Authenticates device owner to unlock the local encrypted vault.',
        required: true,
      },
      {
        name: 'Photo Library',
        usage: 'Used only to import user-selected photos into the encrypted container.',
        required: false,
      },
    ],
    privacySummaryVi:
      'Kiến trúc Zero-Knowledge thuần túy: Ứng dụng không gửi bất kỳ dữ liệu nào qua Internet. Prime Faithful không thể truy cập, khôi phục mã PIN hay xem tệp tin bên trong két sắt của bạn.',
    privacySummaryEn:
      'Strict Zero-Knowledge architecture: VaultGuard makes zero outbound network calls for your files. Prime Faithful cannot access your vault or recover forgotten PINs.',
    effectiveDate: '2026-03-01',
    nutritionLabels: [
      {
        categoryVi: 'Dữ liệu không thu thập (Data Not Collected)',
        categoryEn: 'Data Not Collected',
        collected: false,
        linkedToUser: false,
        usedForTracking: false,
        purposeVi: 'Nhà phát triển không thu thập bất kỳ dữ liệu cá nhân nào từ ứng dụng này',
        purposeEn: 'Developer does not collect any user data from this application',
        dataPointsVi: 'Không thu thập (App Store Label: Data Not Collected)',
        dataPointsEn: 'None (App Store Label: Data Not Collected)',
      },
    ],
    thirdPartySdks: [
      {
        name: 'Zero Third-Party SDKs',
        roleVi: 'Không tích hợp SDK phân tích, quảng cáo hay theo dõi bên thứ ba',
        roleEn: 'Zero analytics, crash, or advertising SDKs embedded',
        policyUrl: 'https://www.apple.com/legal/privacy/',
      },
    ],
    dataRetentionVi:
      'Dữ liệu mã hóa nằm hoàn toàn trong phân vùng bảo mật trên iPhone của bạn. Khi gỡ ứng dụng, toàn bộ khóa mã hóa và dữ liệu sẽ bị iOS xóa sạch.',
    dataRetentionEn:
      'Encrypted files reside solely in your iOS sandbox. Deleting the app permanently erases all Secure Enclave keys and stored data.',
    deletionStepsVi: [
      'Mở VaultGuard → Cài đặt → Xóa sạch dữ liệu két sắt.',
      'Hoặc nhấn giữ biểu tượng VaultGuard trên màn hình chính và chọn Xóa ứng dụng.',
    ],
    deletionStepsEn: [
      'Open VaultGuard → Settings → Wipe Encrypted Vault.',
      'Or remove VaultGuard from your iPhone Home Screen to destroy all local keys.',
    ],
  },
  {
    id: 'swiftcast-audio',
    name: 'SwiftCast',
    bundleId: 'com.primefaithful.swiftcast',
    category: 'lifestyle',
    categoryLabelVi: 'Âm thanh & Podcast',
    categoryLabelEn: 'Audio & Podcasts',
    taglineVi: 'Trình phát Podcast tinh gọn với lọc tạp âm giọng nói & CarPlay mượt mà',
    taglineEn: 'Minimalist podcast player with smart voice boost & Apple CarPlay',
    descriptionVi:
      'SwiftCast mang đến trải nghiệm nghe Podcast và sách nói không quảng cáo làm phiền, tích hợp cân bằng giọng nói thông minh, cắt khoảng lặng tự động và điều khiển an toàn qua Apple CarPlay.',
    descriptionEn:
      'SwiftCast delivers a distraction-free podcast listening experience featuring real-time vocal clarity boost, smart silence trimming, and native Apple CarPlay controls.',
    version: 'v1.6.2',
    minIos: 'iOS 16.0+',
    devices: 'iPhone · iPad · CarPlay',
    pricingVi: 'Miễn phí · Không quảng cáo',
    pricingEn: 'Free · Zero Ads',
    rating: '4.7',
    downloads: '165K+',
    image: swiftcastImg,
    accentHex: '#4338CA',
    appStoreUrl: 'https://apps.apple.com',
    frameworks: ['AVKit', 'MediaPlayer', 'CarPlay', 'SwiftUI'],
    featuresVi: [
      'Tăng cường độ rõ giọng nói (Voice Boost) & cắt khoảng lặng thông minh',
      'Hỗ trợ giao diện màn hình ô tô Apple CarPlay trực quan',
      'Tải tập Podcast về nghe ngoại tuyến khi đi máy bay',
      'Đồng bộ vị trí đang nghe qua iCloud Private Sync',
    ],
    featuresEn: [
      'DSP Voice Boost equalization and automatic silence trimming',
      'Full Apple CarPlay dashboard integration for safe hands-free listening',
      'Offline episode caching for flights and low-connectivity commutes',
      'Playback position sync across iOS devices via private iCloud',
    ],
    permissionsVi: [
      {
        name: 'Tệp & Thư mục (Downloads)',
        usage: 'Lưu tạm tập audio đã tải xuống trong bộ nhớ ứng dụng để nghe ngoại tuyến.',
        required: false,
      },
    ],
    permissionsEn: [
      {
        name: 'Local Cache Storage',
        usage: 'Stores downloaded podcast episodes locally for offline playback.',
        required: false,
      },
    ],
    privacySummaryVi:
      'Danh sách kênh theo dõi và lịch sử nghe Podcast được lưu riêng tư trên thiết bị và iCloud của bạn. Khi tải RSS công khai, ứng dụng chỉ kết nối trực tiếp đến máy chủ RSS của nhà sản xuất nội dung.',
    privacySummaryEn:
      'Your subscriptions and playback positions stay on your device and personal iCloud. Public RSS feeds are fetched directly from publishers without intermediary profiling.',
    effectiveDate: '2026-03-01',
    nutritionLabels: [
      {
        categoryVi: 'Lịch sử nghe & Kênh đăng ký',
        categoryEn: 'Subscriptions & Playback History',
        collected: false,
        linkedToUser: false,
        usedForTracking: false,
        purposeVi: 'Lưu cục bộ và trong iCloud riêng tư',
        purposeEn: 'Stored locally and in personal iCloud container',
        dataPointsVi: 'Không thu thập về máy chủ Prime Faithful',
        dataPointsEn: 'Not collected by Prime Faithful servers',
      },
      {
        categoryVi: 'Chẩn đoán hiệu năng',
        categoryEn: 'Performance Diagnostics',
        collected: true,
        linkedToUser: false,
        usedForTracking: false,
        purposeVi: 'Đo độ ổn định phát âm thanh nền trên CarPlay & iOS',
        purposeEn: 'Monitor CarPlay and background audio playback stability',
        dataPointsVi: 'Thông số lỗi phát audio ẩn danh',
        dataPointsEn: 'Anonymized playback error codes',
      },
    ],
    thirdPartySdks: [
      {
        name: 'Apple CarPlay & CloudKit',
        roleVi: 'Phát âm thanh trên xe hơi và đồng bộ tiến trình nghe',
        roleEn: 'In-vehicle audio playback and private iCloud sync',
        policyUrl: 'https://www.apple.com/legal/privacy/',
      },
    ],
    dataRetentionVi:
      'Các tập Podcast đã tải có thể xóa bất cứ lúc nào trong phần Tải xuống để giải phóng dung lượng iPhone.',
    dataRetentionEn:
      'Cached episodes can be cleared anytime from Downloads to reclaim iPhone storage.',
    deletionStepsVi: [
      'Mở SwiftCast → Thư viện → Đã tải xuống → Xóa toàn bộ tệp đệm.',
      'Tắt đồng bộ iCloud trong Cài đặt iOS nếu muốn ngừng lưu vị trí nghe.',
    ],
    deletionStepsEn: [
      'Open SwiftCast → Library → Downloads → Clear All Cached Audio.',
      'Disable iCloud Drive for SwiftCast in iOS Settings to clear cloud sync.',
    ],
  },
];

export const STUDIO_PRINCIPLES = [
  {
    number: '01',
    titleVi: 'Sản Phẩm Tự Chủ — Không Gia Công',
    titleEn: 'Proprietary Products — Not an Agency',
    descVi:
      'Tương tự mô hình tập đoàn phát triển ứng dụng di động hiện đại, Prime Faithful Limited đầu tư nghiên cứu, thiết kế và tự phát hành toàn bộ hệ sinh thái ứng dụng iOS mang thương hiệu của riêng mình lên Apple App Store.',
    descEn:
      'Modeled as a dedicated mobile product publisher, Prime Faithful Limited researches, designs, engineers, and operates its own proprietary consumer iOS apps on the Apple App Store.',
  },
  {
    number: '02',
    titleVi: 'AI Trên Thiết Bị (On-Device Apple AI)',
    titleEn: 'On-Device Apple Silicon AI',
    descVi:
      'Chúng tôi ưu tiên xử lý dữ liệu thông minh ngay trên Neural Engine của iPhone thông qua CoreML và Apple Vision, giúp phản hồi tức thì dưới 50ms mà không cần đẩy ảnh hay tài liệu nhạy cảm lên máy chủ.',
    descEn:
      'We prioritize local inference on Apple Neural Engine via CoreML and Vision, delivering sub-50ms responsiveness without transmitting sensitive photos or voice memos to remote servers.',
  },
  {
    number: '03',
    titleVi: 'Minh Bạch Tuyệt Đối Chuẩn App Store',
    titleEn: 'App Store Privacy by Design',
    descVi:
      'Mỗi ứng dụng đều đi kèm Chính sách quyền riêng tư riêng, nhãn App Privacy rõ ràng, thanh toán minh bạch qua StoreKit 2 và hướng dẫn xóa dữ liệu trực tiếp theo Guideline 5.1.1 của Apple.',
    descEn:
      'Every release ships with a dedicated Privacy Policy, transparent App Privacy Nutrition Labels, native StoreKit 2 billing, and explicit data-deletion controls aligned with Apple Guidelines.',
  },
];

export const APP_FAQS = [
  {
    questionVi: 'Prime Faithful Limited có nhận lập trình ứng dụng thuê (outsource) không?',
    questionEn: 'Does Prime Faithful Limited accept client outsourcing projects?',
    answerVi:
      'Không. Prime Faithful Limited tập trung 100% nguồn lực kỹ thuật để nghiên cứu, thiết kế và phát hành các ứng dụng iOS thuộc sở hữu của công ty (như LensCraft AI, PulseNote, AuraFlow, VaultGuard và SwiftCast) trực tiếp tới người dùng toàn cầu qua Apple App Store.',
    answerEn:
      'No. Prime Faithful Limited focuses 100% of its engineering resources on building, publishing, and supporting our own proprietary iOS applications (LensCraft AI, PulseNote, AuraFlow, VaultGuard, and SwiftCast) on the Apple App Store.',
  },
  {
    questionVi: 'Làm thế nào để hủy gói gia hạn (Subscription) hoặc khôi phục giao dịch trên iOS?',
    questionEn: 'How do I cancel an App Store subscription or restore a purchase?',
    answerVi:
      'Mọi giao dịch thuê bao đều được xử lý an toàn qua Apple App Store. Để hủy gia hạn: mở Cài đặt (Settings) trên iPhone → nhấn vào tên Apple ID của bạn → Đăng ký (Subscriptions) → chọn ứng dụng tương ứng → Hủy đăng ký. Nếu đổi sang iPhone mới, hãy dùng nút "Khôi phục giao dịch (Restore Purchases)" ngay trong màn hình nâng cấp của app.',
    answerEn:
      'All subscriptions are billed securely through Apple. To cancel renewal: open iPhone Settings → tap your Apple ID → Subscriptions → select the app → Cancel Subscription. When switching iPhones, tap "Restore Purchases" inside the app’s Pro screen while signed into the same Apple ID.',
  },
  {
    questionVi: 'Dữ liệu tài liệu hoặc bản ghi âm trong các ứng dụng có bị gửi lên mạng không?',
    questionEn: 'Are my scanned documents, photos, or vault files uploaded to your servers?',
    answerVi:
      'Không. Các ứng dụng như VaultGuard hoạt động 100% ngoại tuyến. LensCraft AI và AuraFlow xử lý dữ liệu hoàn toàn trên chip Apple của thiết bị và chỉ đồng bộ qua hộp lưu trữ iCloud riêng tư thuộc tài khoản Apple của chính bạn nếu bạn bật tính năng đồng bộ.',
    answerEn:
      'No. Apps like VaultGuard operate 100% offline. LensCraft AI and AuraFlow process content locally on your Apple device and only sync through your own private Apple iCloud container if you enable sync.',
  },
  {
    questionVi: 'Tôi có thể yêu cầu xóa toàn bộ dữ liệu hoặc liên hệ bộ phận bảo mật (DPO) bằng cách nào?',
    questionEn: 'How can I request complete data deletion or contact your Privacy Officer?',
    answerVi:
      'Bạn có thể xóa dữ liệu ngay trong phần Cài đặt của từng ứng dụng (xem tab "Hướng dẫn xóa dữ liệu" ở mục Chính sách bảo mật) hoặc gửi yêu cầu trực tiếp tới privacy@primefaithful.com / biểu mẫu Hỗ trợ bên dưới. Chúng tôi xử lý mọi yêu cầu trong vòng 48 giờ làm việc.',
    answerEn:
      'You can erase data directly inside each app’s Settings menu (see the "Data Deletion Guide" tab in our Privacy Center) or contact privacy@primefaithful.com via the Support form below. Requests are fulfilled within 48 business hours.',
  },
];

export const STUDIO_CONTACT = {
  companyLegalVi: 'Prime Faithful Limited',
  companyLegalEn: 'Prime Faithful Limited',
  motto: 'Innovating The Future on iOS',
  supportEmail: 'support@primefaithful.com',
  privacyEmail: 'privacy@primefaithful.com',
  phone: '+84 377 440 190',
  addressVi: 'Khu vực Mỹ Đình, Quận Nam Từ Liêm, Hà Nội, Việt Nam',
  addressEn: 'My Dinh Tech District, Nam Tu Liem, Hanoi, Vietnam',
  hoursVi: 'Thứ 2 – Thứ 6 (08:30 – 18:00 GMT+7) · Tiếp nhận hỗ trợ App Store 24/7 qua Email',
  hoursEn: 'Mon – Fri (08:30 – 18:00 GMT+7) · 24/7 App Store Support via Email',
};
