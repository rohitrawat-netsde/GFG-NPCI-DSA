function graphColoringBruteForce(adj, m) {
  const colors = Array(adj.length).fill(0);

  function isValid() {
    return adj.every((neighbors, v) =>
      neighbors.every(u => colors[u] !== colors[v])
    );
  }

  function solve(v) {
    if (v === adj.length) return isValid();

    for (let color = 1; color <= m; color++) {
      colors[v] = color;
      if (solve(v + 1)) return true;
    }

    return false;
  }

  return solve(0);
}