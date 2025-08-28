import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { EventContext } from "../context/EventContext";
import EventCard from "../components/EventCard";

const Home: React.FC = () => {
  const { events, joinEvent } = useContext(EventContext);
  const navigate = useNavigate();

  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("全カテゴリ");

  // キーワード・カテゴリでフィルタリング
  const filteredEvents = events.filter((event) => {
    const matchesKeyword =
      event.title.toLowerCase().includes(keyword.toLowerCase()) ||
      event.description.toLowerCase().includes(keyword.toLowerCase());
    const matchesCategory =
      category === "全カテゴリ" || event.category === category;
    return matchesKeyword && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ヘッダー */}
      <header className="bg-white shadow p-4 sm:p-6 mb-6 sm:mb-8">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0">
          <h1 className="text-xl sm:text-2xl font-bold text-green-700 text-center sm:text-left">
            地域コミュニティイベント管理
          </h1>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => navigate("/create-event")}
              className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg shadow transition"
            >
              イベント作成
            </button>
            <button
              onClick={() => navigate("/mypage")}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow transition"
            >
              マイページ
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 pb-10">
        {/* 検索・カテゴリフィルター */}
        <div className="mb-6 sm:mb-10 bg-white shadow p-4 rounded-lg flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="キーワード検索"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="border rounded-lg px-3 py-2 flex-1 focus:outline-none focus:ring-2 focus:ring-green-300"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-300"
          >
            <option>全カテゴリ</option>
            <option>子ども向け</option>
            <option>高齢者向け</option>
            <option>趣味</option>
            <option>交流</option>
          </select>
        </div>

        {/* イベントカード一覧（フィルター済み） */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onClickDetail={() => navigate(`/event/${event.id}`)}
              onClickJoin={() => joinEvent(event.id)}
            />
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <p className="text-gray-500 text-center mt-6">
            該当するイベントはありません
          </p>
        )}
      </main>
    </div>
  );
};

export default Home;

