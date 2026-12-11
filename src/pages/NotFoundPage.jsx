import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="relative z-10 w-full min-h-[75vh] px-4 py-28 flex flex-col items-center justify-center text-center">
      <div className="max-w-lg w-full p-8 sm:p-12 rounded-[32px] glassy-card border border-slate-800/80">
        <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#00E5FF] mb-3">
          HTTP 404 • NOT FOUND
        </p>
        <h1 className="font-varino text-3xl sm:text-4xl alright-title-gradient uppercase mb-4">
          Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed mb-8">
          The page you are looking for does not exist on Zavyora Tech. Explore our engineering services or return to the homepage.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full glassy-btn-primary text-white font-semibold text-sm"
        >
          <ArrowLeft className="w-4 h-4 relative z-10" />
          <span className="relative z-10">Back to Homepage</span>
        </Link>
      </div>
    </section>
  );
}
