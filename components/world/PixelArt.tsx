// Five-column bitmap lettering for the map. Fall back to text for unknown characters.
const glyphs: Record<string, number[]> = {
  '0': [14, 17, 19, 21, 25, 17, 14],
  '4': [2, 6, 10, 18, 31, 2, 2],
  H: [17, 17, 17, 31, 17, 17, 17],
  m: [0, 0, 26, 21, 21, 21, 21],
  '5': [31, 16, 30, 1, 1, 17, 14],
  '8': [14, 17, 17, 14, 17, 17, 14],
  G: [14, 17, 16, 23, 17, 17, 15],
  e: [0, 0, 14, 17, 31, 16, 14],
  "'": [12, 12, 8],
  s: [0, 0, 15, 16, 14, 1, 30],
  ' ': [],
  B: [30, 17, 17, 30, 17, 17, 30],
  l: [12, 4, 4, 4, 4, 4, 14],
  o: [0, 0, 14, 17, 17, 17, 14],
  g: [0, 0, 15, 17, 17, 17, 15, 1, 14],
  P: [30, 17, 17, 30, 16, 16, 16],
  r: [0, 0, 22, 25, 16, 16, 16],
  j: [2, 0, 6, 2, 2, 2, 2, 18, 12],
  c: [0, 0, 15, 16, 16, 16, 15],
  t: [0, 8, 30, 8, 8, 9, 6],
  T: [31, 4, 4, 4, 4, 4, 4],
  a: [0, 0, 14, 1, 15, 17, 15],
  A: [14, 17, 17, 31, 17, 17, 17],
  b: [16, 16, 30, 17, 17, 17, 30],
  u: [0, 0, 17, 17, 17, 17, 15],
}

export function Lettering({ text }: { text: string }) {
  let x = 0
  let d = ''
  for (const char of text) {
    if (!glyphs[char]) return <span>{text}</span>
    glyphs[char].forEach((line, y) => {
      for (let i = 0; i < 5; i++) {
        if (line & (16 >> i)) d += `M${x + i} ${y}h1v1h-1z`
      }
    })
    x += char === "'" ? 3 : char === ' ' ? 4 : 6
  }
  return (
    <>
      <span className="sr-only">{text}</span>
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${x - 1} 9`}
        style={{ height: '1em', width: `${(x - 1) / 9}em` }}
        fill="currentColor"
      >
        <path d={d} stroke="currentColor" strokeWidth=".24" />
      </svg>
    </>
  )
}

const paths = {
  calendar: 'M3 1h2v2h6V1h2v2h2v12H1V3h2z M3 7v6h10V7z M5 9h2v2H5z M9 9h2v2H9z',
  arrow: 'M5 2h3v2h2v2h2v4h-2v2H8v2H5v-2h2v-2h2V6H7V4H5z',
  search:
    'M4 1h6v1h2v2h1v6h-1v1h1v1h1v1h1v2h-2v-1h-1v-1h-1v-1h-1v1H4v-1H2v-2H1V4h1V2h2z M4 4v6h6V4z',
  menu: 'M1 2h14v2H1z M1 7h14v2H1z M1 12h14v2H1z',
  book: 'M1 2h6v1h2V2h6v11H9v1H7v-1H1z M3 4v7h4V5H6V4z M9 5v6h4V4h-3v1z',
  folder: 'M1 2h5v1h2v1h7v9H1z M3 6v5h10V6z',
  tag: 'M1 1h8v1h1v1h1v1h1v1h1v1h1v1h1v2h-1v1h-1v1h-1v1h-1v1h-1v1H9v1H7v-1H6v-1H5v-1H4v-1H3v-1H2V9H1z M4 4v3h3V4z',
  person: 'M6 1h4v1h1v5h-1v1H6V7H5V2h1z M4 9h8v1h2v2h1v3H1v-3h1v-2h2z',
  heart:
    'M2 2h4v1h1v1h2V3h1V2h4v1h1v1h1v5h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1H6v-1H5v-1H4v-1H3v-1H2v-1H1V9H0V4h1V3h1z',
  audio:
    'M1 6h3V5h1V4h1V3h2v10H6v-1H5v-1H4v-1H1z M10 5h1v1h1v4h-1v1h-1z M12 2h1v1h1v2h1v6h-1v2h-1v1h-1v-3h1V5h-1z',
  mute: 'M1 6h3V5h1V4h1V3h2v10H6v-1H5v-1H4v-1H1z M10 5h1v1h1v1h1V6h1V5h1v2h-1v2h1v2h-1v-1h-1V9h-1v1h-1v1h-1V9h1V7h-1z',
  expand: 'M1 1h6v2H3v4H1z M9 1h6v6h-2V3H9z M1 9h2v4h4v2H1z M13 9h2v6H9v-2h4z',
  shrink: 'M5 1h2v6H1V5h4z M9 1h2v4h4v2H9z M1 9h6v6H5v-4H1z M9 9h6v2h-4v4H9z',
  help: 'M5 1h6v1h2v5h-2v1h-1v1H9v2H7V8h1V7h1V6h2V4h-1V3H6v1H5v2H3V3h1V2h1z M7 13h2v2H7z',
  mouse: 'M5 1h6v1h2v2h1v8h-1v2h-2v1H5v-1H3v-2H2V4h1V2h2z M4 8v4h1v1h6v-1h1V8z M9 3v3h3V4h-1V3z',
  marker: 'M1 4h14v2h-1v1h-1v1h-1v1h-1v1h-1v1H9v1H7v-1H6v-1H5V9H4V8H3V7H2V6H1z',
  portal: 'M5 1h6v1h2v2h1v2h1v9H1V6h1V4h1V2h2z M4 13h8V6h-1V4H5v2H4z M7 6h2v2h2v1H9v2H7V9H5V8h2z',
}

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      aria-hidden="true"
      width="1em"
      height="1em"
      viewBox="0 0 16 16"
      fill="currentColor"
      shapeRendering="crispEdges"
    >
      <path fillRule="evenodd" d={paths[name]} />
      {name === 'heart' && <path fill="#ffb5a2" d="M2 4h3v1H4v2H2z" />}
    </svg>
  )
}
