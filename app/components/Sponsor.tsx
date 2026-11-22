import Image from "next/image";
import hull from "../assets/hull.png";
import schneider from "../assets/schneider.png";

export default function Sponsor() {
  return (
    <section
      aria-labelledby="sponsors-title"
      className="content-section sponsors"
      id="sponsors"
    >
      <h2 className="section-title" id="sponsors-title">
        sponsors
      </h2>
      <div className="sponsors__logos">
        <Image alt="Schneider Electric" src={schneider} />
        <Image alt="Hull Tactical Funds" src={hull} />
      </div>
    </section>
  );
}
