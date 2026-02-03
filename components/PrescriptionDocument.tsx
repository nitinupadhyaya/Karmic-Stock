export default function PrescriptionDocument({ name }: { name: string }) {
  return (
    <div className="pdf-page">
      {/* HEADER */}
      <header className="pdf-header">
        <h1>7-Day Emotional Reset</h1>
        <p className="subtitle">A guided recovery prescription</p>
      </header>

      {/* PERSONALIZATION */}
      <section className="pdf-card">
        <p className="label">Prepared for</p>
        <h2>{name}</h2>
      </section>

      {/* BODY */}
      <section className="pdf-section">
        <h3>Clinical Objective</h3>
        <p>
          Stabilize the nervous system, reduce emotional overwhelm,
          and restore cognitive clarity following acute relational stress.
        </p>
      </section>

      <section className="pdf-section">
        <h3>Daily Protocol</h3>
        <ul>
          <li>Morning — Grounding audio</li>
          <li>Afternoon — Cognitive reframing</li>
          <li>Evening — Emotional integration</li>
        </ul>
      </section>

      {/* FOOTER */}
      <footer className="pdf-footer">
        The Relationships Lab · Confidential · Not medical advice
      </footer>
    </div>
  );
}
