export type Market = {
  title: string;
  category: string;
  yes: number;
  no: number;
  volume: string;
  endsIn: string;
};

// Giữ tên cũ để hạn chế thay đổi ở components nếu cần
export type MarketCardProps = Market;