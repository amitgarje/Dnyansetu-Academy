import React, { useEffect, useState, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

const API_BASE = 'http://localhost:8080/api';

function getImageSrc(url) {
  if (!url) return null;
  return url.startsWith('http') ? url : `${API_BASE.replace('/api', '')}${url}`;
}

const AdSlider = () => {
  const [ads, setAds] = useState([]);
  const [current, setCurrent] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    fetch(`${API_BASE}/public/advertisements`)
      .then(r => r.ok ? r.json() : [])
      .then(data => {
        // Filter out expired ads
        const now = new Date();
        const active = (data || []).filter(ad => {
          if (!ad.active) return false;
          if (ad.endDate && new Date(ad.endDate) < now) return false;
          if (ad.startDate && new Date(ad.startDate) > now) return false;
          return true;
        });
        setAds(active);
      })
      .catch(() => {});
  }, []);

  const next = useCallback(() => {
    setCurrent(c => (c + 1) % ads.length);
  }, [ads.length]);

  const prev = () => setCurrent(c => (c - 1 + ads.length) % ads.length);

  useEffect(() => {
    if (ads.length <= 1) return;
    timerRef.current = setInterval(next, 4500);
    return () => clearInterval(timerRef.current);
  }, [ads.length, next]);

  if (!ads.length) return null;

  const ad = ads[current];
  const imgSrc = getImageSrc(ad.imageUrl);

  const Wrapper = ad.redirectUrl ? 'a' : 'div';
  const wrapperProps = ad.redirectUrl
    ? { href: ad.redirectUrl, target: '_blank', rel: 'noreferrer' }
    : {};

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#0A2A5E] to-[#1a4080] py-3 sm:py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Wrapper
          {...wrapperProps}
          className="relative rounded-2xl overflow-hidden shadow-xl cursor-pointer group block"
          style={{ minHeight: '160px' }}
        >
          {/* Background image */}
          {imgSrc && (
            <div className="absolute inset-0">
              <img
                src={imgSrc}
                alt={ad.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0A2A5E]/80 to-transparent" />
            </div>
          )}

          {/* Content */}
          <div className="relative z-10 flex items-center justify-between p-6 sm:p-8 min-h-[160px]">
            <div className="max-w-xl">
              <h3 className="text-lg sm:text-2xl font-extrabold text-white leading-tight mb-2">
                {ad.title}
              </h3>
              {ad.redirectUrl && (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:text-amber-200 transition-colors">
                  Learn More <ExternalLink className="w-3 h-3" />
                </span>
              )}
            </div>
          </div>

          {/* Animated border */}
          <div className="absolute inset-0 rounded-2xl border-2 border-white/10 group-hover:border-amber-400/40 transition-colors duration-500 pointer-events-none" />
        </Wrapper>

        {/* Navigation */}
        {ads.length > 1 && (
          <div className="flex items-center justify-center gap-3 mt-3">
            <button
              onClick={prev}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {ads.map((_, i) => (
              <button
                key={i}
                onClick={() => { clearInterval(timerRef.current); setCurrent(i); }}
                className={`rounded-full transition-all duration-300 ${
                  i === current ? 'w-6 h-2 bg-amber-400' : 'w-2 h-2 bg-white/40 hover:bg-white/60'
                }`}
              />
            ))}
            <button
              onClick={() => { clearInterval(timerRef.current); next(); }}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default AdSlider;
