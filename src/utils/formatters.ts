function formatNumericScore(score: number) {
  return Number.isInteger(score) ? score.toFixed(0) : score.toFixed(1);
}

export function formatScore(score: number | null) {
  if (score === null) {
    return "No score yet";
  }

  return `${formatNumericScore(score)} / 5`;
}

export function formatScoreLabel(score: number | null) {
  if (score === null) {
    return "Awaiting critic consensus";
  }

  if (score >= 4.5) {
    return "Critics strongly recommend it";
  }

  if (score >= 3.5) {
    return "Mostly positive critic response";
  }

  if (score >= 2.5) {
    return "Mixed critic response";
  }

  return "Critics were not impressed";
}

export function formatReviewDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}
