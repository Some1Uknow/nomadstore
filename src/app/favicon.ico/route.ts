export function GET() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="#f6f1df"/>
  <rect x="8" y="8" width="48" height="48" fill="#d94a38" stroke="#15110d" stroke-width="4"/>
  <text x="32" y="39" text-anchor="middle" font-family="monospace" font-size="20" font-weight="900" fill="#fff9e8">NS</text>
</svg>`;

  return new Response(svg, {
    headers: {
      "content-type": "image/svg+xml",
      "cache-control": "public, max-age=86400"
    }
  });
}
