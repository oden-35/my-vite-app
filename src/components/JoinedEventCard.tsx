import React from "react";
import { EventType } from "../types/EventType";

type Props = {
  event: EventType;
  onCancel: () => void;
};

const JoinedEventCard: React.FC<Props> = ({ event, onCancel }) => {
  return (
    <div className="border rounded-lg p-4 mb-4 shadow">
      <h3 className="text-lg font-bold">{event.title}</h3>
      <p>{event.date} / {event.location}</p>
      <button
        onClick={onCancel}
        className="mt-2 px-3 py-1 bg-red-500 text-white rounded"
      >
        参加キャンセル
      </button>
    </div>
  );
};

export default JoinedEventCard;

