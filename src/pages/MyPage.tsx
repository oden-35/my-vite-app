import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { EventContext } from "../context/EventContext";
import EventCard from "../components/EventCard";

const MyPage: React.FC = () => {
  const { events, joinedEvents, leaveEvent } = useContext(EventContext);
  const navigate = useNavigate();
  const [showPast, setShowPast] = useState(false);

  // 参加予定イベント
  const joined = events.filter((e) => joinedEvents.includes(e.id));

  // 過去イベント
  const past = events.filter((e) => new Date(e.date) < new Date());

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6 max-w-5xl mx-auto">
      <button
        onClick={() => navigate("/")}
        className="mb-4 px-3 py-1 bg-gray-300 hover:bg-gray-400 rounded-lg"
      >
        ← ホームへ
      </button>

      <h1 className="text-2xl sm:text-3xl font-bold text-green-700 mb-6">マイページ</h1>

      {/* 参加予定イベント */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-4">参加予定イベント</h2>
        {joined.length === 0 ? (
          <p>参加予定のイベントはありません</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {joined.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onClickDetail={() => navigate(`/event/${event.id}`)}
                onClickJoin={() => leaveEvent(event.id)} // 参加キャンセル
              />
            ))}
          </div>
        )}
      </div>

      {/* 過去イベント */}
      <div>
        <button
          onClick={() => setShowPast(!showPast)}
          className="mb-4 px-3 py-1 bg-gray-300 hover:bg-gray-400 rounded-lg"
        >
          過去イベント {showPast ? "▲" : "▼"}
        </button>

        {showPast && past.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {past.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onClickDetail={() => navigate(`/event/${event.id}`)}
              />
            ))}
          </div>
        )}

        {showPast && past.length === 0 && (
          <p className="text-gray-500">過去のイベントはありません</p>
        )}
      </div>
    </div>
  );
};

export default MyPage;


