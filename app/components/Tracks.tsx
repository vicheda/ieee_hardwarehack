import { showTracks, tracks } from "../data/content";

export default function Tracks() {
  return (
    <section aria-labelledby="tracks-title" className="content-section tracks" id="tracks">
      <h2 className="section-title" id="tracks-title">
        tracks
      </h2>
      {showTracks ? (
        <ul className="tracks__list">
          {tracks.map((track) => (
            <li key={track.title}>
              <h3>{track.title}</h3>
              <p>{track.description}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="tracks__notice">Will be released at kick off...</p>
      )}
    </section>
  );
}
