'use client';

import { useState } from 'react';

export default function FeedbackPage() {
  const search =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search)
      : null;

  const [name, setName] = useState(search?.get('name') || '');
  const [email, setEmail] = useState(search?.get('email') || '');
  const [allowContact, setAllowContact] = useState(false);

  const [experience, setExperience] = useState<number | null>(null);
  const [clarity, setClarity] = useState<number | null>(null);
  const [audio, setAudio] = useState<number | null>(null);

  const [emotionalImpact, setEmotionalImpact] = useState('');
  const [testimonial, setTestimonial] = useState('');
  const [consentToPublish, setConsentToPublish] = useState(false);

  // 💰 Pricing insight
  const [wtpRange, setWtpRange] = useState('');
  const [pricingReason, setPricingReason] = useState('');

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    setLoading(true);

    const res = await fetch('/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_name: name || null,
        user_email: email || null,
        allow_contact: allowContact,

        experience_rating: experience,
        clarity_rating: clarity,
        audio_helpfulness: audio,
        emotional_impact: emotionalImpact || null,

        testimonial: testimonial || null,
        consent_to_publish: consentToPublish,

        willingness_to_pay_range: wtpRange || null,
        pricing_reason: pricingReason || null,
      }),
    });

    setLoading(false);
    if (res.ok) setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-emerald-50 px-6">
        <div className="bg-white rounded-3xl shadow-xl max-w-md p-8 text-center">
          <h1 className="text-3xl font-serif text-slate-900 mb-3">
            Thank you 🌱
          </h1>
          <p className="text-slate-600">
            Your feedback helps shape this experience for others.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-rose-50 flex items-center justify-center px-6">
      <div className="bg-white rounded-3xl shadow-xl max-w-lg w-full p-8 space-y-6">
        <h1 className="text-3xl font-serif text-slate-900 text-center">
          Share your experience
        </h1>

        <p className="text-sm text-slate-600 text-center">
          This program is in early access. Your honest feedback truly matters.
        </p>

        {/* Identity */}
        <div className="space-y-3">
          <input
            placeholder="Your name (optional)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border"
          />
          <input
            placeholder="Email (optional)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border"
          />

          <label className="flex items-center gap-2 text-xs text-slate-600">
            <input
              type="checkbox"
              checked={allowContact}
              onChange={(e) => setAllowContact(e.target.checked)}
            />
            You may contact me for follow-up
          </label>
        </div>

        {/* Ratings */}
        <Rating label="Overall experience" value={experience} setValue={setExperience} />
        <Rating label="Clarity of guidance" value={clarity} setValue={setClarity} />
        <Rating label="Audio helpfulness" value={audio} setValue={setAudio} />

        {/* Reflection */}
        <textarea
          placeholder="Was there a moment that stayed with you?"
          value={emotionalImpact}
          onChange={(e) => setEmotionalImpact(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border min-h-[100px]"
        />

        {/* 💰 Willingness to pay */}
        <div className="space-y-2">
          <p className="text-sm text-slate-700">
            If this had been a paid program, which price range would feel reasonable?
          </p>
          <p className="text-xs text-slate-500">
            There is no obligation — this helps us design fair pricing.
          </p>

          <select
            value={wtpRange}
            onChange={(e) => setWtpRange(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border bg-white"
          >
            <option value="">Select an option (optional)</option>
            <option value="299-499">₹299 – ₹499</option>
            <option value="499-999">₹499 – ₹999</option>
            <option value="999-1999">₹999 – ₹1,999</option>
            <option value="1999-3999">₹1,999 – ₹3,999</option>
            <option value="pay_what_you_want">Pay what feels right</option>
            <option value="would_not_pay">I wouldn’t pay for this</option>
          </select>
        </div>

        {/* Why */}
        {wtpRange && wtpRange !== 'would_not_pay' && (
          <textarea
            placeholder="What would make this worth that amount for you?"
            value={pricingReason}
            onChange={(e) => setPricingReason(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border min-h-[80px]"
          />
        )}

        {/* Testimonial */}
        <textarea
          placeholder="Optional testimonial (you may choose to publish anonymously)"
          value={testimonial}
          onChange={(e) => setTestimonial(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border min-h-[80px]"
        />

        <label className="flex items-center gap-2 text-xs text-slate-600">
          <input
            type="checkbox"
            checked={consentToPublish}
            onChange={(e) => setConsentToPublish(e.target.checked)}
          />
          You may publish this testimonial
        </label>

        <button
          disabled={loading}
          onClick={handleSubmit}
          className="w-full py-3 rounded-xl bg-rose-500 text-white font-semibold hover:bg-rose-600 transition disabled:opacity-50"
        >
          {loading ? 'Submitting…' : 'Submit feedback'}
        </button>
      </div>
    </div>
  );
}

/* ⭐ Reusable rating component */
function Rating({
  label,
  value,
  setValue,
}: {
  label: string;
  value: number | null;
  setValue: (v: number) => void;
}) {
  return (
    <div>
      <p className="text-sm text-slate-700 mb-2">{label}</p>
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setValue(n)}
            className={`w-9 h-9 rounded-full border text-sm ${
              value === n
                ? 'bg-rose-500 text-white'
                : 'bg-white text-slate-700'
            }`}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}

