import { useParams } from "react-router-dom";

export default function EventDetailpage() {
    const params=useParams();
  return (
    <>
      <h1>EventDetailPage</h1>
      <p>Event Id: {params.eventId}</p>
    </>
  );
}
