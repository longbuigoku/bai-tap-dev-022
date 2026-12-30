export interface ShowcaseCardMetric {
  label: string;
  value: string;
}

export interface ShowcaseCardItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  summary: string;
  description: string;
  accent: string;
  metrics: ShowcaseCardMetric[];
  specs: string[];
}

export const SHOWCASE_CARDS: ShowcaseCardItem[] = [
  {
    id: 'spring-physics',
    badge: 'Physics',
    title: 'Spring Physics Card',
    subtitle: 'Stiffness 360 · Damping 28',
    summary: 'Chuyển động đàn hồi mượt mà trên GPU compositor với transform & opacity.',
    description:
      'Thẻ sử dụng cấu hình spring vật lý thay vì easing tuyến tính giúp cảm giác chuyển động tự nhiên khi xuất hiện, nổi lên lúc hover và phản hồi tức thì khi nhấn giữ.',
    accent: '#38bdf8',
    metrics: [
      { label: 'Stiffness', value: '360' },
      { label: 'Damping', value: '28' },
      { label: 'Mass', value: '0.9' },
    ],
    specs: [
      'Chỉ animate thuộc tính GPU-composited (transform, opacity) để duy trì 60fps.',
      'Stagger entrance nhẹ (60ms/card) giúp mắt dễ theo dõi bố cục.',
      'Tự động chuyển sang fade nhanh 120ms khi bật reduced-motion.',
    ],
  },
  {
    id: 'tactile-gestures',
    badge: 'Gesture',
    title: 'Hover & Tap Gestures',
    subtitle: '3D Tilt ±5° · Radial Spotlight',
    summary: 'Tương tác hover nâng thẻ, nhấn tap đàn hồi và ánh sáng bám theo con trỏ.',
    description:
      'Các thao tác rê chuột và chạm đều được tách biệt rõ ràng giữa nút Favorite và nút mở Modal. Độ nghiêng 3D và vùng sáng spotlight dùng motion values để không gây re-render dư thừa.',
    accent: '#a78bfa',
    metrics: [
      { label: 'Hover Lift', value: '-6px' },
      { label: 'Tap Scale', value: '0.98×' },
      { label: 'Tilt Clamp', value: '±5°' },
    ],
    specs: [
      'whileHover và whileTap có cấu hình riêng cho Full và Reduced motion.',
      'useMotionValue + useSpring cho 3D tilt mượt, tự reset khi rời chuột.',
      'Giữ viền và nền phản hồi rõ ràng khi tắt chuyển động không gian.',
    ],
  },
  {
    id: 'modal-choreography',
    badge: 'Modal',
    title: 'Modal Choreography',
    subtitle: 'AnimatePresence · Exit Safe',
    summary: 'Overlay mờ dần và dialog trượt nhẹ với quản lý focus và phím Escape.',
    description:
      'Modal phối hợp đồng bộ giữa lớp nền (backdrop) và hộp thoại bằng AnimatePresence, bảo đảm hoạt ảnh đóng hoàn tất trước khi unmount khỏi DOM.',
    accent: '#34d399',
    metrics: [
      { label: 'Enter', value: 'Spring' },
      { label: 'Exit', value: '160ms' },
      { label: 'Dismiss', value: 'Esc / Click' },
    ],
    specs: [
      'Đóng bằng nút Close, click ra backdrop hoặc nhấn phím Escape.',
      'Tự động focus nút Close khi mở và trả focus về nút kích hoạt khi đóng.',
      'Khóa scroll của trang nền khi modal đang mở và khôi phục sạch sẽ.',
    ],
  },
  {
    id: 'reduced-motion-a11y',
    badge: 'A11y',
    title: 'Reduced Motion Ready',
    subtitle: 'prefers-reduced-motion: reduce',
    summary: 'Tôn trọng cài đặt hệ điều hành và hỗ trợ chuyển đổi chế độ ngay trên UI.',
    description:
      'Ứng dụng lắng nghe trực tiếp media query của OS theo thời gian thực, kết hợp MotionConfig, biến thể fade-only và CSS @media (prefers-reduced-motion: reduce) để bảo vệ người dùng nhạy cảm với chuyển động.',
    accent: '#fbbf24',
    metrics: [
      { label: 'OS Query', value: 'Live' },
      { label: 'Override', value: '3 Modes' },
      { label: 'Fallback', value: 'Fade 0.12s' },
    ],
    specs: [
      'Mặc định dùng chế độ System để bám sát prefers-reduced-motion của thiết bị.',
      'Bộ chuyển System / Full / Reduced giúp kiểm thử trực quan ngay lập tức.',
      'Kết hợp bảo vệ ở cả 3 lớp: MotionConfig, Variants và CSS media query.',
    ],
  },
];
