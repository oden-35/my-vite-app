import React from "react";
import { EventType } from "../types/EventType";
import { useNavigate } from "react-router-dom";

type EventCardProps = {
  event: EventType;
  onClickDetail?: () => void;
  onClickJoin?: () => void;
};

const EventCard: React.FC<EventCardProps> = ({ event, onClickDetail, onClickJoin }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 flex flex-col justify-between min-h-[220px] hover:shadow-xl transition">
      {/* タイトル */}
      <h2 className="text-lg font-bold text-green-700 mb-3 line-clamp-1">
        {event.title}
      </h2>

      {/* 基本情報 */}
      <div className="text-sm text-gray-600 space-y-1 mb-4 leading-relaxed">
        <p>
          📅 <span className="font-medium">日付:</span> {event.date}
        </p>
        <p>
          📍 <span className="font-medium">場所:</span> {event.location}
        </p>
        <p>
          👥 <span className="font-medium">参加人数:</span> {event.participants}名
        </p>
      </div>

      {/* 説明（2行で省略表示） */}
      <p className="text-gray-500 text-sm mb-6 line-clamp-2 leading-relaxed">
        {event.description}
      </p>

      {/* ボタンエリア */}
      <div className="mt-auto flex gap-3">
        <button
          onClick={() =>
            onClickDetail ? onClickDetail() : navigate(`/event/${event.id}`)
          }
          className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 shadow-sm transition text-sm"
        >
          詳細を見る
        </button>
        <button
          onClick={onClickJoin}
          className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 shadow-sm transition text-sm"
        >
          参加する
        </button>
      </div>
    </div>
  );
};

export default EventCard;
