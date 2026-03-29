/* ═══════════════════════════════════════════════════════
   LANDING PAGE INTELLIGENCE REPORT — JAVASCRIPT
   Mock Data + Chart.js + Animations
   ═══════════════════════════════════════════════════════ */

'use strict';

/* ══════════════ PALETTE GLOBALE ══════════════ */
const COLORS = {
  primary: '#4169E1',
  primaryLight: 'rgba(65,105,225,0.12)',
  primaryAlpha: 'rgba(65,105,225,0.7)',
  secondary: '#800080',
  secondaryLight: 'rgba(128,0,128,0.12)',
  orange: '#f97316',
  green: '#22c55e',
  red: '#ef4444',
  muted: '#9ca3af',
  border: '#e5e7eb',
  grid: 'rgba(0,0,0,0.04)',
  palette: ['#4169E1','#800080','#f97316','#22c55e','#06b6d4','#f59e0b','#ec4899'],
};

/* ══════════════ MOCK DATA ══════════════ */
const mockData = {

  trafficData: {
    labels: ['Direct','Facebook','Instagram','TikTok','Google','Referral'],
    values: [3840, 2950, 2180, 1720, 1490, 667],
  },

  engagementData: {
    labels: ['S1','S2','S3','S4','S5','S6','S7','S8','S9','S10','S11','S12','S13','S14','S15','S16','S17','S18','S19','S20','S21','S22','S23','S24','S25','S26','S27','S28'],
    cta: [31,28,35,40,38,45,42,50,48,55,52,60,58,65,62,70,68,75,72,78,76,82,80,85,83,88,86,90],
    scroll: [60,58,65,68,66,70,68,72,70,74,72,76,74,78,76,80,78,82,80,84,82,86,84,88,86,90,88,92],
    images: [20,22,25,24,28,27,30,29,33,32,36,35,38,37,40,39,42,41,44,43,46,45,48,47,50,49,52,51],
    videos: [8,10,9,12,11,14,13,16,15,18,17,20,19,22,21,24,23,26,25,28,27,30,29,32,31,34,33,36],
  },

  scrollData: { labels: ['25%','50%','75%','100%'], values: [91,72,48,29] },

  sectionData: {
    sections: ['Hero','Images','Description','Prix','Avis','Formulaire'],
    temps: [48,32,56,72,38,24],
    scroll: [95,78,62,55,42,29],
    clicks: [12,8,22,45,6,31],
  },

  funnelData: [
    { label: 'Vue Page', value: 12847, pct: 100 },
    { label: 'Scroll 50%', value: 9250, pct: 72 },
    { label: 'Scroll 75%', value: 6166, pct: 48 },
    { label: 'Clic CTA', value: 3982, pct: 31 },
    { label: 'Formulaire Ouvert', value: 2312, pct: 18 },
  ],

  deviceData: {
    labels: ['Mobile','Desktop','Tablette'],
    values: [68, 25, 7],
    colors: ['#4169E1','#800080','#f97316'],
  },

  browserData: {
    labels: ['Chrome','Safari','Firefox','Edge'],
    values: [58, 24, 11, 7],
    colors: ['#4169E1','#800080','#22c55e','#f97316'],
  },

  geoData: [
    { flag: '🇩🇿', name: 'Algérie · Alger', visits: 5840, pct: 45 },
    { flag: '🇩🇿', name: 'Algérie · Oran', visits: 2054, pct: 16 },
    { flag: '🇩🇿', name: 'Algérie · Constantine', visits: 1413, pct: 11 },
    { flag: '🇫🇷', name: 'France · Paris', visits: 1027, pct: 8 },
    { flag: '🇩🇿', name: 'Algérie · Annaba', visits: 771, pct: 6 },
    { flag: '🇲🇦', name: 'Maroc · Casablanca', visits: 514, pct: 4 },
    { flag: '🇹🇳', name: 'Tunisie · Tunis', visits: 385, pct: 3 },
    { flag: '🌍', name: 'Autres', visits: 843, pct: 7 },
  ],

  timeData: {
    labels: ['01 Juin','03','05','07','09','11','13','15','17','19','21','23','25','27','28'],
    visiteurs: [380,420,395,460,510,485,530,570,545,610,590,640,620,680,660],
    sessions: [445,495,470,540,600,570,620,665,640,715,690,748,725,795,772],
  },

  hourlyData: {
    labels: ['00h','01h','02h','03h','04h','05h','06h','07h','08h','09h','10h','11h','12h','13h','14h','15h','16h','17h','18h','19h','20h','21h','22h','23h'],
    values: [40,22,14,8,6,12,45,110,180,240,280,310,290,270,285,300,320,380,420,460,510,480,350,180],
  },

  sessionData: {
    labels: ['0-30s','30s-1m','1-2m','2-4m','4-6m','6m+'],
    values: [820, 1540, 3200, 4650, 2890, 1100],
  },

  exitData: {
    sections: ['Hero','Images','Prix','Formulaire','Description','Avis'],
    values: [18, 12, 31, 24, 8, 7],
  },

  attentionData: {
    sections: ['Hero','Images','Description','Prix','Avis','Formulaire'],
    seconds: [48, 32, 56, 72, 38, 24],
  },

  topElements: [
    { name: 'Bouton Commander', type: 'CTA Principal', count: 3982, maxCount: 3982 },
    { name: 'Image Produit #1', type: 'Visuel', count: 2847, maxCount: 3982 },
    { name: 'Bouton WhatsApp', type: 'CTA Secondaire', count: 2154, maxCount: 3982 },
    { name: 'Section Prix', type: 'Information', count: 1923, maxCount: 3982 },
    { name: 'Galerie Images', type: 'Visuel', count: 1640, maxCount: 3982 },
    { name: 'Section Avis', type: 'Social Proof', count: 1280, maxCount: 3982 },
    { name: 'Formulaire Commande', type: 'Conversion', count: 980, maxCount: 3982 },
  ],

  eventData: [
    { event: 'Clic CTA', element: 'Bouton Commander', count: 3982, pct: 31, trend: '+8.2', up: true, type: 'click' },
    { event: 'Scroll 50%', element: 'Page Entière', count: 9250, pct: 72, trend: '+3.1', up: true, type: 'scroll' },
    { event: 'Scroll 75%', element: 'Page Entière', count: 6166, pct: 48, trend: '+1.8', up: true, type: 'scroll' },
    { event: 'Vue Image', element: 'Galerie Produit', count: 8420, pct: 65, trend: '+12.4', up: true, type: 'view' },
    { event: 'Lecture Vidéo', element: 'Vidéo Hero', count: 2180, pct: 17, trend: '-2.3', up: false, type: 'play' },
    { event: 'Clic WhatsApp', element: 'CTA Secondaire', count: 2154, pct: 16, trend: '+5.7', up: true, type: 'click' },
    { event: 'Survol Prix', element: 'Section Prix', count: 5840, pct: 45, trend: '+0.9', up: true, type: 'view' },
    { event: 'Zoom Image', element: 'Image Principale', count: 1230, pct: 9, trend: '-1.1', up: false, type: 'click' },
  ],
};

/* ══════════════ CHART.JS CONFIG GLOBALE ══════════════ */
Chart.defaults.font.family = "'DM Sans', system-ui, sans-serif";
Chart.defaults.font.size = 12;
Chart.defaults.color = COLORS.muted;

function baseGridOpts() {
  return {
    color: COLORS.grid,
    drawBorder: false,
  };
}

function baseLegendOpts(display = false) {
  return { display };
}

/* ══════════════ 1. SPARKLINES ══════════════ */
function makeSparkline(id, data, color) {
  const ctx = document.getElementById(id);
  if (!ctx) return;
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.map((_, i) => i),
      datasets: [{
        data,
        borderColor: color,
        borderWidth: 1.5,
        fill: true,
        backgroundColor: color.replace(')', ', 0.08)').replace('rgb', 'rgba'),
        tension: 0.4,
        pointRadius: 0,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { enabled: false } },
      scales: {
        x: { display: false },
        y: { display: false },
      },
      animation: { duration: 1200 },
    },
  });
}

function initSparklines() {
  const sparkData = {
    sparkVisiteurs: { data: [380,420,395,460,510,485,530,570,545,620,590,660], color: COLORS.primary },
    sparkSessions:  { data: [440,490,462,540,600,568,620,665,640,720,690,752], color: COLORS.secondary },
    sparkBounce:    { data: [42,40,38,36,37,35,36,34,35,33,35,34], color: COLORS.orange },
    sparkTemps:     { data: [120,135,128,145,152,148,160,155,165,158,165,154], color: COLORS.green },
    sparkScroll:    { data: [58,62,60,65,67,64,68,70,67,70,69,68], color: COLORS.primary },
    sparkEngagement:{ data: [68,70,72,74,73,76,75,77,76,78,77,78], color: COLORS.secondary },
  };
  for (const [id, cfg] of Object.entries(sparkData)) {
    makeSparkline(id, cfg.data, cfg.color);
  }
}

/* ══════════════ 2. TRAFFIC CHART (Bar) ══════════════ */
function initTrafficChart() {
  const ctx = document.getElementById('trafficChart');
  if (!ctx) return;
  const { labels, values } = mockData.trafficData;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Visiteurs',
        data: values,
        backgroundColor: [
          COLORS.primary,
          '#5a7de8',
          COLORS.secondary,
          '#a664a6',
          COLORS.orange,
          COLORS.green,
        ],
        borderRadius: 8,
        borderSkipped: false,
      }],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: baseLegendOpts(false),
        tooltip: {
          backgroundColor: '#1a1d2e',
          titleColor: '#fff',
          bodyColor: 'rgba(255,255,255,.7)',
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label: ctx => ` ${ctx.parsed.y.toLocaleString('fr-FR')} visiteurs`,
          },
        },
      },
      scales: {
        x: { grid: { display: false }, border: { display: false } },
        y: {
          grid: baseGridOpts(), border: { display: false },
          ticks: { callback: v => v >= 1000 ? (v/1000).toFixed(1)+'k' : v },
        },
      },
      animation: { duration: 1000, easing: 'easeOutQuart' },
    },
  });
}

/* ══════════════ 3. ENGAGEMENT CHART (Line) ══════════════ */
function initEngagementChart() {
  const ctx = document.getElementById('engagementChart');
  if (!ctx) return;
  const { labels, cta, scroll, images, videos } = mockData.engagementData;
  new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        { label: 'Clic CTA', data: cta, borderColor: COLORS.primary, backgroundColor: 'rgba(65,105,225,0.08)', fill: true, tension: 0.4, borderWidth: 2, pointRadius: 0, pointHoverRadius: 4 },
        { label: 'Scroll', data: scroll, borderColor: COLORS.secondary, backgroundColor: 'rgba(128,0,128,0.05)', fill: true, tension: 0.4, borderWidth: 2, pointRadius: 0, pointHoverRadius: 4 },
        { label: 'Images', data: images, borderColor: COLORS.orange, backgroundColor: 'transparent', tension: 0.4, borderWidth: 1.5, pointRadius: 0, pointHoverRadius: 4 },
        { label: 'Vidéos', data: videos, borderColor: COLORS.green, backgroundColor: 'transparent', tension: 0.4, borderWidth: 1.5, borderDash: [4,3], pointRadius: 0, pointHoverRadius: 4 },
      ],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { display: true, position: 'top', align: 'end', labels: { boxWidth: 10, boxHeight: 10, borderRadius: 3, usePointStyle: false, padding: 16, font: { size: 11, weight: '600' } } },
        tooltip: {
          backgroundColor: '#1a1d2e', titleColor: '#fff',
          bodyColor: 'rgba(255,255,255,.7)', padding: 12, cornerRadius: 8,
          mode: 'index', intersect: false,
        },
      },
      scales: {
        x: { grid: { display: false }, border: { display: false }, ticks: { maxTicksLimit: 7 } },
        y: { grid: baseGridOpts(), border: { display: false }, beginAtZero: true },
      },
      animation: { duration: 1200, easing: 'easeOutQuart' },
    },
  });
}

/* ══════════════ 4. SECTION PERFORMANCE (Horizontal Bar) ══════════════ */
function initSectionChart() {
  const ctx = document.getElementById('sectionChart');
  if (!ctx) return;
  const { sections, temps, clicks } = mockData.sectionData;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: sections,
      datasets: [
        { label: 'Temps (s)', data: temps, backgroundColor: 'rgba(65,105,225,0.8)', borderRadius: 6, borderSkipped: false },
        { label: 'Clics (%)', data: clicks, backgroundColor: 'rgba(128,0,128,0.7)', borderRadius: 6, borderSkipped: false },
      ],
    },
    options: {
      indexAxis: 'y',
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { display: true, position: 'top', align: 'end', labels: { boxWidth: 10, boxHeight: 10, font: { size: 11, weight: '600' }, padding: 12 } },
        tooltip: { backgroundColor: '#1a1d2e', padding: 10, cornerRadius: 8, bodyColor: 'rgba(255,255,255,.7)', titleColor: '#fff' },
      },
      scales: {
        x: { grid: baseGridOpts(), border: { display: false } },
        y: { grid: { display: false }, border: { display: false } },
      },
      animation: { duration: 1000 },
    },
  });
}

/* ══════════════ 5. DEVICE CHART (Doughnut) ══════════════ */
function initDeviceChart() {
  const ctx = document.getElementById('deviceChart');
  if (!ctx) return;
  const { labels, values, colors } = mockData.deviceData;
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data: values,
        backgroundColor: colors,
        borderWidth: 3,
        borderColor: '#ffffff',
        hoverOffset: 6,
      }],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      cutout: '68%',
      plugins: {
        legend: baseLegendOpts(false),
        tooltip: { backgroundColor: '#1a1d2e', padding: 10, cornerRadius: 8, bodyColor: 'rgba(255,255,255,.7)', titleColor: '#fff' },
      },
      animation: { duration: 1200, animateRotate: true },
    },
  });
  buildLegend('deviceLegend', labels, values, colors);
}

/* ══════════════ 6. BROWSER CHART (Doughnut) ══════════════ */
function initBrowserChart() {
  const ctx = document.getElementById('browserChart');
  if (!ctx) return;
  const { labels, values, colors } = mockData.browserData;
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data: values,
        backgroundColor: colors,
        borderWidth: 3,
        borderColor: '#ffffff',
        hoverOffset: 6,
      }],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      cutout: '68%',
      plugins: {
        legend: baseLegendOpts(false),
        tooltip: { backgroundColor: '#1a1d2e', padding: 10, cornerRadius: 8, bodyColor: 'rgba(255,255,255,.7)', titleColor: '#fff' },
      },
      animation: { duration: 1200, animateRotate: true },
    },
  });
  buildLegend('browserLegend', labels, values, colors);
}

function buildLegend(containerId, labels, values, colors) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const total = values.reduce((a, b) => a + b, 0);
  el.innerHTML = labels.map((label, i) => `
    <div class="legend-item">
      <div class="legend-dot" style="background:${colors[i]}"></div>
      <span class="legend-name">${label}</span>
      <span class="legend-val">${values[i]}%</span>
      <span class="legend-pct">${Math.round(values[i]/total*100)}%</span>
    </div>
  `).join('');
}

/* ══════════════ 7. GEO TABLE ══════════════ */
function initGeoTable() {
  const tbody = document.getElementById('geoTableBody');
  if (!tbody) return;
  const max = Math.max(...mockData.geoData.map(d => d.visits));
  tbody.innerHTML = mockData.geoData.map(d => `
    <tr>
      <td>
        <span class="geo-flag">${d.flag}</span>
        <span style="font-weight:600">${d.name}</span>
        <div class="geo-bar-mini"><div class="geo-bar-fill" style="width:${Math.round(d.visits/max*100)}%"></div></div>
      </td>
      <td style="font-family:var(--font-mono);font-weight:700">${d.visits.toLocaleString('fr-FR')}</td>
      <td style="font-family:var(--font-mono);color:var(--text-muted)">${d.pct}%</td>
      <td></td>
    </tr>
  `).join('');
}

/* ══════════════ 8. GEO CHART ══════════════ */
function initGeoChart() {
  const ctx = document.getElementById('geoChart');
  if (!ctx) return;
  const data = mockData.geoData;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: data.map(d => d.name.split(' · ')[1] || d.name),
      datasets: [{
        data: data.map(d => d.visits),
        backgroundColor: COLORS.palette,
        borderRadius: 6,
        borderSkipped: false,
      }],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: baseLegendOpts(false),
        tooltip: { backgroundColor: '#1a1d2e', padding: 10, cornerRadius: 8, bodyColor: 'rgba(255,255,255,.7)', titleColor: '#fff', callbacks: { label: c => ` ${c.parsed.y.toLocaleString('fr-FR')} visiteurs` } },
      },
      scales: {
        x: { grid: { display: false }, border: { display: false }, ticks: { maxRotation: 35, font: { size: 11 } } },
        y: { grid: baseGridOpts(), border: { display: false }, ticks: { callback: v => v >= 1000 ? (v/1000).toFixed(1)+'k' : v } },
      },
      animation: { duration: 1000 },
    },
  });
}

/* ══════════════ 9. TIME CHART ══════════════ */
function initTimeChart() {
  const ctx = document.getElementById('timeChart');
  if (!ctx) return;
  const { labels, visiteurs, sessions } = mockData.timeData;
  new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        { label: 'Visiteurs', data: visiteurs, borderColor: COLORS.primary, backgroundColor: 'rgba(65,105,225,0.08)', fill: true, tension: 0.4, borderWidth: 2, pointRadius: 3, pointBackgroundColor: COLORS.primary, pointHoverRadius: 5 },
        { label: 'Sessions', data: sessions, borderColor: COLORS.secondary, backgroundColor: 'transparent', tension: 0.4, borderWidth: 2, borderDash: [5,4], pointRadius: 0, pointHoverRadius: 4 },
      ],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { display: true, position: 'top', align: 'end', labels: { boxWidth: 10, boxHeight: 10, font: { size: 11, weight: '600' }, padding: 12 } },
        tooltip: { backgroundColor: '#1a1d2e', padding: 10, cornerRadius: 8, bodyColor: 'rgba(255,255,255,.7)', titleColor: '#fff', mode: 'index', intersect: false },
      },
      scales: {
        x: { grid: { display: false }, border: { display: false }, ticks: { maxTicksLimit: 8 } },
        y: { grid: baseGridOpts(), border: { display: false } },
      },
      animation: { duration: 1200 },
    },
  });
}

/* ══════════════ 10. HOURLY CHART ══════════════ */
function initHourlyChart() {
  const ctx = document.getElementById('hourlyChart');
  if (!ctx) return;
  const { labels, values } = mockData.hourlyData;
  new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Visiteurs/heure',
        data: values,
        borderColor: COLORS.primary,
        backgroundColor: 'rgba(65,105,225,0.1)',
        fill: true,
        tension: 0.5,
        borderWidth: 2,
        pointRadius: 0,
        pointHoverRadius: 5,
        pointBackgroundColor: COLORS.primary,
      }],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: baseLegendOpts(false),
        tooltip: { backgroundColor: '#1a1d2e', padding: 10, cornerRadius: 8, bodyColor: 'rgba(255,255,255,.7)', titleColor: '#fff', callbacks: { label: c => ` ${c.parsed.y} visiteurs` } },
      },
      scales: {
        x: { grid: { display: false }, border: { display: false } },
        y: { grid: baseGridOpts(), border: { display: false }, beginAtZero: true },
      },
      animation: { duration: 1200 },
    },
  });
}

/* ══════════════ 11. SESSION CHART ══════════════ */
function initSessionChart() {
  const ctx = document.getElementById('sessionChart');
  if (!ctx) return;
  const { labels, values } = mockData.sessionData;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Sessions',
        data: values,
        backgroundColor: labels.map((_, i) => {
          const g = ['rgba(239,68,68,.7)','rgba(249,115,22,.7)','rgba(65,105,225,.7)','rgba(65,105,225,.9)','rgba(128,0,128,.7)','rgba(128,0,128,.5)'][i];
          return g;
        }),
        borderRadius: 8,
        borderSkipped: false,
      }],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: baseLegendOpts(false), tooltip: { backgroundColor: '#1a1d2e', padding: 10, cornerRadius: 8, bodyColor: 'rgba(255,255,255,.7)', titleColor: '#fff' } },
      scales: {
        x: { grid: { display: false }, border: { display: false } },
        y: { grid: baseGridOpts(), border: { display: false } },
      },
      animation: { duration: 1000 },
    },
  });
}

/* ══════════════ 12. EXIT CHART (Horizontal Bar) ══════════════ */
function initExitChart() {
  const ctx = document.getElementById('exitChart');
  if (!ctx) return;
  const { sections, values } = mockData.exitData;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: sections,
      datasets: [{
        label: 'Sorties (%)',
        data: values,
        backgroundColor: [
          'rgba(239,68,68,.75)',
          'rgba(249,115,22,.75)',
          'rgba(128,0,128,.75)',
          'rgba(65,105,225,.75)',
          'rgba(34,197,94,.75)',
          'rgba(6,182,212,.75)',
        ],
        borderRadius: 6,
        borderSkipped: false,
      }],
    },
    options: {
      indexAxis: 'y',
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: baseLegendOpts(false), tooltip: { backgroundColor: '#1a1d2e', padding: 10, cornerRadius: 8, bodyColor: 'rgba(255,255,255,.7)', titleColor: '#fff', callbacks: { label: c => ` ${c.parsed.x}% de sorties` } } },
      scales: {
        x: { grid: baseGridOpts(), border: { display: false }, max: 40 },
        y: { grid: { display: false }, border: { display: false } },
      },
      animation: { duration: 1000 },
    },
  });
}

/* ══════════════ 13. ATTENTION CHART ══════════════ */
function initAttentionChart() {
  const ctx = document.getElementById('attentionChart');
  if (!ctx) return;
  const { sections, seconds } = mockData.attentionData;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: sections,
      datasets: [{
        label: 'Secondes',
        data: seconds,
        backgroundColor: sections.map((_, i) => COLORS.palette[i % COLORS.palette.length]),
        borderRadius: 8,
        borderSkipped: false,
      }],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: baseLegendOpts(false), tooltip: { backgroundColor: '#1a1d2e', padding: 10, cornerRadius: 8, bodyColor: 'rgba(255,255,255,.7)', titleColor: '#fff', callbacks: { label: c => ` ${c.parsed.y}s de temps d'attention` } } },
      scales: {
        x: { grid: { display: false }, border: { display: false } },
        y: { grid: baseGridOpts(), border: { display: false }, ticks: { callback: v => v + 's' } },
      },
      animation: { duration: 1000 },
    },
  });
}

/* ══════════════ 14. TOP ELEMENTS ══════════════ */
function initTopElements() {
  const container = document.getElementById('topElementsList');
  if (!container) return;
  container.innerHTML = mockData.topElements.map((el, i) => `
    <div class="top-el-item">
      <div class="top-el-rank ${i < 2 ? 'rank-' + (i+1) : ''}">${i + 1}</div>
      <div class="top-el-info">
        <div class="top-el-name">${el.name}</div>
        <div class="top-el-type">${el.type}</div>
      </div>
      <div class="top-el-bar-wrap">
        <div class="top-el-bar">
          <div class="top-el-bar-fill" style="width:${Math.round(el.count/el.maxCount*100)}%;background:${i < 2 ? (i === 0 ? COLORS.primary : COLORS.secondary) : '#9ca3af'}"></div>
        </div>
      </div>
      <span class="top-el-count">${el.count.toLocaleString('fr-FR')}</span>
    </div>
  `).join('');
}

/* ══════════════ 15. EVENTS TABLE ══════════════ */
function initEventsTable() {
  const tbody = document.getElementById('eventsTableBody');
  const totalEl = document.getElementById('totalEvents');
  if (!tbody) return;

  const typeMap = { click: 'ev--click', scroll: 'ev--scroll', view: 'ev--view', play: 'ev--play' };
  const typeLabel = { click: 'Clic', scroll: 'Scroll', view: 'Vue', play: 'Lecture' };

  const total = mockData.eventData.reduce((a, b) => a + b.count, 0);
  if (totalEl) totalEl.textContent = total.toLocaleString('fr-FR');

  tbody.innerHTML = mockData.eventData.map(ev => `
    <tr>
      <td>
        <span class="event-type-badge ${typeMap[ev.type] || ''}">
          ${typeLabel[ev.type] || ev.type} · ${ev.event}
        </span>
      </td>
      <td style="color:var(--text-muted)">${ev.element}</td>
      <td><span class="ev-count">${ev.count.toLocaleString('fr-FR')}</span></td>
      <td><span class="ev-pct">${ev.pct}%</span></td>
      <td>
        <span class="trend-mini ${ev.up ? 'up' : 'down'}">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
            ${ev.up ? '<polyline points="18 15 12 9 6 15"/>' : '<polyline points="6 9 12 15 18 9"/>'}
          </svg>
          ${ev.trend}%
        </span>
      </td>
    </tr>
  `).join('');
}

/* ══════════════ 16. GAUGE CHARTS ══════════════ */
function makeGauge(canvasId, value, color) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  const pct = value / 100;
  const startAngle = Math.PI;
  const endAngle = startAngle + Math.PI * pct;
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      datasets: [{
        data: [value, 100 - value],
        backgroundColor: [color, '#f1f3f8'],
        borderWidth: 0,
        circumference: 180,
        rotation: -90,
      }],
    },
    options: {
      responsive: false,
      cutout: '72%',
      plugins: { legend: baseLegendOpts(false), tooltip: { enabled: false } },
      animation: { duration: 1400, easing: 'easeOutQuart' },
    },
  });
}

/* ══════════════ KPI COUNTER ANIMATION ══════════════ */
function animateCounters() {
  const cards = document.querySelectorAll('.kpi-value[data-target]');
  cards.forEach(el => {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * ease);
      el.textContent = suffix ? current + (suffix.startsWith('m') ? '' : '') + suffix : current.toLocaleString('fr-FR');
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = suffix ? target + suffix : Math.round(target).toLocaleString('fr-FR');
    }
    requestAnimationFrame(update);
  });
}

/* ══════════════ SCROLL BARS ANIMATION ══════════════ */
function animateScrollBars() {
  const fills = document.querySelectorAll('.scroll-fill[data-w]');
  fills.forEach(el => {
    setTimeout(() => {
      el.style.width = el.dataset.w + '%';
    }, 200);
  });
}

/* ══════════════ INTERSECTION OBSERVER (fade-in) ══════════════ */
function initFadeIn() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

/* ══════════════ INIT ALL ══════════════ */
function init() {
  // Fade-in observer
  initFadeIn();

  // KPI
  animateCounters();
  initSparklines();

  // Charts
  initTrafficChart();
  initEngagementChart();
  initSectionChart();
  initDeviceChart();
  initBrowserChart();
  initGeoTable();
  initGeoChart();
  initTimeChart();
  initHourlyChart();
  initSessionChart();
  initExitChart();
  initAttentionChart();
  initTopElements();
  initEventsTable();

  // Gauges
  makeGauge('engagementGauge', 78, COLORS.primary);
  makeGauge('qualityGauge', 84, COLORS.secondary);

  // Scroll bars
  animateScrollBars();

  // Funnel bars — reset then animate
  setTimeout(() => {
    document.querySelectorAll('.funnel-inner').forEach(el => {
      const w = el.parentElement.parentElement.style.getPropertyValue('--w');
      el.style.width = '0%';
      setTimeout(() => { el.style.width = w; }, 100);
    });
  }, 300);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
