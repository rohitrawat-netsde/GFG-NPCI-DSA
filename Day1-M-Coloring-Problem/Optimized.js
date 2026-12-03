function graphColoringOptimized(adj, m) {
  const n = adj.length;
  if (adj.some((neighbors, v) => neighbors.includes(v))) return false;

  const colors = Array(n).fill(0);

  function solve(remaining, usedColors) {
    if (remaining === 0) return true;

    let bestVertex = -1;
    let bestBlocked;
    let fewestOptions = Infinity;

    for (let v = 0; v < n; v++) {
      if (colors[v] !== 0) continue;

      const blocked = new Set();
      for (const u of adj[v]) {
        if (colors[u] !== 0) blocked.add(colors[u]);
      }

      const options = m - blocked.size;
      if (options === 0) return false;

      if (options < fewestOptions) {
        bestVertex = v;
        bestBlocked = blocked;
        fewestOptions = options;
      }
    }

    // Existing colors + at most one new color.
    const limit = Math.min(m, usedColors + 1);

    for (let color = 1; color <= limit; color++) {
      if (bestBlocked.has(color)) continue;

      colors[bestVertex] = color;
      if (solve(remaining - 1, Math.max(usedColors, color))) return true;
      colors[bestVertex] = 0;
    }

    return false;
  }

  return solve(n, 0);
}