import React from 'react';
import { ProjectItem } from '../data/resume';

interface ProjectVisualProps {
  theme: ProjectItem['visualTheme'];
  compact?: boolean;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ theme, compact = true }) => {
  const labels: Record<
    ProjectItem['visualTheme'],
    { tag: string; headline: string; nodes: string[]; accent: string }
  > = {
    pbgrp: {
      tag: 'WORKFLOW ENGINE // SIGNALR',
      headline: 'Grant Call → JSON Form → Committee Matrix → Disbursement',
      nodes: ['JSON Schema', 'AG Grid SSR', 'SignalR OTP', 'Approval Tree'],
      accent: '#00a859',
    },
    jonosheba: {
      tag: '6-TIER GOVERNANCE // LEAFLET GIS',
      headline: 'Division → District → Upazila → Union → Ward → Village',
      nodes: ['CQRS / MediatR', 'Leaflet Hotspots', 'RBAC Menu', 'SLA Timeline'],
      accent: '#0d8a7a',
    },
    eps: {
      tag: 'PAYMENT GATEWAY // ASYNC .NET',
      headline: 'Merchant Checkout → JWT Guard → Bank / MFS Settlement',
      nodes: ['Rate Limiter', 'Conn Pool', 'Bank APIs', 'Reconciliation'],
      accent: '#00a859',
    },
    skycrm: {
      tag: 'MULTI-TENANT AD BI // CHART.JS',
      headline: 'Google Ads Sync → Quick Stats → Revenue & Commissions',
      nodes: ['Chart.js', 'Ag-Grid SSR', 'LINQ / Dapper', 'Tenant RBAC'],
      accent: '#65a30d',
    },
    beacon: {
      tag: 'BATCH OPTIMIZER // MYSQL',
      headline: 'Attendance Batch Pipeline: 120m ─────────▶ 2m (60×)',
      nodes: ['SQL Indexing', 'DB Scheduler', 'Procurement', 'Issue Tickets'],
      accent: '#00a859',
    },
    tourist: {
      tag: 'PUBLIC SAFETY // WEB + MOBILE',
      headline: 'Tourist SOS → Emergency Zone Map → Command Portal',
      nodes: ['Support Desks', 'Geo Tracking', 'Station APIs', 'Mobile Sync'],
      accent: '#0d8a7a',
    },
    ossl: {
      tag: 'SALES FORCE // POS + HRMS',
      headline: 'Dealer Mobile API → POS Invoice Hold → Supply Chain',
      nodes: ['POS Billing', 'Dealer Sync', 'Inventory', 'Geo HRMS'],
      accent: '#0f766e',
    },
    garments: {
      tag: 'APPAREL ERP // 6 DEPARTMENTS',
      headline: 'BOQ Costing → Line Allocation → Biometric Payroll → LC',
      nodes: ['Multi-Currency', 'BOQ Wastage', 'Floor Lines', 'Syncfusion BI'],
      accent: '#00a859',
    },
    vat: {
      tag: 'NBR ENLISTED // MUSHAK 6.3',
      headline: 'Order → Automated Tax Engine → Mushak 6.3 → Audit Log',
      nodes: ['NBR Rules', 'SQL Triggers', 'Crystal Reports', 'Ledgers'],
      accent: '#0d8a7a',
    },
    bizcrazee: {
      tag: 'B2C MARKETPLACE // BDT (৳)',
      headline: 'Catalog Search → Wishlist / Cart → bKash / Nagad / COD',
      nodes: ['Seller Portal', 'QR Scanner', 'Cart Drawer', 'MFS Pay'],
      accent: '#0d8a7a',
    },
    azra: {
      tag: 'AZRA GROUP // ISO ACCREDITATION',
      headline: 'Gap Analysis → Docs → Audit → Lab Supply Delivery',
      nodes: ['ISO Stepper', 'Lab Filter', 'Azra Brand', 'B2B Quote'],
      accent: '#00a859',
    },
    bondhu: {
      tag: 'UTTARA DHAKA // 24/7 CAR RENTAL',
      headline: 'Trip Mode (1-Way / Round / Airport) → Fleet → WhatsApp',
      nodes: ['BN / EN UI', 'Car & Airport', 'Hiace Fleet', 'Live Quote'],
      accent: '#f97316',
    },
    madrasa: {
      tag: 'ANGULAR 22 + .NET 8 // MMS SQL',
      headline: 'Bilingual Portal → JWT RBAC (9 Roles) → SQL Server MMS',
      nodes: ['Admissions', 'Fees & Hifz', 'QR Verify', 'Docker + SSL'],
      accent: '#00a859',
    },
    bdgarments: {
      tag: 'BDGARMENTSDHAKA.COM // APPS SCRIPT',
      headline: 'Retail / Wholesale Mode → Size 28–36 → Google Sheets COD',
      nodes: ['Own Factory', 'Admin CRUD', 'Drive Images', 'COD Tiers'],
      accent: '#eab308',
    },
    qavyvren: {
      tag: 'QAVYVREN // NETLIFY FUNCTIONS + DB',
      headline: 'Shop (EN/বাংলা) → Cart Drawer → /checkout (bKash / COD)',
      nodes: ['React 19', 'Netlify DB', 'Track Order', 'Concierge'],
      accent: '#c9822b',
    },
    designpaints: {
      tag: 'DESIGN PAINTS BD // ANGULAR 22 SSG',
      headline: 'Color Swatches (/en & /bn) → Before/After → Quote Builder',
      nodes: ['Angular 22', 'SSG + SEO', 'Hex Catalog', 'Quote Brief'],
      accent: '#c9822b',
    },
  };

  const cfg = labels[theme];

  return (
    <div
      className={`relative w-full overflow-hidden bg-gradient-to-br from-[var(--code-bg)] via-[var(--surface)] to-[var(--elevated)] ${
        compact ? 'aspect-video' : 'min-h-[240px] sm:min-h-[280px]'
      }`}
    >
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--line) 1px, transparent 1px), linear-gradient(to bottom, var(--line) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Glowing radial accent */}
      <div
        className="absolute -right-10 -top-10 h-44 w-44 rounded-full blur-3xl opacity-25"
        style={{ backgroundColor: cfg.accent }}
      />
      <div
        className="absolute -bottom-12 -left-10 h-40 w-40 rounded-full blur-3xl opacity-15"
        style={{ backgroundColor: '#20d9c2' }}
      />

      {/* Mock UI wireframe window */}
      <div
        className={`relative z-10 flex h-full flex-col justify-between p-4 sm:p-5 ${
          compact ? 'pt-11 sm:pt-11' : ''
        }`}
      >
        {/* Center diagram / UI cards */}
        <div className="my-auto py-1">
          <div className="rounded-md border border-[var(--line)] bg-[var(--code-bg)] px-3 py-2.5 shadow-inner">
            <div className="mb-2 flex items-center justify-between gap-2 font-mono-label text-[10px] text-[var(--text-secondary)]">
              <span className="truncate text-[var(--mint)]">{cfg.tag}</span>
              <span className="shrink-0 text-[var(--emerald)]">● LIVE</span>
            </div>
            <p className="truncate font-mono-label text-xs text-[var(--text)]">
              {cfg.headline}
            </p>
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {cfg.nodes.map((node, idx) => (
              <div
                key={node}
                className="flex items-center gap-1.5 rounded border border-[var(--line)] bg-[var(--surface)] px-2 py-1.5"
              >
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: idx === 0 ? cfg.accent : 'var(--teal)' }}
                />
                <span className="truncate font-mono-label text-[10px] text-[var(--text)]/90">
                  {node}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom mini sparkline bar */}
        <div className="flex items-center justify-between border-t border-[var(--line)]/60 pt-2">
          <div className="flex items-end gap-1">
            {[35, 58, 42, 75, 62, 90, 82, 95].map((h, i) => (
              <span
                key={i}
                className="w-1.5 rounded-t-sm bg-[var(--emerald)]/65"
                style={{ height: `${Math.round(h * 0.16)}px` }}
              />
            ))}
          </div>
          <span className="font-mono-label text-[10px] text-[var(--text-secondary)]">
            .NET / ANGULAR / SQL
          </span>
        </div>
      </div>
    </div>
  );
};
