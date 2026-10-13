// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'Đấu Kiếm Trung Cổ';
export const SITE_DESCRIPTION = 'Tổng hợp các bài viết chia sẻ về HEMA - Historical European Martial Arts bằng tiếng Việt.';

// Đảm bảo BASE_URL luôn có trailing slash ('/daukiemtrungco/' hoặc '/')
export const BASE_URL = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

// Helper gắn base path cho URL trang và tài nguyên static
export function withBase(path: string = ''): string {
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  const cleanPath = path.replace(/^\//, '');
  return `${BASE_URL}${cleanPath}`;
}

