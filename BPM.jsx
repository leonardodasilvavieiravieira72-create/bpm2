import { useState, useEffect, useRef } from "react";

/* ─── GLOBAL STYLES ─────────────────────────────────────────── */
const G = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:wght@300;400;500;600;700&family=Barlow:wght@300;400;500&display=swap');

    :root {
      --red: #E8000D;
      --red-dim: #9a0009;
      --white: #F5F5F0;
      --black: #0A0A0A;
      --gray: #1A1A1A;
      --gray2: #2A2A2A;
      --border: rgba(232,0,13,0.25);
    }

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    html { scroll-behavior: smooth; }

    body {
      background: var(--black);
      color: var(--white);
      font-family: 'Barlow', sans-serif;
      overflow-x: hidden;
      cursor: default;
    }

    ::selection { background: var(--red); color: var(--white); }

    /* scrollbar */
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: var(--black); }
    ::-webkit-scrollbar-thumb { background: var(--red); border-radius: 2px; }

    /* typography */
    .font-display { font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.04em; }
    .font-cond { font-family: 'Barlow Condensed', sans-serif; }

    /* noise overlay */
    body::before {
      content: '';
      position: fixed;
      inset: 0;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
      pointer-events: none;
      z-index: 9999;
      opacity: 0.4;
    }

    /* fade-in animation */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(32px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    @keyframes glitch {
      0%,100% { clip-path: inset(0 0 100% 0); transform: translateX(0); }
      10% { clip-path: inset(10% 0 80% 0); transform: translateX(-4px); }
      30% { clip-path: inset(40% 0 40% 0); transform: translateX(4px); }
      50% { clip-path: inset(70% 0 10% 0); transform: translateX(-2px); }
      70% { clip-path: inset(30% 0 60% 0); transform: translateX(3px); }
      90% { clip-path: inset(60% 0 20% 0); transform: translateX(-3px); }
    }
    @keyframes scanline {
      0% { top: -10%; }
      100% { top: 110%; }
    }
    @keyframes pulse-red {
      0%,100% { box-shadow: 0 0 0 0 rgba(232,0,13,0.4); }
      50% { box-shadow: 0 0 0 12px rgba(232,0,13,0); }
    }
    @keyframes marquee {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
    @keyframes spin-slow {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    @keyframes float {
      0%,100% { transform: translateY(0px); }
      50% { transform: translateY(-8px); }
    }

    .animate-fadeUp { animation: fadeUp 0.7s ease forwards; }
    .animate-fadeIn { animation: fadeIn 0.5s ease forwards; }

    /* visible when in viewport */
    .reveal { opacity: 0; transform: translateY(40px); transition: opacity 0.7s ease, transform 0.7s ease; }
    .reveal.visible { opacity: 1; transform: translateY(0); }
    .reveal-delay-1 { transition-delay: 0.1s; }
    .reveal-delay-2 { transition-delay: 0.2s; }
    .reveal-delay-3 { transition-delay: 0.3s; }
    .reveal-delay-4 { transition-delay: 0.4s; }

    /* navbar */
    .navbar {
      position: fixed;
      top: 0; left: 0; right: 0;
      z-index: 1000;
      transition: background 0.4s, border-color 0.4s, backdrop-filter 0.4s;
    }
    .navbar.scrolled {
      background: rgba(10,10,10,0.92);
      border-bottom: 1px solid var(--border);
      backdrop-filter: blur(20px);
    }

    /* hero */
    .hero-title {
      font-size: clamp(80px, 18vw, 220px);
      line-height: 0.85;
      font-family: 'Bebas Neue', sans-serif;
      letter-spacing: 0.02em;
    }
    .hero-sub {
      font-size: clamp(12px, 2vw, 15px);
      letter-spacing: 0.35em;
      text-transform: uppercase;
      font-family: 'Barlow Condensed', sans-serif;
      font-weight: 300;
    }

    /* marquee */
    .marquee-wrap {
      overflow: hidden;
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
      background: var(--gray);
      padding: 14px 0;
    }
    .marquee-inner {
      display: flex;
      gap: 0;
      white-space: nowrap;
      animation: marquee 18s linear infinite;
      width: max-content;
    }
    .marquee-item {
      font-family: 'Barlow Condensed', sans-serif;
      font-weight: 600;
      font-size: 13px;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      color: var(--white);
      padding: 0 40px;
    }
    .marquee-dot {
      color: var(--red);
      font-size: 18px;
      vertical-align: middle;
    }

    /* product card */
    .product-card {
      position: relative;
      background: var(--gray);
      border: 1px solid transparent;
      border-radius: 2px;
      overflow: hidden;
      cursor: pointer;
      transition: border-color 0.3s, transform 0.3s;
    }
    .product-card:hover {
      border-color: var(--red);
      transform: translateY(-4px);
    }
    .product-card .img-wrap {
      position: relative;
      overflow: hidden;
      aspect-ratio: 3/4;
      background: var(--gray2);
    }
    .product-card .img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
    }
    .product-card:hover .img-wrap img {
      transform: scale(1.06);
    }
    .product-card .overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(10,10,10,0.85) 0%, transparent 50%);
      opacity: 0;
      transition: opacity 0.3s;
      display: flex;
      align-items: flex-end;
      padding: 20px;
    }
    .product-card:hover .overlay { opacity: 1; }
    .product-card .badge {
      position: absolute;
      top: 12px; left: 12px;
      background: var(--red);
      color: var(--white);
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      padding: 4px 10px;
    }
    .add-btn {
      width: 100%;
      background: var(--red);
      color: var(--white);
      font-family: 'Barlow Condensed', sans-serif;
      font-weight: 700;
      font-size: 12px;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      border: none;
      padding: 10px;
      cursor: pointer;
      transition: background 0.2s;
    }
    .add-btn:hover { background: #ff1a24; }

    /* cart */
    .cart-drawer {
      position: fixed;
      top: 0; right: 0;
      height: 100vh;
      width: min(420px, 100vw);
      background: var(--gray);
      border-left: 1px solid var(--border);
      z-index: 2000;
      transform: translateX(100%);
      transition: transform 0.4s cubic-bezier(0.4,0,0.2,1);
      display: flex;
      flex-direction: column;
    }
    .cart-drawer.open { transform: translateX(0); }
    .cart-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.7);
      z-index: 1999;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s;
      backdrop-filter: blur(4px);
    }
    .cart-overlay.open { opacity: 1; pointer-events: all; }

    /* mobile menu */
    .mobile-menu {
      position: fixed;
      inset: 0;
      background: var(--black);
      z-index: 1500;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 32px;
      transform: translateX(-100%);
      transition: transform 0.4s cubic-bezier(0.4,0,0.2,1);
    }
    .mobile-menu.open { transform: translateX(0); }
    .mobile-link {
      font-family: 'Bebas Neue', sans-serif;
      font-size: 52px;
      letter-spacing: 0.05em;
      color: var(--white);
      text-decoration: none;
      transition: color 0.2s;
      position: relative;
    }
    .mobile-link::after {
      content: '';
      position: absolute;
      bottom: -4px; left: 0; right: 0;
      height: 2px;
      background: var(--red);
      transform: scaleX(0);
      transition: transform 0.25s;
    }
    .mobile-link:hover { color: var(--red); }
    .mobile-link:hover::after { transform: scaleX(1); }

    /* btn-red */
    .btn-red {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      background: var(--red);
      color: var(--white);
      font-family: 'Barlow Condensed', sans-serif;
      font-weight: 700;
      font-size: 13px;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      padding: 14px 32px;
      border: none;
      cursor: pointer;
      transition: background 0.2s, transform 0.15s;
      text-decoration: none;
      border-radius: 1px;
    }
    .btn-red:hover { background: #ff1a24; transform: translateY(-1px); }
    .btn-red:active { transform: scale(0.98); }

    .btn-outline {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      background: transparent;
      color: var(--white);
      font-family: 'Barlow Condensed', sans-serif;
      font-weight: 700;
      font-size: 13px;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      padding: 13px 30px;
      border: 1px solid rgba(255,255,255,0.3);
      cursor: pointer;
      transition: border-color 0.2s, background 0.2s;
      text-decoration: none;
      border-radius: 1px;
    }
    .btn-outline:hover { border-color: var(--red); background: rgba(232,0,13,0.05); }

    /* section title */
    .section-label {
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.5em;
      text-transform: uppercase;
      color: var(--red);
      margin-bottom: 12px;
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .section-label::before {
      content: '';
      width: 24px;
      height: 1px;
      background: var(--red);
    }
    .section-title {
      font-family: 'Bebas Neue', sans-serif;
      font-size: clamp(42px, 7vw, 80px);
      line-height: 0.9;
      letter-spacing: 0.02em;
    }

    /* divider */
    .red-line {
      width: 40px;
      height: 2px;
      background: var(--red);
      display: inline-block;
    }

    /* input / textarea */
    .field {
      width: 100%;
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.1);
      color: var(--white);
      font-family: 'Barlow', sans-serif;
      font-size: 14px;
      padding: 14px 16px;
      border-radius: 1px;
      outline: none;
      transition: border-color 0.2s;
    }
    .field:focus { border-color: var(--red); }
    .field::placeholder { color: rgba(255,255,255,0.3); }

    /* review card */
    .review-card {
      background: var(--gray);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 2px;
      padding: 28px;
      transition: border-color 0.3s;
    }
    .review-card:hover { border-color: var(--border); }

    /* whatsapp float */
    .wa-float {
      position: fixed;
      bottom: 28px;
      right: 28px;
      z-index: 900;
      width: 56px;
      height: 56px;
      background: #25D366;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 24px rgba(37,211,102,0.4);
      animation: pulse-red 2.5s infinite;
      cursor: pointer;
      transition: transform 0.2s;
      text-decoration: none;
    }
    .wa-float:hover { transform: scale(1.1); }

    /* footer */
    footer {
      background: #050505;
      border-top: 1px solid var(--border);
    }

    /* tab active */
    .tab-active {
      color: var(--white);
      border-bottom: 2px solid var(--red);
    }
    .tab-inactive {
      color: rgba(255,255,255,0.4);
      border-bottom: 2px solid transparent;
    }

    /* grid helpers */
    .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }

    @media (max-width: 768px) {
      .grid-4 { grid-template-columns: repeat(2, 1fr); }
      .grid-3 { grid-template-columns: repeat(1, 1fr); }
    }
    @media (max-width: 480px) {
      .grid-2, .grid-4 { grid-template-columns: repeat(2, 1fr); gap: 10px; }
    }

    /* social icon */
    .social-icon {
      width: 40px;
      height: 40px;
      border: 1px solid rgba(255,255,255,0.12);
      border-radius: 1px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: rgba(255,255,255,0.5);
      font-size: 16px;
      cursor: pointer;
      transition: border-color 0.2s, color 0.2s, background 0.2s;
      text-decoration: none;
    }
    .social-icon:hover { border-color: var(--red); color: var(--white); background: rgba(232,0,13,0.1); }

    /* glitch text helper */
    .glitch-wrap { position: relative; display: inline-block; }
    .glitch-wrap::before, .glitch-wrap::after {
      content: attr(data-text);
      position: absolute;
      top: 0; left: 0;
      font-family: 'Bebas Neue', sans-serif;
      font-size: inherit;
      letter-spacing: inherit;
      line-height: inherit;
    }
    .glitch-wrap::before {
      color: var(--red);
      animation: glitch 4s infinite;
      clip-path: inset(0 0 100% 0);
    }
    .glitch-wrap::after {
      color: rgba(255,255,255,0.3);
      animation: glitch 4s infinite 0.15s;
      clip-path: inset(0 0 100% 0);
    }

    /* hero scanline */
    .scanline {
      position: absolute;
      left: 0; right: 0;
      height: 2px;
      background: rgba(232,0,13,0.15);
      animation: scanline 6s linear infinite;
      pointer-events: none;
    }

    /* qty btn */
    .qty-btn {
      width: 28px; height: 28px;
      background: var(--gray2);
      border: none;
      color: var(--white);
      font-size: 16px;
      cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      transition: background 0.2s;
    }
    .qty-btn:hover { background: var(--red); }

    /* toast */
    .toast {
      position: fixed;
      bottom: 100px;
      left: 50%;
      transform: translateX(-50%) translateY(20px);
      background: var(--red);
      color: var(--white);
      font-family: 'Barlow Condensed', sans-serif;
      font-weight: 700;
      font-size: 13px;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      padding: 12px 24px;
      border-radius: 1px;
      z-index: 3000;
      opacity: 0;
      transition: opacity 0.3s, transform 0.3s;
      pointer-events: none;
    }
    .toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

    /* spin logo */
    .spin-logo { animation: spin-slow 20s linear infinite; }
    .float-badge { animation: float 3s ease-in-out infinite; }

    /* hero bg pattern */
    .hero-grid {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(232,0,13,0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(232,0,13,0.04) 1px, transparent 1px);
      background-size: 60px 60px;
      pointer-events: none;
    }
    .hero-gradient {
      position: absolute;
      inset: 0;
      background: radial-gradient(ellipse 80% 60% at 50% 100%, rgba(232,0,13,0.12), transparent);
      pointer-events: none;
    }
  `}</style>
);

/* ─── ICONS ─────────────────────────────────────────────────── */
const IcCart = () => <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>;
const IcClose = () => <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>;
const IcMenu = () => <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="15" y2="18"/></svg>;
const IcArrow = () => <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>;
const IcStar = ({filled}) => <svg width="14" height="14" viewBox="0 0 24 24" fill={filled?"#E8000D":"none"} stroke="#E8000D" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
const IcWhatsApp = () => <svg width="26" height="26" viewBox="0 0 32 32" fill="white"><path d="M16 3C9.373 3 4 8.373 4 15c0 2.385.668 4.61 1.832 6.5L4 29l7.688-1.793A12.94 12.94 0 0016 28c6.627 0 12-5.373 12-12S22.627 3 16 3zm.016 22.5c-1.875 0-3.695-.5-5.27-1.414l-.38-.225-3.93.917.965-3.82-.248-.39A10.47 10.47 0 015.5 15.016C5.5 9.21 10.21 4.5 16.016 4.5S26.5 9.21 26.5 15.016 21.82 25.5 16.016 25.5zm5.844-7.86c-.32-.16-1.895-.934-2.188-.04-.293.894-1.145 1.145-1.543 1.2-.398.053-.773.027-1.12-.08-.346-.106-.8-.266-1.36-.52-1.48-.7-2.546-2.063-2.626-2.157-.08-.094-.64-.853-.64-1.626 0-.773.4-1.155.56-1.32.16-.16.347-.2.467-.2s.24.002.346.007c.107.006.253-.04.4.3.147.347.5 1.2.543 1.287.04.08.067.173.013.28-.053.107-.08.174-.16.267-.08.094-.167.21-.24.28-.08.08-.16.167-.067.327.093.16.413.68.885 1.1.607.533 1.12.7 1.28.78.16.08.253.067.347-.04.093-.107.4-.467.507-.627.106-.16.213-.133.36-.08.147.053 1.92.907 2.24 1.067.32.16.533.24.613.374.08.133.08.76-.24 1.12z"/></svg>;
const IcInstagram = () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>;
const IcTiktok = () => <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V9.01a8.16 8.16 0 004.79 1.54V7.08a4.85 4.85 0 01-1.02-.39z"/></svg>;
const IcTrash = () => <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>;
const IcMail = () => <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>;
const IcCheck = () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>;

/* ─── PRODUCTS DATA ─────────────────────────────────────────── */
const PRODUCTS = {
  camisetas: [
    { id: 1, name: "BPM Core Tee", price: 129, badge: "NEW", color: "#E8000D", img: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80" },
    { id: 2, name: "BPM Phantom Tee", price: 149, badge: "HYPE", color: "#111", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80" },
    { id: 3, name: "BPM Logo Drop", price: 139, badge: null, color: "#fff", img: "https://images.unsplash.com/photo-1503341338985-95ad15e3ada4?w=600&q=80" },
    { id: 4, name: "BPM Acid Wash", price: 159, badge: "LAST", color: "#333", img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80" },
  ],
  moletons: [
    { id: 5, name: "BPM Oversized Hood", price: 289, badge: "NEW", color: "#E8000D", img: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80" },
    { id: 6, name: "BPM Crewneck", price: 259, badge: "HOT", color: "#111", img: "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=600&q=80" },
    { id: 7, name: "BPM Heavy Fleece", price: 319, badge: null, color: "#222", img: "https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=600&q=80" },
    { id: 8, name: "BPM Zip-Up Hood", price: 299, badge: "HYPE", color: "#fff", img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80" },
  ],
  acessorios: [
    { id: 9, name: "BPM Dad Cap", price: 89, badge: "NEW", color: "#E8000D", img: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&q=80" },
    { id: 10, name: "BPM Logo Bag", price: 179, badge: null, color: "#111", img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80" },
    { id: 11, name: "BPM Beanies", price: 79, badge: "HOT", color: "#333", img: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600&q=80" },
    { id: 12, name: "BPM Socks Pack", price: 59, badge: null, color: "#fff", img: "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=600&q=80" },
  ],
};

const REVIEWS = [
  { name: "Lucas M.", loc: "São Paulo, SP", text: "Qualidade absurda. A camiseta chegou em 2 dias, material pesado e caimento perfeito. BPM é diferenciado.", stars: 5, item: "BPM Core Tee" },
  { name: "Isabela R.", loc: "Rio de Janeiro, RJ", text: "O moletão é incrível, super quentinho e o design é diferenciado. Virou minha peça favorita do inverno.", stars: 5, item: "BPM Oversized Hood" },
  { name: "Pedro K.", loc: "Curitiba, PR", text: "Comprei o boné e a bag juntos. Ambos top demais, acabamento impecável. Minha segunda compra e não vai ser a última.", stars: 5, item: "BPM Dad Cap + Logo Bag" },
  { name: "Gabriela F.", loc: "Belo Horizonte, MG", text: "Atendimento rápido pelo WhatsApp e produto chegou conforme esperado. Visual streetwear que ninguém tem.", stars: 4, item: "BPM Phantom Tee" },
  { name: "Rafael T.", loc: "Porto Alegre, RS", text: "Finalmente uma marca nacional com nível de marca gringa. BPM representa muito.", stars: 5, item: "BPM Heavy Fleece" },
  { name: "Ana C.", loc: "Florianópolis, SC", text: "As meias são o detalhe que faltava no look. Qualidade e estilo presentes.", stars: 5, item: "BPM Socks Pack" },
];

const WA_NUMBER = "5511999999999";
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=Ol%C3%A1%2C+vim+pelo+site+da+BPM+e+quero+saber+mais+sobre+os+produtos!`;
const INSTA = "https://instagram.com/bpmclothing";

/* ─── HOOKS ─────────────────────────────────────────────────── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
    }, { threshold: 0.12 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return scrolled;
}

/* ─── COMPONENTS ─────────────────────────────────────────────── */

function Stars({ count = 5 }) {
  return (
    <div style={{ display: "flex", gap: 3 }}>
      {[1,2,3,4,5].map(i => <IcStar key={i} filled={i <= count} />)}
    </div>
  );
}

function ProductCard({ product, onAdd }) {
  return (
    <div className="product-card">
      {product.badge && <div className="badge">{product.badge}</div>}
      <div className="img-wrap">
        <img src={product.img} alt={product.name} loading="lazy" />
        <div className="overlay">
          <button className="btn-red" style={{ fontSize: 11, padding: "9px 18px" }} onClick={() => onAdd(product)}>
            Adicionar ao carrinho
          </button>
        </div>
      </div>
      <div style={{ padding: "14px 14px 0" }}>
        <p className="font-cond" style={{ fontSize: 14, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>{product.name}</p>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", fontWeight: 300 }}>R$ {product.price},00</p>
      </div>
      <div style={{ padding: "12px 14px 14px" }}>
        <button className="add-btn" onClick={() => onAdd(product)}>Comprar agora</button>
      </div>
    </div>
  );
}

function CartDrawer({ open, onClose, items, onRemove, onQty }) {
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  return (
    <>
      <div className={`cart-overlay ${open ? "open" : ""}`} onClick={onClose} />
      <div className={`cart-drawer ${open ? "open" : ""}`}>
        {/* header */}
        <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <p className="font-display" style={{ fontSize: 26, letterSpacing: "0.05em" }}>Carrinho</p>
            <p style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", fontFamily: "Barlow Condensed", letterSpacing: "0.3em", textTransform: "uppercase" }}>{items.length} {items.length === 1 ? "item" : "itens"}</p>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "white", cursor: "pointer", opacity: 0.6 }}><IcClose /></button>
        </div>

        {/* items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
          {items.length === 0 ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "200px", opacity: 0.4, gap: 12 }}>
              <IcCart />
              <p className="font-cond" style={{ letterSpacing: "0.2em", fontSize: 13, textTransform: "uppercase" }}>Carrinho vazio</p>
            </div>
          ) : items.map(item => (
            <div key={item.id} style={{ display: "flex", gap: 14, padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <img src={item.img} alt={item.name} style={{ width: 70, height: 90, objectFit: "cover", borderRadius: 1 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <p className="font-cond" style={{ fontWeight: 700, fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>{item.name}</p>
                <p style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 12 }}>R$ {item.price},00</p>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <button className="qty-btn" onClick={() => onQty(item.id, -1)}>−</button>
                  <span style={{ fontSize: 14, minWidth: 20, textAlign: "center" }}>{item.qty}</span>
                  <button className="qty-btn" onClick={() => onQty(item.id, 1)}>+</button>
                  <button onClick={() => onRemove(item.id)} style={{ marginLeft: "auto", background: "none", border: "none", color: "rgba(255,255,255,0.3)", cursor: "pointer" }}><IcTrash /></button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* footer */}
        <div style={{ padding: "20px 24px", borderTop: "1px solid var(--border)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
            <span className="font-cond" style={{ fontSize: 14, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>Total</span>
            <span className="font-display" style={{ fontSize: 22 }}>R$ {total},00</span>
          </div>
          <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn-red" style={{ width: "100%", justifyContent: "center", marginBottom: 10 }}>
            Finalizar via WhatsApp <IcArrow />
          </a>
          <button onClick={onClose} className="btn-outline" style={{ width: "100%", justifyContent: "center" }}>Continuar comprando</button>
        </div>
      </div>
    </>
  );
}

function Navbar({ cartCount, onCartOpen, menuOpen, onMenuToggle }) {
  const scrolled = useScrolled();
  const navLinks = ["Coleção", "Sobre", "Catálogo", "Contato"];
  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", height: 68, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* logo */}
        <a href="#home" style={{ textDecoration: "none" }}>
          <span className="font-display" style={{ fontSize: 36, letterSpacing: "0.1em", color: "var(--white)" }}>
            B<span style={{ color: "var(--red)" }}>P</span>M
          </span>
        </a>

        {/* desktop links */}
        <div style={{ display: "flex", gap: 36, alignItems: "center" }} className="desktop-nav">
          {navLinks.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ fontFamily: "Barlow Condensed", fontSize: 12, fontWeight: 600, letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(255,255,255,0.65)", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = "#fff"}
              onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.65)"}>
              {l}
            </a>
          ))}
        </div>

        {/* actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <button onClick={onCartOpen} style={{ background: "none", border: "none", color: "var(--white)", cursor: "pointer", position: "relative", padding: 4 }}>
            <IcCart />
            {cartCount > 0 && (
              <span style={{ position: "absolute", top: -4, right: -4, width: 16, height: 16, background: "var(--red)", borderRadius: "50%", fontSize: 9, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Barlow Condensed" }}>{cartCount}</span>
            )}
          </button>
          <button onClick={onMenuToggle} style={{ background: "none", border: "none", color: "var(--white)", cursor: "pointer", padding: 4, display: "block" }}>
            {menuOpen ? <IcClose /> : <IcMenu />}
          </button>
        </div>
      </div>

      <style>{`.desktop-nav { display: none !important; } @media(min-width:768px){ .desktop-nav { display: flex !important; } }`}</style>
    </nav>
  );
}

function MobileMenu({ open, onClose }) {
  return (
    <div className={`mobile-menu ${open ? "open" : ""}`}>
      <div style={{ position: "absolute", top: 24, right: 24 }}>
        <button onClick={onClose} style={{ background: "none", border: "none", color: "white", cursor: "pointer" }}><IcClose /></button>
      </div>
      <span className="font-display" style={{ fontSize: 48, letterSpacing: "0.1em", color: "var(--white)", marginBottom: 20 }}>
        B<span style={{ color: "var(--red)" }}>P</span>M
      </span>
      {["Coleção", "Sobre", "Catálogo", "Avaliações", "Contato"].map(l => (
        <a key={l} href={`#${l.toLowerCase()}`} className="mobile-link" onClick={onClose}>{l}</a>
      ))}
      <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn-red" style={{ marginTop: 16 }}>
        WhatsApp <IcArrow />
      </a>
    </div>
  );
}

function Hero({ onCartOpen }) {
  return (
    <section id="home" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden", background: "var(--black)" }}>
      <div className="hero-grid" />
      <div className="hero-gradient" />
      <div className="scanline" />

      {/* background text */}
      <div style={{ position: "absolute", right: -20, top: "50%", transform: "translateY(-50%)", fontSize: "clamp(160px, 30vw, 400px)", fontFamily: "Bebas Neue", letterSpacing: "0.02em", color: "rgba(232,0,13,0.04)", pointerEvents: "none", whiteSpace: "nowrap", lineHeight: 1 }}>
        BPM
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "120px 24px 80px", position: "relative", zIndex: 2, width: "100%" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 40 }}>
          <div>
            <p className="hero-sub animate-fadeIn" style={{ animationDelay: "0.1s", opacity: 0, animationFillMode: "forwards", marginBottom: 20, color: "var(--red)" }}>
              ◆ Coleção 2025 / Streetwear Premium
            </p>
            <h1 className="hero-title animate-fadeUp" style={{ animationDelay: "0.2s", opacity: 0, animationFillMode: "forwards" }}>
              <span style={{ display: "block" }}>VISTA</span>
              <span style={{ display: "block", color: "var(--red)", WebkitTextStroke: "0px" }}>A VIBE</span>
              <span style={{ display: "block", WebkitTextStroke: "2px var(--white)", WebkitTextFillColor: "transparent" }}>BPM</span>
            </h1>
            <p className="animate-fadeUp" style={{ animationDelay: "0.4s", opacity: 0, animationFillMode: "forwards", marginTop: 28, fontSize: "clamp(14px, 2vw, 17px)", color: "rgba(255,255,255,0.55)", fontWeight: 300, lineHeight: 1.7, maxWidth: 460 }}>
              Peças exclusivas com DNA do street culture. Design ousado, qualidade premium, identidade única. Não é só roupa — é atitude.
            </p>
            <div className="animate-fadeUp" style={{ animationDelay: "0.55s", opacity: 0, animationFillMode: "forwards", marginTop: 40, display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a href="#catálogo" className="btn-red">Ver Coleção <IcArrow /></a>
              <button onClick={onCartOpen} className="btn-outline">Carrinho</button>
            </div>

            {/* stats */}
            <div className="animate-fadeUp" style={{ animationDelay: "0.7s", opacity: 0, animationFillMode: "forwards", marginTop: 56, display: "flex", gap: 40, flexWrap: "wrap" }}>
              {[["500+", "Clientes"], ["36", "Modelos"], ["4.9★", "Avaliação"]].map(([val, lab]) => (
                <div key={lab}>
                  <p className="font-display" style={{ fontSize: 32, letterSpacing: "0.04em", color: "var(--white)" }}>{val}</p>
                  <p style={{ fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", fontFamily: "Barlow Condensed" }}>{lab}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* scroll indicator */}
      <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: 0.4 }}>
        <span style={{ fontSize: 10, letterSpacing: "0.4em", fontFamily: "Barlow Condensed", textTransform: "uppercase" }}>Scroll</span>
        <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, var(--white), transparent)" }} />
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["BPM CLOTHING", "STREETWEAR PREMIUM", "NOVA COLEÇÃO 2025", "DROPS EXCLUSIVOS", "ENVIO PARA TODO BRASIL", "QUALIDADE ACIMA DE TUDO"];
  const doubled = [...items, ...items];
  return (
    <div className="marquee-wrap">
      <div className="marquee-inner">
        {doubled.map((it, i) => (
          <span key={i} className="marquee-item">
            {it} <span className="marquee-dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="sobre" style={{ padding: "100px 24px", background: "var(--black)", position: "relative", overflow: "hidden" }}>
      {/* red accent line */}
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 3, background: "var(--red)" }} />

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 64, alignItems: "center" }}>
          {/* left */}
          <div>
            <p className="section-label reveal">Sobre a Marca</p>
            <h2 className="section-title reveal reveal-delay-1" style={{ marginBottom: 24 }}>
              CULTURA<br /><span style={{ color: "var(--red)" }}>SEM</span><br />FILTRO
            </h2>
            <p className="reveal reveal-delay-2" style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.8, fontSize: 15, marginBottom: 20 }}>
              A BPM nasceu das ruas, dos beats e da necessidade de se expressar sem pedir permissão. Cada peça é desenvolvida para quem não segue tendência — cria.
            </p>
            <p className="reveal reveal-delay-3" style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.8, fontSize: 15, marginBottom: 36 }}>
              Tecidos selecionados, caimento oversized e estampas exclusivas. Isso é BPM: <strong style={{ color: "var(--white)" }}>Beats Per Minute</strong> — no ritmo do seu estilo.
            </p>
            <a href="#catálogo" className="btn-red reveal reveal-delay-4">Explorar Peças <IcArrow /></a>
          </div>

          {/* right — visual blocks */}
          <div className="reveal reveal-delay-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[
              { label: "QUALIDADE", desc: "Tecido premium\nselecionado", accent: true },
              { label: "EXCLUSIVO", desc: "Drops limitados\na cada mês", accent: false },
              { label: "IDENTIDADE", desc: "Design com DNA\nstreet único", accent: false },
              { label: "NACIONAL", desc: "Feito no Brasil\npara o mundo", accent: true },
            ].map(b => (
              <div key={b.label} style={{ background: b.accent ? "var(--red)" : "var(--gray)", border: `1px solid ${b.accent ? "var(--red)" : "rgba(255,255,255,0.06)"}`, borderRadius: 2, padding: "28px 20px" }}>
                <p className="font-display" style={{ fontSize: 26, letterSpacing: "0.04em", marginBottom: 8 }}>{b.label}</p>
                <p style={{ fontSize: 12, color: b.accent ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.45)", lineHeight: 1.5, whiteSpace: "pre-line", fontFamily: "Barlow Condensed" }}>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Catalog({ onAdd }) {
  const [tab, setTab] = useState("camisetas");
  const tabs = ["camisetas", "moletons", "acessorios"];
  const labels = { camisetas: "Camisetas", moletons: "Moletons", acessorios: "Acessórios" };

  return (
    <section id="catálogo" style={{ padding: "100px 24px", background: "var(--gray)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <p className="section-label reveal" style={{ justifyContent: "center" }}>Catálogo</p>
          <h2 className="section-title reveal reveal-delay-1">NOSSAS<br /><span style={{ color: "var(--red)" }}>PEÇAS</span></h2>
        </div>

        {/* tabs */}
        <div className="reveal reveal-delay-2" style={{ display: "flex", justifyContent: "center", gap: 0, marginBottom: 48, borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          {tabs.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`font-cond ${tab === t ? "tab-active" : "tab-inactive"}`}
              style={{ background: "none", border: "none", cursor: "pointer", padding: "12px 28px", fontSize: 13, fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase", transition: "color 0.2s, border-color 0.2s" }}>
              {labels[t]}
            </button>
          ))}
        </div>

        <div className="grid-4 reveal reveal-delay-2">
          {PRODUCTS[tab].map(p => <ProductCard key={p.id} product={p} onAdd={onAdd} />)}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="avaliações" style={{ padding: "100px 24px", background: "var(--black)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <p className="section-label reveal" style={{ justifyContent: "center" }}>Avaliações</p>
          <h2 className="section-title reveal reveal-delay-1">QUEM<br /><span style={{ color: "var(--red)" }}>USA</span><br />APROVA</h2>
        </div>

        <div className="grid-3">
          {REVIEWS.map((r, i) => (
            <div key={r.name} className={`review-card reveal reveal-delay-${(i % 4) + 1}`}>
              <Stars count={r.stars} />
              <p style={{ marginTop: 16, marginBottom: 20, fontSize: 14, lineHeight: 1.7, color: "rgba(255,255,255,0.7)" }}>"{r.text}"</p>
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 16, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                <div>
                  <p className="font-cond" style={{ fontWeight: 700, fontSize: 14, letterSpacing: "0.1em" }}>{r.name}</p>
                  <p style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", fontFamily: "Barlow Condensed" }}>{r.loc}</p>
                </div>
                <span style={{ fontSize: 10, color: "var(--red)", fontFamily: "Barlow Condensed", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" }}>{r.item}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact({ toast, setToast }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  function handleChange(e) { setForm(p => ({ ...p, [e.target.name]: e.target.value })); }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setForm({ name: "", email: "", message: "" });
      setToast("Mensagem enviada! Retornaremos em breve.");
      setTimeout(() => { setSent(false); setToast(""); }, 3500);
    }, 1800);
  }

  return (
    <section id="contato" style={{ padding: "100px 24px", background: "var(--gray)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 64 }}>
          {/* left */}
          <div>
            <p className="section-label reveal">Contato</p>
            <h2 className="section-title reveal reveal-delay-1" style={{ marginBottom: 24 }}>
              FALE<br /><span style={{ color: "var(--red)" }}>COM A</span><br />GENTE
            </h2>
            <p className="reveal reveal-delay-2" style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.8, fontSize: 15, marginBottom: 40 }}>
              Dúvidas sobre tamanhos, pedidos ou colabs? Nossa equipe responde rápido. Prefere agilidade? Vai direto pro nosso WhatsApp.
            </p>
            <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn-red reveal reveal-delay-3" style={{ marginBottom: 16, display: "inline-flex" }}>
              <IcWhatsApp /> WhatsApp Direto
            </a>
            <br />
            <a href={INSTA} target="_blank" rel="noreferrer" className="btn-outline reveal reveal-delay-4" style={{ marginTop: 12, display: "inline-flex" }}>
              <IcInstagram /> @bpmclothing
            </a>

            <div className="reveal reveal-delay-3" style={{ marginTop: 48, display: "flex", gap: 16, alignItems: "center" }}>
              <IcMail />
              <span style={{ fontSize: 14, color: "rgba(255,255,255,0.5)" }}>contato@bpmclothing.com.br</span>
            </div>
          </div>

          {/* form */}
          <form onSubmit={handleSubmit} className="reveal reveal-delay-2" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label style={{ fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", fontFamily: "Barlow Condensed", display: "block", marginBottom: 8 }}>Nome</label>
              <input className="field" name="name" value={form.name} onChange={handleChange} placeholder="Seu nome completo" required />
            </div>
            <div>
              <label style={{ fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", fontFamily: "Barlow Condensed", display: "block", marginBottom: 8 }}>Email</label>
              <input className="field" name="email" type="email" value={form.email} onChange={handleChange} placeholder="seu@email.com" required />
            </div>
            <div>
              <label style={{ fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", fontFamily: "Barlow Condensed", display: "block", marginBottom: 8 }}>Mensagem</label>
              <textarea className="field" name="message" value={form.message} onChange={handleChange} placeholder="Qual é a sua dúvida ou pedido?" rows={5} required style={{ resize: "vertical" }} />
            </div>
            <button type="submit" className="btn-red" disabled={sending || sent} style={{ alignSelf: "flex-start", opacity: sending ? 0.7 : 1 }}>
              {sent ? <><IcCheck /> Enviado!</> : sending ? "Enviando..." : <>Enviar Mensagem <IcArrow /></>}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 24px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 48, marginBottom: 60 }}>
          {/* brand */}
          <div>
            <p className="font-display" style={{ fontSize: 44, letterSpacing: "0.08em", marginBottom: 12 }}>B<span style={{ color: "var(--red)" }}>P</span>M</p>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", lineHeight: 1.8, marginBottom: 24 }}>Streetwear premium feito para quem vive no ritmo próprio.</p>
            <div style={{ display: "flex", gap: 10 }}>
              <a href={INSTA} target="_blank" rel="noreferrer" className="social-icon"><IcInstagram /></a>
              <a href={WA_LINK} target="_blank" rel="noreferrer" className="social-icon"><IcWhatsApp /></a>
              <a href="#" className="social-icon"><IcTiktok /></a>
            </div>
          </div>

          {/* nav */}
          <div>
            <p className="font-cond" style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.4em", textTransform: "uppercase", color: "var(--red)", marginBottom: 20 }}>Links</p>
            {["Coleção", "Sobre", "Catálogo", "Avaliações", "Contato"].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} style={{ display: "block", fontFamily: "Barlow Condensed", fontSize: 14, color: "rgba(255,255,255,0.45)", textDecoration: "none", marginBottom: 10, letterSpacing: "0.08em", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "#fff"}
                onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.45)"}>
                {l}
              </a>
            ))}
          </div>

          {/* info */}
          <div>
            <p className="font-cond" style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.4em", textTransform: "uppercase", color: "var(--red)", marginBottom: 20 }}>Informações</p>
            {["Política de Troca", "Envio e Prazos", "Tamanhos", "Parcerias"].map(l => (
              <p key={l} style={{ fontFamily: "Barlow Condensed", fontSize: 14, color: "rgba(255,255,255,0.45)", marginBottom: 10, letterSpacing: "0.08em" }}>{l}</p>
            ))}
          </div>

          {/* cta */}
          <div>
            <p className="font-cond" style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.4em", textTransform: "uppercase", color: "var(--red)", marginBottom: 20 }}>Fale Conosco</p>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", lineHeight: 1.8, marginBottom: 20 }}>Seg–Sex, 9h–18h<br />Respostas em até 2h</p>
            <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn-red" style={{ fontSize: 11, padding: "10px 20px" }}>
              <IcWhatsApp /> WhatsApp
            </a>
          </div>
        </div>

        {/* bottom */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", fontFamily: "Barlow Condensed", letterSpacing: "0.1em" }}>© 2025 BPM Clothing. Todos os direitos reservados.</p>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", fontFamily: "Barlow Condensed", letterSpacing: "0.1em" }}>CNPJ 00.000.000/0001-00</p>
        </div>
      </div>
    </footer>
  );
}

/* ─── APP ────────────────────────────────────────────────────── */
export default function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState("");

  useReveal();

  function addToCart(product) {
    setCart(prev => {
      const ex = prev.find(i => i.id === product.id);
      if (ex) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    setToast(`${product.name} adicionado!`);
    setTimeout(() => setToast(""), 2500);
  }

  function removeFromCart(id) { setCart(prev => prev.filter(i => i.id !== id)); }

  function changeQty(id, delta) {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
  }

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      <G />

      <Navbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} menuOpen={menuOpen} onMenuToggle={() => setMenuOpen(p => !p)} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} items={cart} onRemove={removeFromCart} onQty={changeQty} />

      <main>
        <Hero onCartOpen={() => setCartOpen(true)} />
        <Marquee />
        <About />
        <Catalog onAdd={addToCart} />
        <Reviews />
        <Contact toast={toast} setToast={setToast} />
      </main>

      <Footer />

      {/* WhatsApp float */}
      <a href={WA_LINK} target="_blank" rel="noreferrer" className="wa-float" title="Falar no WhatsApp" aria-label="Abrir WhatsApp">
        <IcWhatsApp />
      </a>

      {/* Toast */}
      <div className={`toast ${toast ? "show" : ""}`}>{toast}</div>
    </>
  );
}
