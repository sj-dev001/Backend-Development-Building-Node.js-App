function generateReport(name, scores) {
  const total = scores.reduce((sum, score) => sum + score, 0);
  const average = total / scores.length;
  const status = average >= 10 ? 'Pass' : 'Fail';

  return {
    name,
    scores,
    average: average.toFixed(2),
    status
  };
}

module.exports = { generateReport };
