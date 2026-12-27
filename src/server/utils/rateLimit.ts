export const createRateLimit = (limit: number, interval: number) => {
  let starts: number[] = [];
  return (now = Date.now()) => {
    starts = starts.filter((start) => now - start < interval);
    if (starts.length >= limit)
      return Math.ceil((starts[0] + interval - now) / 1000);
    starts.push(now);
    return 0;
  };
}

export const summaryRetryAfter = createRateLimit(15, 60_000);
