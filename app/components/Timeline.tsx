import { timeline } from "../data/content";

export default function Timeline() {
  return (
    <section
      aria-labelledby="timeline-title"
      className="content-section timeline"
      id="timeline"
    >
      <h2 className="section-title" id="timeline-title">
        timeline
      </h2>
      <p className="timeline__notice">
        Times are subjected to change.
      </p>
      <div className="timeline__days">
        {timeline.map((day) => (
          <section
            aria-labelledby={`timeline-${day.day.replaceAll(" ", "-")}`}
            className="timeline__day"
            key={day.day}
          >
            <h3 id={`timeline-${day.day.replaceAll(" ", "-")}`}>{day.day}</h3>
            <table aria-label={`${day.day} schedule`} className="timeline__table">
              <tbody>
                {day.events.map((event) => (
                  <tr key={`${event.time}-${event.activity}`}>
                    <th className="timeline__time" scope="row">
                      {event.time || "\u00a0"}
                    </th>
                    <td>
                      <span>{event.activity}</span>
                      {event.note && (
                        <span className="timeline__note">{event.note}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ))}
      </div>
    </section>
  );
}
