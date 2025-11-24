const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

/**
 * Lấy tất cả thị trường từ backend
 */
export const fetchMarkets = async () => {
  try {
    const res = await fetch(`${API_URL}/markets`);
    if (!res.ok) {
      throw new Error('Lỗi khi gọi API markets');
    }
    return await res.json();
  } catch (error) {
    console.error(error);
    return []; // Trả về mảng rỗng nếu có lỗi
  }
};
 
export const postUserSettings = async (address: string) => {
  try {
    const res = await fetch(`${API_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    if (!res.ok) {
      throw new Error('Lỗi khi gọi API users');
    }
    return await res.json();
  } catch (error) {
    console.error(error);
    return {}; // Trả về đối tượng rỗng nếu có lỗi
  }
};