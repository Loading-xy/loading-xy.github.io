// ENG2001 data: yield stress (MPa), strain at break (%), peak load (kN).
const trials = [
  [131.32, 28.76, 4.88],
  [146.60, 21.54, 5.72],
  [134.01, 20.80, 5.40],
  [166.62, 17.83, 6.61],
  [180.64, 15.25, 7.40]
];
const points = document.querySelector('#points');

function selectSpecimen(index) {
  const [stress, strain, load] = trials[index];
  document.querySelector('#readout').textContent =
    `Specimen ${index + 1} · ${stress.toFixed(2)} MPa at yield · ${strain.toFixed(2)}% strain at break · ${load.toFixed(2)} kN peak load`;
  [...points.children].forEach((point, i) => {
    point.setAttribute('aria-pressed', String(i === index));
    point.querySelector('circle').setAttribute('fill', i === index ? 'var(--accent)' : 'var(--cool)');
  });
}

trials.forEach(([stress, strain], i) => {
  const point = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  point.setAttribute('transform', `translate(${105 + 25 * (strain - 15)} ${214 - 3 * (stress - 130)})`);
  point.setAttribute('role', 'button');
  point.setAttribute('aria-label', `Specimen ${i + 1}`);
  point.setAttribute('tabindex', '0');
  point.style.cursor = 'pointer';
  point.innerHTML = `<circle r="11"/><text y="5" text-anchor="middle" fill="var(--paper)" font-size="15">${i + 1}</text>`;
  point.addEventListener('click', () => selectSpecimen(i));
  point.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      selectSpecimen(i);
    }
  });
  points.append(point);
});
selectSpecimen(4);
