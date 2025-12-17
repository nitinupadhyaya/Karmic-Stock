'use client';

import { useState } from 'react';

export function ExplainThisForm() {
  const [submitting, setSubmitting] = useState(false);

  return (
    <form
      className="space-y-6"
      onSubmit={async (e) => {
        e.preventDefault();
        setSubmitting(true);

        const form = e.currentTarget as HTMLFormElement;

        const data = {
          recipient: (form.elements.namedItem('recipient') as HTMLInputElement).value,
          situation: (form.elements.namedItem('situation') as HTMLTextAreaElement).value,
          tone: (form.elements.namedItem('tone') as HTMLSelectElement).value,
          email: (form.elements.namedItem('email') as HTMLInputElement).value,
        };

        try {
          const res = await fetch('/api/explain-this', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
          });

          if (res.ok) {
            alert('Your request has been sent. You will be redirected to the homepage.');
            form.reset();

            setTimeout(() => {
            window.location.href = '/';
            }, 1500);
        }
        else {
            alert('Something went wrong. Please try again.');
          }
        } catch (err) {
          alert('Network error. Please try again later.');
        } finally {
          setSubmitting(false);
        }
      }}
    >
      <div>
        <label className="block text-sm font-medium text-slate-700">
          Who is this conversation with?
        </label>
        <input
          name="recipient"
          required
          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
          placeholder="Parent, Boss, HR, Family member"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">
          Briefly describe the situation
        </label>
        <textarea
          name="situation"
          required
          rows={5}
          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
          placeholder="A few lines are enough. You don’t need to explain everything."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">
          Preferred tone
        </label>
        <select
          name="tone"
          required
          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm"
        >
          <option value="">Select tone</option>
          <option value="Soft">Soft</option>
          <option value="Neutral">Neutral</option>
          <option value="Firm">Firm</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">
          Email for response
        </label>
        <input
          name="email"
          type="email"
          required
          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm"
        />
      </div>

      <button
        disabled={submitting}
        className="w-full mt-6 px-6 py-4 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold hover:from-rose-600 hover:to-pink-600 transition disabled:opacity-60"
      >
        {submitting ? 'Submitting…' : 'Submit request'}
      </button>
    </form>
  );
}
