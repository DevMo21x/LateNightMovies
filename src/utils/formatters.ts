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

export function formatReleaseDate(value: string | null) {
  if (!value) {
    return "Release date unavailable";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function formatRuntime(value: string | null) {
  if (!value) {
    return "Runtime unavailable";
  }

  const [hoursText, minutesText] = value.split(":");
  const hours = Number(hoursText);
  const minutes = Number(minutesText);

  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return value;
  }

  if (hours === 0) {
    return `${minutes}m`;
  }

  if (minutes === 0) {
    return `${hours}h`;
  }

  return `${hours}h ${minutes}m`;
}
