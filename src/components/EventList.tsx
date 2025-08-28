import React, { useContext } from "react";
import { EventContext } from "../context/EventContext";
import EventCard from "./EventCard";
import type { EventType } from "../types/EventType";

type Props = {
  events: EventType[];
};

const EventList: React.FC<Props> = ({ events }) => {
  const { joinEvent } = useContext(EventContext);

  if (events.length === 0) {
    return (
      <p className="text-gray-500 text-center mt-6">
        該当するイベントはありません
      </p>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          onClickJoin={() => joinEvent(event.id)}
        />
      ))}
    </div>
  );
};

export default EventList;

