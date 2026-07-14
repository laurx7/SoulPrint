function initProfileVisuals() {
  drawRasaChart();
  new QRCode(document.getElementById('qrcode'), {
    text: 'https://soulprint.app/p/meera-iyer-8841',
    width: 148,
    height: 148,
    colorDark: '#18161C',
    colorLight: '#ffffff',
    correctLevel: QRCode.CorrectLevel.M
  });
}

function drawRasaChart() {
  const rasas = [
    { label: 'Shringara · Love', value: 55, color: 'var(--love)' },
    { label: 'Hasya · Joy', value: 78, color: 'var(--joy)' },
    { label: 'Karuna · Compassion', value: 92, color: 'var(--compassion)' },
    { label: 'Raudra · Anger', value: 18, color: 'var(--anger)' },
    { label: 'Veera · Courage', value: 64, color: 'var(--courage)' },
    { label: 'Bhayanaka · Fear', value: 42, color: 'var(--fear)' },
    { label: 'Bibhatsa · Disgust', value: 15, color: 'var(--disgust)' },
    { label: 'Adbhuta · Wonder', value: 88, color: 'var(--wonder)' },
    { label: 'Shanta · Peace', value: 70, color: 'var(--peace)' }
  ];
  const size = 300, cx = size / 2, cy = size / 2, maxR = 108, n = rasas.length;
  const point = (i, r) => { const a = (Math.PI * 2 * i / n) - Math.PI / 2; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
  let rings = '', axes = '';
  [0.25, 0.5, 0.75, 1].forEach((f) => { const points = rasas.map((_, i) => point(i, maxR * f).join(',')); rings += `<polygon points="${points.join(' ')}" fill="none" stroke="#E8E5E3" stroke-width="1"/>`; });
  rasas.forEach((_, i) => { const [x, y] = point(i, maxR); axes += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#E8E5E3" stroke-width="1"/>`; });
  const dataPoints = rasas.map((r, i) => point(i, r.value / 100 * maxR));
  const polygon = `<polygon points="${dataPoints.map((p) => p.join(',')).join(' ')}" fill="#55367E" fill-opacity="0.16" stroke="#55367E" stroke-width="2"/>`;
  const dots = dataPoints.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="4.5" style="fill:${rasas[i].color}" stroke="#fff" stroke-width="1.5"/>`).join('');
  document.getElementById('rasaChart').innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">${rings}${axes}${polygon}${dots}</svg>`;
  document.getElementById('rasaLegend').innerHTML = rasas.map((r) => `<div class="rasa-leg-item"><span class="rasa-leg-dot" style="background:${r.color}"></span><span>${r.label}</span></div>`).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  initProfileVisuals();

  const elements = document.querySelectorAll('.profile-hero .wrap, .profile-body .card');
  elements.forEach((element) => element.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }),
    { threshold: 0.12 }
  );

  elements.forEach((element) => observer.observe(element));
});
