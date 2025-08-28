import React, { useState, useContext } from "react";
import { EventContext } from "../context/EventContext";
import { EventType } from "../types/EventType";
import { v4 as uuidv4 } from "uuid"; // ← ここを追加

type Props = {
  onClose?: () => void; // フォームを閉じる場合に使う
};

const EventForm: React.FC<Props> = ({ onClose }) => {
  const { addEvent } = useContext(EventContext);

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<EventType["category"]>("その他");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addEvent({
      id: uuidv4(), // UUIDでユニークIDを生成
      title,
      date,
      location,
      participants: 0,
      description,
      category,
    });

    // フォーム初期化
    setTitle("");
    setDate("");
    setLocation("");
    setDescription("");
    setCategory("その他");

    onClose?.(); // フォームを閉じる場合
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border rounded-lg p-4 mb-4 shadow max-w-md mx-auto"
    >
      <h2 className="text-lg font-bold mb-2">イベント作成（管理者用）</h2>

      <input
        type="text"
        placeholder="タイトル"
        value={title}
        onChange={e => setTitle(e.target.value)}
        className="border rounded px-3 py-1 w-full mb-2"
        required
      />

      <input
        type="date"
        value={date}
        onChange={e => setDate(e.target.value)}
        className="border rounded px-3 py-1 w-full mb-2"
        required
      />

      <input
        type="text"
        placeholder="場所"
        value={location}
        onChange={e => setLocation(e.target.value)}
        className="border rounded px-3 py-1 w-full mb-2"
        required
      />

      <textarea
        placeholder="説明"
        value={description}
        onChange={e => setDescription(e.target.value)}
        className="border rounded px-3 py-1 w-full mb-2"
        rows={3}
        required
      />

      <select
        value={category}
        onChange={e => setCategory(e.target.value as EventType["category"])}
        className="border rounded px-3 py-1 w-full mb-2"
      >
        <option>子ども向け</option>
        <option>高齢者向け</option>
        <option>趣味</option>
        <option>交流</option>
        <option>その他</option>
      </select>

      <button
        type="submit"
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        作成
      </button>
    </form>
  );
};

export default EventForm;

