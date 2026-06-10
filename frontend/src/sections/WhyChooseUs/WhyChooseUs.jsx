import React, { useEffect, useRef, useState } from "react";
import "./WhyChooseUs.css";

const REASONS = [
  {
    icon: "ti-shield-check",
    title: "Verified Listings",
    desc: "Every car goes through a 150-point inspection before it's listed. No surprises after purchase.",
    color: "green",
  },
  {
    icon: "ti-file-certificate",
    title: "Clear Ownership History",
    desc: "Full RC, insurance, and service records provided upfront. Know exactly what you're buying.",
    color: "blue",
  },
  {
    icon: "ti-currency-rupee",
    title: "Fair Market Pricing",
    desc: "Our AI-powered valuation engine benchmarks every listing against real market data so you never overpay.",
    color: "amber",
  },
  {
    icon: "ti-headset",
    title: "End-to-End Support",
    desc: "Dedicated relationship managers guide you from first inquiry to final key handover.",
    color: "purple",
  },
  {
    icon: "ti-refresh",
    title: "7-Day Return Policy",
    desc: "Not happy with your car? Return it within 7 days, no questions asked. Your peace of mind is our priority.",
    color: "red",
  },
  {
    icon: "ti-lock",
    title: "Secure Transactions",
    desc: "Payments held in escrow until both parties confirm. Zero risk of fraud for buyers and sellers.",
    color: "teal",
  },
];

const STATS = [
  { value: 12480, suffix: "+", label: "Cars Sold" },
  { value: 98, suffix: "%", label: "Buyer Satisfaction" },
  { value: 38, suffix: "", label: "Cities Active" },
  { value: 4.8, suffix: "★", label: "Average Rating" },
];

function useCountUp(target, duration = 1800, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const isDecimal = target % 1 !== 0;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = isDecimal
        ? parseFloat((eased * target).toFixed(1))
        : Math.floor(eased * target);
      setCount(current);
      if (progress < 1) requestAnimationFrame(step);
      else setCount(target);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

function StatItem({ value, suffix, label, trigger }) {
  const count = useCountUp(value, 1600, trigger);
  const display =
    value % 1 !== 0 ? count.toFixed(1) : count.toLocaleString("en-IN");
  return (
    <div className="wcu-stat">
      <span className="wcu-stat__value">
        {display}
        {suffix}
      </span>
      <span className="wcu-stat__label">{label}</span>
    </div>
  );
}

export default function WhyChooseUs() {
  const statsRef = useRef(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setTriggered(true);
      },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="wcu">
      <div className="wcu__container">
        <div className="wcu__header">
          <span className="wcu__eyebrow">Our Promise</span>
          <h2 className="wcu__title">
            Why Buyers & Sellers
            <br />
            Choose MotorLane
          </h2>
          <p className="wcu__sub">
            We built the marketplace we'd want to use ourselves — transparent,
            safe, and genuinely helpful from search to handover.
          </p>
        </div>

        <div className="wcu__grid">
          {REASONS.map((r) => (
            <div key={r.title} className={`wcu-card wcu-card--${r.color}`}>
              <div className="wcu-card__icon-wrap">
                <i className={`ti ${r.icon}`} aria-hidden="true" />
              </div>
              <div className="wcu-card__body">
                <h3 className="wcu-card__title">{r.title}</h3>
                <p className="wcu-card__desc">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="wcu__stats-band" ref={statsRef}>
          <div className="wcu__stats-inner">
            <div className="wcu__stats-label">
              <span className="wcu__stats-eyebrow">By the numbers</span>
              <p className="wcu__stats-tagline">
                Trusted by thousands of car buyers and sellers across India.
              </p>
            </div>
            <div className="wcu__stats-row">
              {STATS.map((s) => (
                <StatItem key={s.label} {...s} trigger={triggered} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
