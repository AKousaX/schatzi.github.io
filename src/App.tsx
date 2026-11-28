
import { useState } from "react";
import "./App.css";

interface RoseProps {
  x: number;
  y: number;
  scale: number;
  color: string;
  index: number;
}

const flowers = [
  { x: 90, y: 110, scale: 0.85, color: "#d77b91" },
  { x: 151, y: 65, scale: 1, color: "#b63c60" },
  { x: 216, y: 81, scale: 0.9, color: "#edabb4" },
  { x: 269, y: 124, scale: 0.8, color: "#bf4967" },
  { x: 61, y: 172, scale: 0.72, color: "#eeb6bd" },
  { x: 126, y: 150, scale: 1.05, color: "#c95373" },
  { x: 197, y: 140, scale: 1.12, color: "#e18ba0" },
  { x: 249, y: 190, scale: 0.85, color: "#d66c87" },
  { x: 158, y: 213, scale: 0.9, color: "#a93455" },
];

function Rose({ x, y, scale, color, index }: RoseProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g
        className="bloom"
        style={{ animationDelay: `${index * 0.2}s` }}
      >
        {Array.from({ length: 9 }, (_, i) => (
          <ellipse
            key={i}
            cx={0}
            cy={-14}
            rx={19}
            ry={27}
            fill={color}
            stroke="#fff0ed"
            strokeOpacity={0.3}
            transform={`rotate(${i * 40})`}
          />
        ))}

        {Array.from({ length: 6 }, (_, i) => (
          <ellipse
            key={i}
            cx={0}
            cy={-7}
            rx={12}
            ry={18}
            fill={color}
            stroke="#9d3550"
            strokeOpacity={0.4}
            transform={`rotate(${i * 60 + 20})`}
          />
        ))}

        <path
          d="M-10 0 Q-8 -15 7 -10 Q18 2 3 10
             Q-7 11 -7 2 Q-6 -5 5 -3"
          fill="none"
          stroke="#9d3550"
          strokeWidth={2}
        />
      </g>
    </g>
  );
}

function Bouquet() {
  return (
    <svg
      className="bouquet"
      viewBox="0 0 330 370"
      role="img"
      aria-label="باقة ورود لحبيبتي"
    >
      {/* Flower stems */}
      {flowers.map(({ x, y }, i) => (
        <path
          key={i}
          d={`M165 324 Q${x} 235 ${x} ${y}`}
          fill="none"
          stroke="#54785b"
          strokeWidth={4}
        />
      ))}

      {/* Leaves */}
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          d="M0 0 Q-36 -42 -53 -10 Q-27 13 0 0"
          fill={i % 2 ? "#78977a" : "#496f58"}
          transform={`translate(${70 + i * 16} ${
            180 + (i % 3) * 26
          }) rotate(${i % 2 ? 140 : -30})`}
        />
      ))}

      {/* Bouquet wrapping */}
      <path
        d="M39 204 L165 350 L291 204
           L225 322 L165 363 L100 322 Z"
        fill="#e5b4b1"
      />

      <path
        d="M39 204 L165 266 L165 350 Z"
        fill="#f6d8d1"
      />

      <path
        d="M291 204 L165 266 L165 350 Z"
        fill="#efc7c1"
      />

      {/* Roses */}
      {flowers.map((flower, index) => (
        <Rose key={index} {...flower} index={index} />
      ))}

      {/* Ribbon */}
      <path
        d="M165 306 C70 250 95 350 165 313
           C244 355 254 252 165 306"
        fill="#a83c59"
        stroke="#94334d"
        strokeWidth={3}
      />

      <path
        d="M165 310 L137 350 M165 310 L202 347"
        stroke="#a83c59"
        strokeWidth={7}
      />

      <ellipse
        cx={165}
        cy={310}
        rx={11}
        ry={9}
        fill="#bd5871"
      />
    </svg>
  );
}

function FloatingHearts() {
  return (
    <div className="floating-hearts" aria-hidden="true">
      {Array.from({ length: 20 }, (_, i) => (
        <span
          key={i}
          className="heart"
          style={{
            left: `${(i * 37) % 100}%`,
            animationDelay: `${i * 0.6}s`,
            animationDuration: `${7 + (i % 5)}s`,
            fontSize: `${12 + (i % 4) * 5}px`,
          }}
        >
          {i % 3 === 0 ? "❀" : "♡"}
        </span>
      ))}
    </div>
  );
}

function LoveLetter() {
  return (
    <article className="love-letter">
      <div className="letter-heart">♥</div>

      <h2>حبيبتي وزوجتي</h2>

      <p>
        لو كان لكل لحظة جميلة عشتها معك وردة،
        لما اتسعت الدنيا لباقتي.
      </p>

      <p>
        أحبك لأنك سكينة قلبي، ودفء أيامي،
        وأجمل ما أهدتني الحياة.
        معك تصبح التفاصيل الصغيرة ذكريات عظيمة،
        ويصبح العمر أمنية لا أريد لها أن تنتهي.
      </p>

      <p>
        أنتِ لستِ مجرد شخص أحبه،
        بل أنتِ الحياة التي أحب أن أعيشها،
        والوطن الذي أعود إليه مهما أتعبتني الدنيا.
      </p>

      <p>
        ولو عاد بي الزمن ألف مرة،
        لاخترتك في كل مرة،
        وأحببتك في كل عمر.
      </p>

      <strong>
        أدامك الله لي عمراً وحباً ووطناً.
      </strong>

      <div className="signature">
        زوجك الذي يحبك دائماً وأبداً ♥
      </div>
    </article>
  );
}

export default function App() {
  const [isLetterOpen, setIsLetterOpen] = useState(false);

  return (
    <main className="love-page" dir="rtl">
      <FloatingHearts />

      <section className="gift">
        <span className="eyebrow" dir="ltr">
          WITH ALL MY LOVE
        </span>

        <h1>إلى أجمل أقداري</h1>

        <p className="subtitle">
          لزوجتي، حبيبتي، ورفيقة عمري
        </p>

        <Bouquet />

        <button
          className="love-button"
          aria-expanded={isLetterOpen}
          onClick={() => setIsLetterOpen(!isLetterOpen)}
        >
          {isLetterOpen
            ? "أغلقي الرسالة ♡"
            : "افتحي رسالتي إليك 💌"}
        </button>

        {isLetterOpen && <LoveLetter />}

        <footer>
          صُنعت بحب، لأجل قلب واحد فقط.
          <span>♥</span>
        </footer>
      </section>
    </main>
  );
}
