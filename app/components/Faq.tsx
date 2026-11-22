import { faq } from "../data/content";

export default function Faq() {
  return (
    <section aria-labelledby="faq-title" className="content-section faq" id="faq">
      <h2 className="section-title" id="faq-title">
        faq
      </h2>
      <div className="faq__list">
        {faq.map((item) => (
          <details className="faq__item" key={item.q}>
            <summary>
              <span aria-hidden="true" className="faq__chevron" />
              <span>{item.q}</span>
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
