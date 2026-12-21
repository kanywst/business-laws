// Draw the two observations on a common zero-based axis.
export function chartSvg({ labels, values, suffix, max }) {
  const rows = values.map((v, i) => {
    const y = 78 + i * 128;
    return `<text x="22" y="${y}">${labels[i]}</text>
      <text x="298" y="${y}" text-anchor="end" font-weight="bold">${v}${suffix}</text>
      <rect x="22" y="${y+14}" width="276" height="36" fill="#deded9"/>
      <rect x="22" y="${y+14}" width="${276*v/max}" height="36" fill="${i ? '#676c73' : '#202631'}"/>`;
  });
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" font-family="sans-serif" font-size="29" fill="#202631"><rect width="320" height="320" fill="#fafaf7"/>${rows.join('')}</svg>`);
}
