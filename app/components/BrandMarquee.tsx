/** Brands MP&E supplies. Shown on the home page as moving rows of names. */
export const brands = [
  "Teco", "Eledelta", "CMG", "Electrim", "Elprom", "ABB", "Siemens", "Elektra", "Bavario", "Hugemac",
  "MEG", "Pei Gong", "Motovario", "Varvel", "Nord", "Sumitomo", "SEW", "Toyo", "Torks",
  "Electra", "Lowara", "DAB", "Pedrollo", "BG Reich", "Maro", "Shimge",
  "FAG", "NTN", "FYH", "SKF", "KOYO", "ASAHI", "Timken",
];

const ROWS = 3;

export function BrandMarquee() {
  // Deal the names into rows so each row mixes motors, reducers, pumps and bearings.
  const rows = Array.from({ length: ROWS }, (_, row) => brands.filter((_, index) => index % ROWS === row));

  return (
    <section className="section brand-marquee-section" aria-labelledby="brands-title">
      <div className="section-heading" data-reveal="up">
        <p className="eyebrow light"><span /> OUR BRANDS</p>
        <h2 id="brands-title">
          Brands we<br />
          <em>supply.</em>
        </h2>
      </div>

      <ul className="sr-only">
        {brands.map((name) => <li key={name}>{name}</li>)}
      </ul>

      <div className="brand-marquee" aria-hidden="true" data-reveal="fade" data-reveal-delay="1">
        {rows.map((row, index) => (
          <div className={`brand-row brand-row-${index + 1}`} key={index}>
            {/* Two copies side by side: the track slides by one copy, so the loop has no seam. */}
            <div className="brand-track">
              {[0, 1].map((copy) => (
                <div className="brand-set" key={copy}>
                  {row.map((name) => <span key={name}>{name}</span>)}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
