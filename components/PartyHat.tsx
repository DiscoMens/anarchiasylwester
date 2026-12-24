// Pikselowa czapka imprezowa (SVG) – stożek w ukośne paski + pompon na czubku.
// Kołysze się, a pompon podskakuje (animacje w globals.css).

// [y, xOd, xDo] – wiersze stożka (trójkąt zwężający się ku górze)
const CONE: [number, number, number][] = [
  [3, 8, 8],
  [4, 7, 9],
  [5, 7, 9],
  [6, 6, 10],
  [7, 6, 10],
  [8, 5, 11],
  [9, 5, 11],
  [10, 4, 12],
  [11, 4, 12],
  [12, 3, 13],
  [13, 3, 13],
];

// Pompon na czubku [x, y]
const POMPOM: [number, number][] = [
  [8, 0],
  [7, 1], [8, 1], [9, 1],
  [7, 2], [8, 2], [9, 2],
];

const PURPLE = "#7c3aed";
const PURPLE_DARK = "#5b21b6";
const PURPLE_LIGHT = "#a78bfa";
const GOLD = "#f2c230";
const GOLD_LIGHT = "#ffe27a";
const GOLD_DARK = "#b8860b";

export default function PartyHat({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`party-hat ${className}`}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <g className="party-hat__body">
        {/* stożek z ukośnymi złotymi paskami */}
        {CONE.flatMap(([y, a, b]) => {
          const px = [];
          for (let x = a; x <= b; x++) {
            let fill = PURPLE;
            if ((x + y) % 4 === 0) fill = GOLD;        // złoty pasek
            else if (x === a) fill = PURPLE_DARK;      // cień po lewej
            else if (x === b) fill = PURPLE_LIGHT;     // światło po prawej
            px.push(<rect key={`c-${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill} />);
          }
          return px;
        })}
        {/* złoty rant u podstawy */}
        <rect x={2} y={14} width={13} height={1} fill={GOLD_LIGHT} />
        <rect x={2} y={15} width={13} height={1} fill={GOLD} />
        <rect x={2} y={14} width={1} height={2} fill={GOLD_DARK} />
        <rect x={14} y={14} width={1} height={2} fill={GOLD_DARK} />
      </g>
      <g className="party-hat__pompom">
        {POMPOM.map(([x, y]) => (
          <rect
            key={`p-${x}-${y}`}
            x={x}
            y={y}
            width={1}
            height={1}
            fill={y === 0 || (x === 7 && y === 1) ? GOLD_LIGHT : GOLD}
          />
        ))}
      </g>
    </svg>
  );
}
