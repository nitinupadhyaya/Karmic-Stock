'use client';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';

export default function PaymentSuccess() {
  const router = useRouter();
  const params = useParams() as { id: string };

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-br from-emerald-50 to-indigo-50">
      <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full text-center border border-emerald-200">
        <div className="w-24 h-24 bg-emerald-100 rounded-3xl flex items-center justify-center mx-auto mb-8">
          <svg className="w-14 h-14 text-emerald-600" fill="none" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" d="M8 12l3 3 5-5"/>
          </svg>
        </div>
        
        <h1 className="text-3xl font-serif font-bold text-slate-900 mb-4">
          Thank You!
        </h1>
        
        <p className="text-xl text-slate-600 mb-8 leading-relaxed">
          Your full clarity report will arrive in your email within 48 hours. Make sure to check your spam folder as well.
        </p>

        <div className="space-y-3">
          <Link
            href="/"
            className="block w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white py-4 px-8 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
          >
            ← Return Home
          </Link>
          
          <Link
            href="/blog"
            className="block w-full bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white py-4 px-8 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
          >
            Explore our emotional clarity blogs →
          </Link>
        </div>
      </div>
    </div>
  );
}

