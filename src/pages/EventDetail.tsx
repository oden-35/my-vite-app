import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { EventContext } from "../context/EventContext";

const EventDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, joinEvent } = useContext(EventContext);

  const event = events.find((e) => e.id === id);
  if (!event)
    return <p className="text-center mt-10 text-gray-500">イベントが見つかりません</p>;

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6 sm:py-10 max-w-3xl mx-auto">
      {/* 戻るボタン */}
      <button
        onClick={() => navigate(-1)}
        className="mb-4 px-3 py-1 bg-gray-300 hover:bg-gray-400 rounded-lg"
      >
        ← 戻る
      </button>

      {/* カード風デザイン */}
      <div className="bg-white shadow-xl rounded-xl p-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-green-700 mb-4">
          {event.title}
        </h1>

        {/* 基本情報 */}
        <div className="text-gray-700 text-sm sm:text-base space-y-2 mb-4 leading-relaxed">
          <p>📅 日付: {event.date}</p>
          <p>📍 場所: {event.location}</p>
          <p>✅ 参加人数: {event.participants}名</p>
        </div>

        {/* 説明 */}
        <div className="mb-6 text-gray-700 leading-relaxed">
          <h2 className="font-semibold mb-2">イベント説明</h2>
          <p>{event.description}</p>
        </div>

        {/* 参加ボタン */}
        <button
          onClick={() => joinEvent(event.id)}
          className="w-full sm:w-auto px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow transition"
        >
          参加する
        </button>
      </div>
    </div>
  );
};

export default EventDetail;
