// Nơi duy nhất khai báo route tĩnh (Home, About...) dùng cho nav.
// Đổi tên file trong src/pages/ thì chỉ cần sửa href ở đây,
// không phải lục tìm trong từng component.
import { withBase } from './consts';

export const NAV_LINKS = [
  { href: withBase('blog'), label: 'Bài viết' },
  { href: withBase('about'), label: 'Giới thiệu' },
];
