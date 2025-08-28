export type EventType = {
  id: string;
  title: string;
  date: string;
  location: string;
  participants: number;
  description: string;
  category: "子ども向け" | "高齢者向け" | "趣味" | "交流" | "その他";
};
