export function plan(current, target) {
  for (const count of [current, target]) {
    if (!Number.isInteger(count) || count < 0 || count > 6) throw new RangeError('Expected 0–6 slots');
  }
  return Array.from({length: Math.max(current, target)}, (_, i) => {
    let action = 'Keep';
    if (i >= current) action = 'Create';
    if (i >= target) action = 'Remove';
    return { name: 'slot-' + String(i + 1).padStart(2, '0'), action };
  });
}
