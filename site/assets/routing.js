// A* on a 17 × 7 grid. Integer tenths keep equal path costs comparable.
const slider = document.querySelector('#penalty');
const shaded = (x, y) => x >= 5 && x <= 11 && y >= 2 && y <= 4;
const cells = document.querySelector('#squares');
for (let y = 0; y < 7; y++) {
  for (let x = 0; x < 17; x++) {
    const tile = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    const props = {
      x: x * 30, y: y * 30, width: 30, height: 30, stroke: 'var(--line)',
      'stroke-width': 0.7, fill: shaded(x, y) ? 'var(--cool)' : 'var(--paper)',
      'fill-opacity': shaded(x, y) ? 0.22 : 1
    };
    for (const [key, value] of Object.entries(props)) tile.setAttribute(key, value);
    cells.append(tile);
  }
}

function shortestPath(cost) {
  const estimate = (x, y) => 10 * (Math.abs(15 - x) + Math.abs(3 - y));
  const queue = [{ x: 1, y: 3, g: 0, f: estimate(1, 3), previous: null }];
  const best = new Map([[3 * 17 + 1, 0]]);
  while (queue.length) {
    queue.sort((a, b) => a.f - b.f || b.g - a.g);
    const current = queue.shift();
    if (current.g !== best.get(current.y * 17 + current.x)) continue;
    if (current.x === 15 && current.y === 3) return current;

    for (const [dx, dy] of [[1, 0], [0, -1], [0, 1], [-1, 0]]) {
      const x = current.x + dx, y = current.y + dy;
      if (x < 0 || x >= 17 || y < 0 || y >= 7) continue;
      const key = y * 17 + x;
      const g = current.g + (shaded(x, y) ? cost : 10);
      if (g >= (best.get(key) ?? Infinity)) continue;
      best.set(key, g);
      queue.push({ x, y, g, f: g + estimate(x, y), previous: current });
    }
  }
}

function updateRoute() {
  const cost = Math.round(Number(slider.value) * 10);
  const goal = shortestPath(cost);
  const path = [];
  let count = 0;
  for (let point = goal; point; point = point.previous) {
    path.push(`${point.x * 30 + 15},${point.y * 30 + 15}`);
    if (shaded(point.x, point.y)) count++;
  }
  document.querySelector('#route').setAttribute('points', path.join(' '));
  document.querySelector('#cost').textContent = (cost / 10).toFixed(1);
  document.querySelector('#routeInfo').textContent =
    `${path.length - 1} steps · ${count} shaded cells · Total cost ${(goal.g / 10).toFixed(1)}`;
}

slider.addEventListener('input', updateRoute);
updateRoute();
