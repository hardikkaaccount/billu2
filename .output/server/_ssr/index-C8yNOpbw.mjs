import { P as reactExports, H as jsxRuntimeExports } from "./server-OrCAu5Yg.mjs";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
const toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const toCamelCase = (string) => string.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
);
const toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
const hasA11yProp = (props) => {
  for (const prop in props) {
    if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
      return true;
    }
  }
  return false;
};
const Icon = reactExports.forwardRef(
  ({
    color = "currentColor",
    size = 24,
    strokeWidth = 2,
    absoluteStrokeWidth,
    className = "",
    children,
    iconNode,
    ...rest
  }, ref) => reactExports.createElement(
    "svg",
    {
      ref,
      ...defaultAttributes,
      width: size,
      height: size,
      stroke: color,
      strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
      className: mergeClasses("lucide", className),
      ...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
      ...rest
    },
    [
      ...iconNode.map(([tag, attrs]) => reactExports.createElement(tag, attrs)),
      ...Array.isArray(children) ? children : [children]
    ]
  )
);
const createLucideIcon = (iconName, iconNode) => {
  const Component = reactExports.forwardRef(
    ({ className, ...props }, ref) => reactExports.createElement(Icon, {
      ref,
      iconNode,
      className: mergeClasses(
        `lucide-${toKebabCase(toPascalCase(iconName))}`,
        `lucide-${iconName}`,
        className
      ),
      ...props
    })
  );
  Component.displayName = toPascalCase(iconName);
  return Component;
};
const __iconNode$b = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode$b);
const __iconNode$a = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode$a);
const __iconNode$9 = [
  ["path", { d: "M12 7v14", key: "1akyts" }],
  ["path", { d: "M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8", key: "1sqzm4" }],
  [
    "path",
    { d: "M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5", key: "kc0143" }
  ],
  ["rect", { x: "3", y: "7", width: "18", height: "4", rx: "1", key: "1hberx" }]
];
const Gift = createLucideIcon("gift", __iconNode$9);
const __iconNode$8 = [
  [
    "path",
    {
      d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
      key: "mvr1a0"
    }
  ]
];
const Heart = createLucideIcon("heart", __iconNode$8);
const __iconNode$7 = [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
];
const KeyRound = createLucideIcon("key-round", __iconNode$7);
const __iconNode$6 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode$6);
const __iconNode$5 = [
  ["path", { d: "M9 18V5l12-2v13", key: "1jmyc2" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["circle", { cx: "18", cy: "16", r: "3", key: "1hluhg" }]
];
const Music = createLucideIcon("music", __iconNode$5);
const __iconNode$4 = [
  ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
  ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
];
const Pause = createLucideIcon("pause", __iconNode$4);
const __iconNode$3 = [
  [
    "path",
    {
      d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
      key: "10ikf1"
    }
  ]
];
const Play = createLucideIcon("play", __iconNode$3);
const __iconNode$2 = [
  [
    "path",
    {
      d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
      key: "1s2grr"
    }
  ],
  ["path", { d: "M20 2v4", key: "1rf3ol" }],
  ["path", { d: "M22 4h-4", key: "gwowj6" }],
  ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode$2);
const __iconNode$1 = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode$1);
const __iconNode = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
const X = createLucideIcon("x", __iconNode);
function Particles({ count = 18 }) {
  const items = reactExports.useMemo(
    () => Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 4 + Math.random() * 10,
      delay: Math.random() * 12,
      duration: 14 + Math.random() * 12,
      opacity: 0.3 + Math.random() * 0.5
    })),
    [count]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none fixed inset-0 overflow-hidden z-0", children: items.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: "absolute rounded-full",
      style: {
        left: `${p.left}%`,
        bottom: `-${p.size}px`,
        width: p.size,
        height: p.size,
        background: "radial-gradient(circle, oklch(1 0 0 / 0.9), oklch(0.85 0.1 340 / 0.3) 60%, transparent)",
        boxShadow: "0 0 12px oklch(0.9 0.1 340 / 0.6)",
        opacity: p.opacity,
        animation: `float-up ${p.duration}s linear ${p.delay}s infinite`
      }
    },
    p.id
  )) });
}
function PasswordGate({ onUnlock }) {
  const [value, setValue] = reactExports.useState("");
  const [shake, setShake] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const [leaving, setLeaving] = reactExports.useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (value.trim().toLowerCase() === "gunnu") {
      setError("");
      setLeaving(true);
      setTimeout(onUnlock, 550);
    } else {
      setShake(true);
      setError("Hmm, that's not it 💭 try again, cutie");
      setTimeout(() => setShake(false), 600);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `relative min-h-dvh w-full overflow-hidden animated-gradient flex items-center justify-center px-5 ${leaving ? "animate-fade-zoom-out" : "animate-fade-zoom-in"}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Particles, { count: 22 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-24 -left-20 w-72 h-72 rounded-full blur-3xl opacity-60", style: { background: "oklch(0.85 0.12 340)" } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-24 -right-16 w-80 h-80 rounded-full blur-3xl opacity-60", style: { background: "oklch(0.88 0.08 310)" } }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: `relative z-10 w-full max-w-sm glass-strong rounded-[2rem] p-8 ${shake ? "animate-shake" : ""}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center -mt-16 mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-20 h-20 rounded-full glass-strong flex items-center justify-center", style: { boxShadow: "var(--shadow-glow)" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-8 h-8 text-primary", strokeWidth: 1.6 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "absolute -top-2 -right-2 w-5 h-5 text-rose animate-float", style: { color: "var(--rose)" } })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-serif text-3xl text-center text-foreground mt-2 tracking-tight", children: "A little something" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-sm text-muted-foreground mt-1.5 font-script text-lg", children: "just for you ♡" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-7", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2 text-center", children: "Whisper the word" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(KeyRound, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "password",
              value,
              onChange: (e) => setValue(e.target.value),
              placeholder: "• • • • •",
              autoFocus: true,
              className: "w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white/60 border border-white/70 text-center tracking-[0.3em] text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring/60 transition"
            }
          )
        ] }),
        error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-center text-sm text-destructive animate-fade-zoom-in", children: error })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "submit",
          className: "mt-5 w-full py-3.5 rounded-2xl font-medium text-primary-foreground transition active:scale-[0.98]",
          style: {
            background: "linear-gradient(135deg, oklch(0.78 0.14 10), oklch(0.72 0.14 340))",
            boxShadow: "0 10px 30px -8px oklch(0.7 0.18 350 / 0.5)"
          },
          children: "Unlock ✨"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-center text-[11px] text-muted-foreground/80", children: "made with care, only for you" })
    ] })
  ] });
}
const card1 = "/assets/1-q2-YGXNp.jpg";
const card2 = "/assets/2-tWIcG9cA.jpeg";
const card3 = "/assets/3-BLAdZDHD.jpg";
const card4 = "/assets/4-CHVpJEYW.jpg";
const card5 = "/assets/5-D5RecNR8.jpg";
const card6 = "/assets/6-BbgvBnDo.jpg";
const card7 = "/assets/7-IcivyXvC.jpg";
const card8 = "/assets/8-BMUVPEpv.jpg";
const card9 = "/assets/9-D0s6gR5F.jpg";
const card10 = "/assets/10-z2mPqogL.jpg";
const card11 = "/assets/11-aS8DK8Q5.jpg";
const CARDS = [
  "Hey! Miss Gungun",
  "Apka Panda this side",
  "Thoooooooooo",
  "Meri pyaari gunnu",
  "Meri badmash gunnu",
  "Meri Gusse walli gunnu",
  "Meri cutie gunnu",
  "Meri billi chashme walli gunnu",
  "Sabse pyaari merii gunnu!!",
  "Rani saiba ko meri taraf se bahuuut saara",
  "Happy Birthday"
];
const IMAGES = [
  card1,
  card2,
  card3,
  card4,
  card5,
  card6,
  card7,
  card8,
  card9,
  card10,
  card11
];
const ROTS$1 = [-3, 2, -2, 3, -4, 2, -3, 4, -2, 3, 0];
function StoryCards({ onFinish }) {
  const [idx, setIdx] = reactExports.useState(0);
  const [dir, setDir] = reactExports.useState("r");
  const total = CARDS.length;
  const touchStart = reactExports.useRef(null);
  const go = (next) => {
    if (next < 0) return;
    if (next >= total) {
      onFinish();
      return;
    }
    setDir(next > idx ? "r" : "l");
    setIdx(next);
  };
  reactExports.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") go(idx + 1);
      if (e.key === "ArrowLeft") go(idx - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  const onTouchStart = (e) => {
    touchStart.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStart.current == null) return;
    const dx = e.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(dx) > 50) go(dx < 0 ? idx + 1 : idx - 1);
    touchStart.current = null;
  };
  const text = CARDS[idx];
  const isFinal = idx === total - 1;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-dvh w-full px-5 pt-6 pb-28 flex flex-col", onTouchStart, onTouchEnd, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-1.5 rounded-full bg-white/50 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "h-full rounded-full transition-all duration-500",
          style: { width: `${(idx + 1) / total * 100}%`, background: "linear-gradient(90deg, oklch(0.78 0.14 10), oklch(0.75 0.12 320))" }
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-medium text-muted-foreground tabular-nums", children: [
        idx + 1,
        "/",
        total
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative flex-1 flex items-center justify-center mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `relative w-full max-w-sm ${dir === "r" ? "animate-slide-r" : "animate-slide-l"}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "absolute -top-4 -left-2 w-5 h-5 text-rose/70 animate-float", style: { color: "var(--rose)", ["--rot"]: "-10deg" } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "absolute top-6 -right-3 w-4 h-4 animate-float", style: { color: "oklch(0.85 0.12 60)", ["--rot"]: "15deg", animationDelay: "1s" } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "absolute bottom-20 -left-4 w-4 h-4 animate-float", style: { color: "var(--lavender)", ["--rot"]: "8deg", animationDelay: "2s" } }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "relative glass-strong rounded-[2rem] p-5 pt-6",
          style: { transform: `rotate(${ROTS$1[idx]}deg)`, transition: "transform 0.5s" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 rounded-sm rotate-[-2deg]",
                style: { background: "oklch(0.95 0.04 50 / 0.7)", boxShadow: "0 2px 6px oklch(0.7 0.05 30 / 0.15)" }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative -mt-10 -mx-2 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "relative aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-white p-2 shadow-xl mx-auto max-w-[88%]",
                  style: { transform: `rotate(${-ROTS$1[idx] * 0.6}deg)` },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: IMAGES[idx],
                        alt: "",
                        loading: "lazy",
                        className: "w-full h-full object-cover rounded-[1.1rem]"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "absolute inset-2 rounded-[1.1rem] pointer-events-none",
                        style: { background: "linear-gradient(180deg, transparent 60%, oklch(0.9 0.08 340 / 0.25))" }
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute -bottom-3 -right-1 w-12 h-12 rounded-full glass flex items-center justify-center text-lg animate-float",
                  style: { ["--rot"]: "10deg" },
                  children: ["👋", "✨", "💭", "🌸", "😼", "🔥", "🧸", "🐱", "💝", "👑", "🎂"][idx]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center pb-2 px-2", children: [
              isFinal ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h2",
                {
                  className: "font-serif text-4xl leading-tight text-balance",
                  style: { background: "linear-gradient(135deg, oklch(0.6 0.2 10), oklch(0.55 0.18 330))", WebkitBackgroundClip: "text", color: "transparent" },
                  children: text
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-2xl leading-snug text-foreground text-balance", children: text }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 h-px w-12 mx-auto", style: { background: "linear-gradient(90deg, transparent, oklch(0.75 0.12 340), transparent)" } }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 font-script text-base text-muted-foreground", children: [
                idx + 1,
                " of ",
                total
              ] })
            ] })
          ]
        }
      )
    ] }, idx) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed left-0 right-0 bottom-5 z-20 px-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-sm flex items-center justify-between gap-3 glass-strong rounded-full p-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => go(idx - 1),
          disabled: idx === 0,
          className: "w-12 h-12 rounded-full flex items-center justify-center disabled:opacity-30 active:scale-95 transition",
          "aria-label": "Previous",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-5 h-5" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "swipe ←  →" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => go(idx + 1),
          className: "w-12 h-12 rounded-full flex items-center justify-center text-primary-foreground active:scale-95 transition",
          style: { background: "linear-gradient(135deg, oklch(0.78 0.14 10), oklch(0.72 0.14 340))" },
          "aria-label": "Next",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-5 h-5" })
        }
      )
    ] }) })
  ] });
}
const memory1 = "/assets/IMG_20250608_161050_820-AR30noyG.jpg";
const memory2 = "/assets/IMG_20250608_161239_935-B4cyBgdE.jpg";
const memory3 = "/assets/IMG_20250911_230508-zX3-eSKY.jpg";
const memory4 = "/assets/IMG_20251114_180339_855-DR86FdtU.jpg";
const memory5 = "/assets/IMG_20260413_134208_608-CDRKT5Dr.jpg";
const memory6 = "/assets/Picsart_24-07-31_17-43-41-241-C_USjriw.jpg";
const memory7 = "/assets/Snapchat-1139834120-BE6raT2W.jpg";
const memory8 = "/assets/Snapchat-1826922966-BpuHqSZh.jpg";
const PHOTOS = [
  { src: memory1, caption: "that one evening ✨" },
  { src: memory2, caption: "your smile 🌸" },
  { src: memory3, caption: "special moment 💭" },
  { src: memory4, caption: "golden hour" },
  { src: memory5, caption: "us, always" },
  { src: memory6, caption: "lil moments 💫" },
  { src: memory7, caption: "memories forever" },
  { src: memory8, caption: "stars n you" }
];
const ROTS = [-3, 2, -2, 3, -3, 2, -2, 3];
function PhotoWall({ onBack, onNext }) {
  const [open, setOpen] = reactExports.useState(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-dvh w-full px-5 pt-6 pb-28", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onBack, className: "absolute top-5 left-5 z-20 glass-strong rounded-full w-11 h-11 flex items-center justify-center active:scale-95 transition", "aria-label": "Back", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-5 h-5" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mt-2 mb-5 animate-fade-zoom-in", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-script text-3xl text-foreground", children: "our little gallery" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "tap any polaroid to peek 💫" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4 max-w-md mx-auto", children: PHOTOS.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        onClick: () => setOpen(i),
        className: "glass-strong rounded-xl p-2 pb-6 active:scale-95 transition animate-fade-zoom-in",
        style: { transform: `rotate(${ROTS[i]}deg)`, animationDelay: `${i * 60}ms` },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-square overflow-hidden rounded-lg bg-white", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: p.src, alt: p.caption, loading: "lazy", className: "w-full h-full object-cover" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 font-script text-base text-foreground/80 text-center truncate", children: p.caption })
        ]
      },
      i
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed left-0 right-0 bottom-5 z-20 px-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        onClick: onNext,
        className: "mx-auto max-w-sm w-full flex items-center justify-center gap-2 py-3.5 rounded-full text-primary-foreground active:scale-[0.98] transition",
        style: { background: "linear-gradient(135deg, oklch(0.78 0.14 10), oklch(0.72 0.14 340))", boxShadow: "0 14px 40px -10px oklch(0.6 0.2 350 / 0.5)" },
        children: [
          "Continue ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
        ]
      }
    ) }),
    open !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        onClick: () => setOpen(null),
        className: "fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-md animate-fade-zoom-in",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: () => setOpen(null),
              className: "absolute top-5 right-5 w-11 h-11 rounded-full glass-strong flex items-center justify-center",
              "aria-label": "Close",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-strong rounded-2xl p-3 pb-5 max-w-sm w-full", onClick: (e) => e.stopPropagation(), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: PHOTOS[open].src, alt: PHOTOS[open].caption, className: "w-full rounded-xl" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-script text-2xl text-center mt-3 text-foreground", children: PHOTOS[open].caption })
          ] })
        ]
      }
    )
  ] });
}
const REASONS = [
  "You are attractive and beautiful, inside and out",
  "You are caring, strong, and positive even under pressure",
  "You are very extroverted and full of energy",
  "You understood me when I asked you to call me Hardik",
  "You never showed your gussa to me, even with your short temper",
  "You became a major part of my life without me even realizing it",
  "You talked with me for hours every single day",
  "You are someone I deeply admire",
  "You are genuinely special",
  "You understood me when I was struggling",
  "You tried to comfort me during hard times",
  "You came back into my life when I thought it was over",
  "You gave me hope and positivity",
  "You gave me a reason to smile",
  "You made May 10, 2026 one of the best days of my life",
  "You became one of my closest friends",
  "You are someone truly special to me",
  "You are Billo Raani, Meenki, Gunnu, Priyal, Bandri - all of them",
  "You make me feel appreciated every single day",
  "The way you exist, exactly as you are",
  "You are an amazing friend, and I'm grateful for you"
];
function Reasons({ onBack, onNext }) {
  const listRef = reactExports.useRef(null);
  const [visibleCount, setVisibleCount] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("opacity-100", "translate-y-0");
            e.target.classList.remove("opacity-0", "translate-y-4");
          }
        });
      },
      { threshold: 0.2 }
    );
    listRef.current?.querySelectorAll("[data-reason]").forEach((el) => io.observe(el));
    setVisibleCount(REASONS.length);
    return () => io.disconnect();
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-dvh w-full px-5 pt-6 pb-32", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onBack, className: "absolute top-5 left-5 z-20 glass-strong rounded-full w-11 h-11 flex items-center justify-center active:scale-95 transition", "aria-label": "Back", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-5 h-5" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mt-2 mb-6 animate-fade-zoom-in", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-script text-3xl text-foreground", children: [
        REASONS.length,
        " reasons"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "h2",
        {
          className: "font-serif text-2xl mt-1",
          style: { background: "linear-gradient(135deg, oklch(0.6 0.2 10), oklch(0.55 0.18 330))", WebkitBackgroundClip: "text", color: "transparent" },
          children: "why you're special"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-2", children: "scroll slowly, take it in 💗" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: listRef, className: "max-w-sm mx-auto space-y-3", children: [
      REASONS.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-reason": true,
          className: "opacity-0 translate-y-4 transition-all duration-700 ease-out glass-strong rounded-2xl px-5 py-4 flex items-start gap-3",
          style: { transform: `rotate(${i % 2 === 0 ? -0.6 : 0.6}deg)`, transitionDelay: `${i % 6 * 60}ms` },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium text-primary-foreground",
                style: { background: "linear-gradient(135deg, oklch(0.78 0.14 10), oklch(0.72 0.14 340))" },
                children: i + 1
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-[15px] leading-relaxed text-foreground/90 flex-1", children: r }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-4 h-4 mt-1 shrink-0", fill: "oklch(0.78 0.16 10 / 0.7)", stroke: "none" })
          ]
        },
        i
      )),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-script text-xl text-center pt-4 text-foreground/70", children: "…and a million more, gunnu ♡" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed left-0 right-0 bottom-5 z-20 px-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        onClick: onNext,
        className: "mx-auto max-w-sm w-full flex items-center justify-center gap-2 py-3.5 rounded-full text-primary-foreground active:scale-[0.98] transition",
        style: { background: "linear-gradient(135deg, oklch(0.78 0.14 10), oklch(0.72 0.14 340))", boxShadow: "0 14px 40px -10px oklch(0.6 0.2 350 / 0.5)" },
        children: [
          "Continue ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
        ]
      }
    ) })
  ] });
}
function LetterCard({ onBack, onNext }) {
  const [open, setOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-dvh w-full px-5 pt-6 pb-28 flex flex-col items-center justify-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onBack, className: "absolute top-5 left-5 z-20 glass-strong rounded-full w-11 h-11 flex items-center justify-center active:scale-95 transition", "aria-label": "Back", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-5 h-5" }) }),
    !open ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative animate-fade-zoom-in flex flex-col items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-script text-3xl text-center mb-6 text-foreground", children: "Ek chitti hai apke liye 💌" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: () => setOpen(true),
          className: "relative w-72 h-48 active:scale-95 transition animate-float",
          style: { ["--rot"]: "-2deg" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "absolute inset-0 rounded-2xl overflow-hidden",
                style: {
                  background: "linear-gradient(135deg, oklch(0.92 0.05 340), oklch(0.88 0.07 350))",
                  boxShadow: "0 20px 50px -15px oklch(0.6 0.15 350 / 0.4), inset 0 1px 0 oklch(1 0 0 / 0.6)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute inset-x-0 top-0 h-1/2",
                      style: {
                        background: "linear-gradient(180deg, oklch(0.95 0.04 340), oklch(0.9 0.06 350))",
                        clipPath: "polygon(0 0, 100% 0, 50% 100%)"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", style: { background: "linear-gradient(45deg, transparent 49%, oklch(0.86 0.07 340 / 0.5) 50%, transparent 51%)" } })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full flex items-center justify-center font-serif text-lg text-white",
                style: {
                  background: "radial-gradient(circle at 30% 30%, oklch(0.75 0.22 15), oklch(0.5 0.2 15))",
                  animation: "seal-pulse 2.5s ease-in-out infinite"
                },
                children: "G"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-8 text-sm text-muted-foreground", children: "tap to open ✨" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-lg animate-fade-zoom-in max-h-[80vh] overflow-y-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "glass-strong rounded-[2rem] p-7",
          style: { background: "linear-gradient(180deg, oklch(0.99 0.01 50 / 0.95), oklch(0.97 0.03 340 / 0.9))" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-script text-2xl text-center text-foreground mb-4", children: "Dear Gungun," }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 space-y-3 text-[15px] leading-relaxed text-foreground/85 font-serif", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "It all started when I saw you for the very first time in Jahanvi's story. It wasn't even a direct meeting, just a glimpse of your name and presence when Jahanvi posted about you visiting Mysore after many years. I felt curious… I still don't know why. I went through your Instagram profile because I wanted to see more of you. I even wanted to send you a request because you had so many posts, but I was afraid at that time. I ignored that feeling because it felt strange to be affected by just a few photos or a story." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Later, I met you in person during dance practice for the Sangeet. I was there just accompanying bhaiya, while you were there with your behne. That was our first real interaction." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: `You were very extroverted, full of energy, and you called me "baisa." I wasn't used to that, and honestly, I felt a little confused at first. The very first thing I told you after greeting you was not to call me that and instead call me by my name, Hardik. You understood, and from that day onward, you never called me that again.` }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "After the wedding, things didn't stop there. We stayed in touch through Instagram, WhatsApp, Snapchat, calls, and video calls. We talked for hours every single day. Slowly, without even realizing it, you became a major part of my life." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "You are attractive and beautiful, but more than that, you are caring, strong, and positive even under pressure. You are someone I deeply admire. You have a short temper sometimes, but somehow you never showed your gussa to me. Overall, I found someone genuinely special in you." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Somewhere in all this closeness, our friendship grew stronger. This continued for around 1.5 years. We became extremely close friends." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Meanwhile, I learned that family discussions about marriage had started. Both our families are very close. Earlier talks existed but were ignored, but this time things became serious. I was even considered as one of the options for you." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "That's when everything became emotionally complicated." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "One night, I finally gathered the courage to tell you everything I had been feeling for such a long time. I was sitting alone in my room, waiting for your response, hoping for some clarity." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "You replied that you were unsure." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "I tried to understand more and asked if there was anything wrong with me, telling you I would fix it if something was bothering you. I just needed clarity — either a reason or time — but not confusion." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: `You replied, "Let's go with the flow and we'll see later."` }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "That night, for the first time in my life, I cried alone because of someone." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "After that, I struggled a lot. I tried to distance myself, but I couldn't stay away for more than a week. You understood me and tried to comfort me, but at the same time, you also never completely let go." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Finally, I decided to settle things once and for all. On exactly May 1st at 11:11, I asked you a few simple questions. The answers I received were not what I wanted, but I respected your decision and backed away from your life forever." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "I promise I was really broken and having one of the hardest times of my life. I decided never to come back again." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "But destiny had different plans." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "You came back. And I promise, that became one of the best days of my life. Because on 10th May 2026, you came back into my life and we reconnected." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "That feeling… I don't think anything in this world can ever replace it." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Now I don't even know what to call you — Billo Raani, Meenki, Gunnu, Priyal, Bandri… maybe all of them." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Thank you for understanding me, for coming back, and for being such an important part of my life." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "P.S. I am waiting for a return gift... hope at least I will get the photo I asked for today 📸" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-script text-xl text-center pt-4", children: "Happy Birthday, Gungun ❤️" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-script text-xl text-center", children: "Happiest Happiest Birthday." })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mt-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setOpen(false), className: "flex-1 py-3 rounded-2xl glass-strong active:scale-[0.98] transition", children: "Close letter" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: onNext,
            className: "flex-1 py-3 rounded-2xl text-primary-foreground active:scale-[0.98] transition flex items-center justify-center gap-1",
            style: { background: "linear-gradient(135deg, oklch(0.78 0.14 10), oklch(0.72 0.14 340))" },
            children: [
              "Continue ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
            ]
          }
        )
      ] })
    ] })
  ] });
}
const amazonGift = "/assets/amazon-CsFESh4h.jpeg";
const GIFTS = [
  { title: "May 10, 2026 - The day we reconnected. I promise I will celebrate this day every year 💝", img: memory1, ribbon: "oklch(0.75 0.18 10)" },
  { title: "A Wish - I give you one wish you can use whenever you want. I promise I will fulfill your wish at any cost 🌟", img: memory2, ribbon: "oklch(0.7 0.16 320)" },
  { title: "I promise to stay by your side no matter how big the problem is 🤝", img: memory3, ribbon: "oklch(0.78 0.14 50)" },
  { title: "Meri cutie ke liye cute se dress book hogayi hai 👗✨", img: amazonGift, ribbon: "oklch(0.7 0.15 340)" },
  { title: "A tiny secret... You're amazing 💕", img: memory4, ribbon: "oklch(0.72 0.16 280)" },
  { title: "I am forever grateful for our friendship 💕", img: memory5, ribbon: "oklch(0.68 0.2 10)" }
];
function Scratch({ revealed, onReveal, img, ribbon, title, locked }) {
  const canvasRef = reactExports.useRef(null);
  const drawing = reactExports.useRef(false);
  const [progress, setProgress] = reactExports.useState(0);
  reactExports.useEffect(() => {
    if (revealed || locked) return;
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const rect = c.getBoundingClientRect();
    c.width = rect.width * devicePixelRatio;
    c.height = rect.height * devicePixelRatio;
    ctx.scale(devicePixelRatio, devicePixelRatio);
    const g = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    g.addColorStop(0, "#f8c5d3");
    g.addColorStop(0.5, ribbon);
    g.addColorStop(1, "#e8a8c4");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, rect.width, rect.height);
    ctx.strokeStyle = "rgba(255,255,255,0.6)";
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(rect.width / 2, 0);
    ctx.lineTo(rect.width / 2, rect.height);
    ctx.moveTo(0, rect.height / 2);
    ctx.lineTo(rect.width, rect.height / 2);
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.beginPath();
    ctx.arc(rect.width / 2, rect.height / 2, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "destination-out";
  }, [revealed, locked, ribbon]);
  const at = (e) => {
    const c = canvasRef.current;
    const r = c.getBoundingClientRect();
    const t = e.touches?.[0] ?? e;
    return { x: t.clientX - r.left, y: t.clientY - r.top };
  };
  const scratch = (e) => {
    if (!drawing.current || locked || revealed) return;
    const ctx = canvasRef.current.getContext("2d");
    const { x, y } = at(e);
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();
  };
  const end = () => {
    drawing.current = false;
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    const data = ctx.getImageData(0, 0, c.width, c.height).data;
    let cleared = 0;
    for (let i = 3; i < data.length; i += 32) if (data[i] === 0) cleared++;
    const p = cleared / (data.length / 32);
    setProgress(p);
    if (p > 0.45) onReveal();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-square rounded-[1.5rem] overflow-hidden glass-strong", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: img, alt: "", className: "absolute inset-0 w-full h-full object-cover", loading: "lazy" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-1.5 bottom-1.5 top-auto text-white flex items-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-[11px] leading-[1.3]", children: title }) }),
    !revealed && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "canvas",
        {
          ref: canvasRef,
          className: "absolute inset-0 w-full h-full touch-none",
          style: { cursor: locked ? "not-allowed" : "grab" },
          onMouseDown: (e) => {
            if (!locked) {
              drawing.current = true;
              scratch(e);
            }
          },
          onMouseMove: scratch,
          onMouseUp: end,
          onMouseLeave: end,
          onTouchStart: (e) => {
            if (!locked) {
              drawing.current = true;
              scratch(e);
            }
          },
          onTouchMove: scratch,
          onTouchEnd: end
        }
      ),
      locked && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center text-white/95 bg-black/30 backdrop-blur-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-6 h-6 mb-1" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", children: "unlock the one before" })
      ] }),
      !locked && progress < 0.05 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-0 bottom-2 text-center text-white/90 text-xs pointer-events-none animate-float", style: { ["--rot"]: "0deg" }, children: "scratch to open ✨" })
    ] })
  ] });
}
function Gifts({ onFinish, onBack }) {
  const [revealed, setRevealed] = reactExports.useState(Array(6).fill(false));
  const reveal = (i) => setRevealed((r) => r.map((v, k) => k === i ? true : v));
  const allDone = revealed.every(Boolean);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-dvh w-full px-5 pt-6 pb-28", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "w-5 h-5 text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-2xl leading-tight text-balance", children: "Meri taraf se aapke liye kuch gifts 🎁" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-5", children: "scratch each one — they unlock in order" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: GIFTS.map((g, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Scratch,
      {
        img: g.img,
        ribbon: g.ribbon,
        title: g.title,
        revealed: revealed[i],
        locked: i > 0 && !revealed[i - 1],
        onReveal: () => reveal(i)
      },
      i
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed left-0 right-0 bottom-5 px-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-sm flex gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onBack, className: "flex-1 py-3 rounded-full glass-strong active:scale-[0.98] transition", children: "Back" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: onFinish,
          disabled: !allDone,
          className: "flex-1 py-3 rounded-full text-primary-foreground disabled:opacity-50 active:scale-[0.98] transition flex items-center justify-center gap-1",
          style: { background: "linear-gradient(135deg, oklch(0.78 0.14 10), oklch(0.72 0.14 340))" },
          children: [
            allDone ? "Continue" : `${revealed.filter(Boolean).length}/6 opened`,
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
          ]
        }
      )
    ] }) })
  ] });
}
function Ending({ onRestart }) {
  const hearts = reactExports.useMemo(
    () => Array.from({ length: 14 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 12 + Math.random() * 16,
      delay: Math.random() * 8,
      duration: 10 + Math.random() * 8
    })),
    []
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-dvh w-full overflow-hidden animated-gradient flex flex-col items-center justify-center px-6 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-10 -left-20 w-72 h-72 rounded-full blur-3xl opacity-60", style: { background: "oklch(0.85 0.12 340)" } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-10 -right-16 w-80 h-80 rounded-full blur-3xl opacity-60", style: { background: "oklch(0.88 0.08 310)" } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 overflow-hidden", children: hearts.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Heart,
      {
        className: "absolute",
        fill: "oklch(0.78 0.16 10 / 0.5)",
        stroke: "none",
        style: {
          left: `${h.left}%`,
          bottom: -20,
          width: h.size,
          height: h.size,
          animation: `heart-float ${h.duration}s ease-in ${h.delay}s infinite`
        }
      },
      h.id
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-sm animate-fade-zoom-in", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-script text-2xl text-foreground/80", children: "Hope apko yeh sab pasand ayya ho" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "h1",
        {
          className: "mt-6 font-serif text-3xl leading-tight text-balance",
          style: { background: "linear-gradient(135deg, oklch(0.55 0.22 10), oklch(0.5 0.18 330))", WebkitBackgroundClip: "text", color: "transparent" },
          children: "Meri pyaari billo raani"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-[15px] leading-relaxed text-foreground/85 font-serif text-balance", children: "Happiest birthday to you again. Hope apke life mai kabhi koi problems na ayye, stay happy always. Wishing you all the happiness in the world ♡" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: onRestart,
          className: "mt-10 px-7 py-3.5 rounded-full text-primary-foreground active:scale-95 transition",
          style: {
            background: "linear-gradient(135deg, oklch(0.78 0.14 10), oklch(0.72 0.14 340))",
            boxShadow: "0 14px 40px -10px oklch(0.6 0.2 350 / 0.5)"
          },
          children: "Read Again 💖"
        }
      )
    ] })
  ] });
}
const tumsehe = "/assets/tumsehe-BdvaOARu.mp3";
const TRACK_SRC = tumsehe;
function MusicPlayer() {
  const audioRef = reactExports.useRef(null);
  const [playing, setPlaying] = reactExports.useState(false);
  const [expanded, setExpanded] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.volume = 0.35;
  }, []);
  const toggle = async () => {
    const a = audioRef.current;
    if (!a) return;
    try {
      if (playing) {
        a.pause();
        setPlaying(false);
      } else {
        await a.play();
        setPlaying(true);
      }
    } catch {
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed top-4 right-4 z-40", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("audio", { ref: audioRef, src: TRACK_SRC, loop: true, preload: "none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-strong rounded-full flex items-center gap-2 pl-1 pr-3 py-1 active:scale-95 transition",
        onClick: () => setExpanded((v) => !v),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: (e) => {
                e.stopPropagation();
                toggle();
              },
              className: "w-9 h-9 rounded-full flex items-center justify-center text-primary-foreground",
              style: { background: "linear-gradient(135deg, oklch(0.78 0.14 10), oklch(0.72 0.14 340))" },
              "aria-label": playing ? "Pause" : "Play",
              children: playing ? /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "w-4 h-4", fill: "currentColor" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-4 h-4", fill: "currentColor" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end gap-[3px] h-6 px-1", children: [0, 1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "w-[3px] rounded-full",
              style: {
                background: "linear-gradient(180deg, oklch(0.78 0.16 10), oklch(0.72 0.14 340))",
                height: playing ? "100%" : "20%",
                animation: playing ? `viz ${0.6 + i * 0.15}s ease-in-out ${i * 0.08}s infinite alternate` : "none"
              }
            },
            i
          )) }),
          expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 pr-1 animate-fade-zoom-in", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Music, { className: "w-3.5 h-3.5 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-script text-foreground/80 max-w-[100px] truncate", children: "our little song" })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `@keyframes viz { from { height: 20%; } to { height: 100%; } }` })
  ] });
}
function Index() {
  const [stage, setStage] = reactExports.useState("gate");
  if (stage === "gate") return /* @__PURE__ */ jsxRuntimeExports.jsx(PasswordGate, { onUnlock: () => setStage("story") });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-dvh w-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Particles, { count: 14 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(MusicPlayer, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "animate-fade-zoom-in", children: [
      stage === "story" && /* @__PURE__ */ jsxRuntimeExports.jsx(StoryCards, { onFinish: () => setStage("photos") }),
      stage === "photos" && /* @__PURE__ */ jsxRuntimeExports.jsx(PhotoWall, { onBack: () => setStage("story"), onNext: () => setStage("reasons") }),
      stage === "reasons" && /* @__PURE__ */ jsxRuntimeExports.jsx(Reasons, { onBack: () => setStage("photos"), onNext: () => setStage("letter") }),
      stage === "letter" && /* @__PURE__ */ jsxRuntimeExports.jsx(LetterCard, { onBack: () => setStage("reasons"), onNext: () => setStage("gifts") }),
      stage === "gifts" && /* @__PURE__ */ jsxRuntimeExports.jsx(Gifts, { onBack: () => setStage("letter"), onFinish: () => setStage("end") }),
      stage === "end" && /* @__PURE__ */ jsxRuntimeExports.jsx(Ending, { onRestart: () => setStage("story") })
    ] }, stage)
  ] });
}
export {
  Index as component
};
