// app/prescription/page.tsx
import Image from 'next/image';
import './pdf.css';

type PrescriptionParams = {
  name?: string;
  startDate?: string; // ISO date: yyyy-mm-dd
};


export default function PrescriptionPdfPage({
  searchParams,
}: {
  searchParams: PrescriptionParams;
}) {
  const name = searchParams.name ?? 'Friend';
  const startDateStr = searchParams.startDate;

  // Helper: given day index (1–7), return formatted date or null
  const getDayLabel = (dayIndex: number) => {
    if (!startDateStr) return null;
    const base = new Date(startDateStr);
    if (Number.isNaN(base.getTime())) return null;
    base.setDate(base.getDate() + (dayIndex - 1));
    return base.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };


  return (
    <div className="pdf-root">
      {/* COVER */}
      <section className="cover">
        <div>
          <Image
            src="/RelationshipsLabLogo.png"
            alt="The Relationships Lab"
            width={120}
            height={40}
            className="logo"
          />
          <h1>7-Day Emotional Makeover</h1>
          <p className="subtitle">A guided recovery prescription</p>

          <div className="prepared">
            <p className="label">Prepared for</p>
            <p className="name">{name}</p>
          </div>

          {startDateStr && (
            <p className="cover-note">
              Protocol start date:{' '}
              {getDayLabel(1)}
            </p>
          )}

          {!startDateStr && (
            <p className="cover-note">
              This is a short-term stabilisation and clarity protocol designed
              for moments of emotional disruption following relationship loss.
            </p>
          )}
        </div>

        <p className="footer-note">
          The Relationships Lab · Confidential · Not medical advice
        </p>
      </section>

      {/* HOW CLARITY IS RESTORED */}
      <section>
        <h2 className="text-rose-700">How clarity is restored</h2>

        <p>
          Emotional pain does not resolve through force or reasoning alone.
          It settles when the nervous system feels safe,
          the mind regains perspective,
          and meaning is re-established gently.
        </p>

        <ul className="flow">
          <li><span className="dot" /> Emotional overwhelm</li>
          <li><span className="dot" /> Nervous system grounding</li>
          <li><span className="dot" /> Cognitive reframing</li>
          <li><span className="dot" /> Language & meaning</li>
          <li><span className="dot" /> Actionable clarity</li>
        </ul>

        <p>
          This sequence mirrors both modern psychology
          and the Gita's insight that clarity arises
          when action follows steadiness — not emotion.
        </p>
      </section>

      {/* DAY 1 */}
      <section>
        <Day
          index={1}
          dateLabel={getDayLabel(1)}
          title="Day 1 — Stabilising the System"
          body={[
            'Right now, your nervous system is responding as if there is danger. This is not weakness — it is biology.',
            'Today is about safety, not understanding. We reduce intensity before meaning.'
          ]}
          morning="Grounding audio to settle breath, posture, and internal alarm signals."
          afternoon="A brief cognitive pause — learning to notice thoughts without engaging them."
          evening="Gentle emotional integration so the day can close without suppression."
          wisdom="Yoga is skill in action — but skill begins with steadiness. (Bhagavad Gita 2.50)"
        />
      </section>

      {/* DAY 2 */}
      <section>
        <Day
          index={2}
          dateLabel={getDayLabel(2)}
          title="Day 2 — Reducing Emotional Reactivity"
          body={[
            'Strong emotions are signals, not instructions.',
            'Today we help the mind create space between feeling and response.'
          ]}
          morning="Breath-led regulation to reduce sympathetic nervous system activation."
          afternoon="Simple reframing: identifying what is happening versus what is feared."
          evening="Allowing emotions to pass without story-building."
          wisdom="One who is not disturbed by sorrow and does not chase pleasure is fit for clarity. (Gita 2.56)"
        />
      </section>

      {/* DAY 3 */}
      <section>
        <Day
          index={3}
          dateLabel={getDayLabel(3)}
          title="Day 3 — Restoring Perspective"
          body={[
            'Heartbreak narrows attention.',
            'Today we widen the mental field so the situation can be seen in proportion.'
          ]}
          morning="Orientation practice — grounding attention in the present moment."
          afternoon="Cognitive expansion: separating identity from circumstance."
          evening="Reflection without judgment or self-blame."
          wisdom="You have authority over action, not over outcomes. (Gita 2.47)"
        />
      </section>

      {/* DAY 4 */}
      <section>
        <Day
          index={4}
          dateLabel={getDayLabel(4)}
          title="Day 4 — Reclaiming Inner Agency"
          body={[
            'Loss often creates helplessness.',
            'Today we gently reintroduce choice and agency.'
          ]}
          morning="Body-based confidence reset."
          afternoon="Identifying one controllable domain — thought, word, or action."
          evening="Integrating self-trust without urgency."
          wisdom="Lift yourself by yourself; do not let yourself fall. (Gita 6.5)"
        />
      </section>

      {/* DAY 5 */}
      <section>
        <Day
          index={5}
          dateLabel={getDayLabel(5)}
          title="Day 5 — Language & Meaning"
          body={[
            'Unprocessed emotion often becomes confused language.',
            'Today we restore clarity in how experience is named.'
          ]}
          morning="Settling before expression."
          afternoon="Reframing the story without denial or distortion."
          evening="Preparing calm, respectful internal dialogue."
          wisdom="Speech that is truthful, kind, and beneficial sustains harmony. (Gita 17.15)"
        />
      </section>

      {/* DAY 6 */}
      <section>
        <Day
          index={6}
          dateLabel={getDayLabel(6)}
          title="Day 6 — Forward Orientation"
          body={[
            'Healing does not mean forgetting.',
            'It means orienting life forward without carrying excess weight.'
          ]}
          morning="Stability practice to anchor the day."
          afternoon="Clarifying next right action — small and realistic."
          evening="Letting the day conclude without emotional residue."
          wisdom="Act with steadiness, abandoning attachment to results. (Gita 2.48)"
        />
      </section>

      {/* DAY 7 */}
      <section>
        <Day
          index={7}
          dateLabel={getDayLabel(7)}
          title="Day 7 — Integration & Continuity"
          body={[
            'Today is not an ending — it is a handover.',
            'You are now steadier than when you began.'
          ]}
          morning="Reinforcing inner calm."
          afternoon="Reviewing insights without rumination."
          evening="Closing reflection and continuity guidance."
          wisdom="From clarity comes peace. (Gita 2.65)"
        />
      </section>

      {/* CLOSING */}
      <section>
        <h2>After the 7 days</h2>
        <p>
          You may notice emotional intensity has reduced,
          thinking has slowed,
          and responses feel less reactive.
        </p>

        <p>
          This does not mean the journey is complete —
          only that the ground beneath you is steadier.
        </p>

        <p className="footer-note">
          You may repeat grounding practices as needed.
          If distress persists, professional support is encouraged.
        </p>
      </section>
    </div>
  );
}

/* --- Helper component --- */
/* --- Helper component --- */
function Day({
  index,
  dateLabel,
  title,
  body,
  morning,
  afternoon,
  evening,
  wisdom,
}: {
  index: number;
  dateLabel: string | null;
  title: string;
  body: string[];
  morning: string;
  afternoon: string;
  evening: string;
  wisdom: string;
}) {
  return (
    <>
      <h2>{title}
         {dateLabel ? ` · ${dateLabel}` : ''}
      </h2>

      {body.map((p, i) => (
        <p key={i}>{p}</p>
      ))}

      <h3>Daily protocol</h3>

      <div className="protocol-grid">
        <div className="protocol-box">
          <p><strong>Morning:</strong> {morning}</p>
        </div>
        <div className="protocol-box">
          <p><strong>Afternoon:</strong> {afternoon}</p>
        </div>
        <div className="protocol-box">
          <p><strong>Evening:</strong> {evening}</p>
        </div>
      </div>

      <p className="wisdom">"{wisdom}"</p>

      <p className="footer-note">
        The Relationships Lab · Educational support
      </p>
    </>
  );
}


