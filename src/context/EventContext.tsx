import { createContext, useState, ReactNode } from "react";
import { EventType } from "../types/EventType";
import { v4 as uuidv4 } from "uuid";

type EventContextType = {
  events: EventType[];
  addEvent: (event: EventType) => void;
  joinedEvents: string[];          // 参加済みイベントID
  joinEvent: (id: string) => void; // 参加する
  leaveEvent: (id: string) => void; // 参加キャンセル
};

export const EventContext = createContext<EventContextType>({
  events: [],
  addEvent: () => {},
  joinedEvents: [],
  joinEvent: () => {},
  leaveEvent: () => {},
});

export const EventProvider = ({ children }: { children: ReactNode }) => {
  const [events, setEvents] = useState<EventType[]>([
    {
      id: "1",
      title: "地域夏祭り 2025",
      date: "2025-08-30",
      location: "中央公民館",
      participants: 12,
      description: "地域の夏祭り。屋台やワークショップあり。誰でも参加OK",
      category: "交流",
    },
    {
      id: "2",
      title: "子ども向けワークショップ",
      date: "2025-08-31",
      location: "図書館ホール",
      participants: 5,
      description: "小学生向けの科学工作体験",
      category: "子ども向け",
    },
  ]);

  const [joinedEvents, setJoinedEvents] = useState<string[]>([]);

  // 新しいイベントを追加（管理者用）
  const addEvent = (event: EventType) => {
    setEvents([...events, { ...event, id: uuidv4() }]);
  };

  // イベントに参加
  const joinEvent = (id: string) => {
    if (!joinedEvents.includes(id)) {
      setJoinedEvents([...joinedEvents, id]);
      setEvents(events.map(e =>
        e.id === id ? { ...e, participants: e.participants + 1 } : e
      ));
    }
  };

  // イベント参加キャンセル
  const leaveEvent = (id: string) => {
    if (joinedEvents.includes(id)) {
      setJoinedEvents(joinedEvents.filter(eid => eid !== id));
      setEvents(events.map(e =>
        e.id === id && e.participants > 0
          ? { ...e, participants: e.participants - 1 }
          : e
      ));
    }
  };

  return (
    <EventContext.Provider value={{ events, addEvent, joinedEvents, joinEvent, leaveEvent }}>
      {children}
    </EventContext.Provider>
  );
};
