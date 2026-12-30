# Bài tập Dev 022 - 01: Animated Card & Modal

Project Vite + React + TypeScript sử dụng `motion/react` để minh họa:

- **Animate mượt cho Card & Modal**: Sử dụng spring physics (`stiffness`, `damping`, `mass`), chỉ animate các thuộc tính GPU-composited (`transform`, `opacity`) và phối hợp exit transition bằng `AnimatePresence`.
- **Gesture (Hover / Tap)**: Thẻ và nút hỗ trợ `whileHover`, `whileTap`, cùng hiệu ứng nghiêng 3D nhẹ (`±5°`) và radial spotlight bám theo con trỏ chuột trên desktop.
- **Tôn trọng `prefers-reduced-motion`**:
  - Lắng nghe `window.matchMedia('(prefers-reduced-motion: reduce)')` theo thời gian thực.
  - Kết hợp bảo vệ ở 3 lớp: `<MotionConfig reducedMotion={...}>`, biến thể fade-only (không dịch chuyển/scale/tilt) và CSS `@media (prefers-reduced-motion: reduce)`.
  - Tích hợp bộ chuyển chế độ **System / Full / Reduced** ngay trên giao diện để kiểm thử nhanh.
- **Accessibility**: Hỗ trợ `role="dialog"`, `aria-modal="true"`, đóng bằng nút Close / click backdrop / phím `Escape`, khóa scroll nền khi mở modal và trả focus về nút kích hoạt khi đóng.

## Cách chạy

```bash
npm install
npm run dev
```

## Kiểm thử & Build

```bash
npm run typecheck
npm test
npm run build
```
