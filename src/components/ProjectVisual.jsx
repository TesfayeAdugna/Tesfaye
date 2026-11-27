import { useId } from "react";

export function ProjectVisual({ projectId }) {
  const gridId = useId();

  switch (projectId) {
    case "virtual-cells":
      return (
        <svg
          viewBox="0 0 480 220"
          fill="none"
          role="img"
          aria-label="Architectural diagram of Virtual Cells unified infrastructure abstraction and workload isolation"
          className="w-full h-full"
        >
          <defs>
            <pattern
              id={gridId}
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1" cy="1" r="1" className="fill-ink-muted/20" />
            </pattern>
          </defs>
          <rect width="480" height="220" fill={`url(#${gridId})`} />

          {/* Unified Abstraction Banner */}
          <rect
            x="40"
            y="24"
            width="400"
            height="42"
            rx="8"
            className="fill-surface stroke-accent/60"
            strokeWidth="1.5"
          />
          <circle cx="62" cy="45" r="5" className="fill-accent" />
          <text
            x="78"
            y="49"
            className="fill-ink-primary font-mono"
            fontSize="11"
            fontWeight="600"
          >
            UNIFIED VIRTUAL CELL INTERFACE
          </text>
          <rect
            x="336"
            y="34"
            width="88"
            height="22"
            rx="4"
            className="fill-accent/15 stroke-accent/40"
          />
          <text
            x="380"
            y="48"
            textAnchor="middle"
            className="fill-accent font-mono"
            fontSize="9.5"
          >
            OVERLOAD GUARD
          </text>

          {/* Connecting Lines */}
          <path
            d="M120 66 V94 M240 66 V94 M360 66 V94"
            className="stroke-accent/50"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />

          {/* Isolated Workload Sandbox Layer */}
          <rect
            x="40"
            y="94"
            width="400"
            height="46"
            rx="8"
            className="fill-surface/90 stroke-line-strong"
            strokeWidth="1.2"
          />
          <rect
            x="56"
            y="105"
            width="112"
            height="24"
            rx="5"
            className="fill-subtle stroke-accent/40"
          />
          <text
            x="112"
            y="120"
            textAnchor="middle"
            className="fill-ink-secondary font-mono"
            fontSize="9.5"
          >
            SANDBOX A
          </text>
          <rect
            x="184"
            y="105"
            width="112"
            height="24"
            rx="5"
            className="fill-subtle stroke-accent/40"
          />
          <text
            x="240"
            y="120"
            textAnchor="middle"
            className="fill-ink-secondary font-mono"
            fontSize="9.5"
          >
            SANDBOX B
          </text>
          <rect
            x="312"
            y="105"
            width="112"
            height="24"
            rx="5"
            className="fill-subtle stroke-warm/50"
          />
          <text
            x="368"
            y="120"
            textAnchor="middle"
            className="fill-warm font-mono"
            fontSize="9.5"
          >
            ISOLATED EXEC
          </text>

          {/* Bottom Physical Units */}
          <path
            d="M95 140 V162 M192 140 V162 M288 140 V162 M385 140 V162"
            className="stroke-line-strong"
            strokeWidth="1.2"
          />
          {[
            { x: 40, label: "PHYS UNIT 01" },
            { x: 144, label: "PHYS UNIT 02" },
            { x: 248, label: "PHYS UNIT 03" },
            { x: 352, label: "PHYS UNIT 04" },
          ].map((node) => (
            <g key={node.label}>
              <rect
                x={node.x}
                y="162"
                width="88"
                height="34"
                rx="6"
                className="fill-surface stroke-line-strong"
              />
              <text
                x={node.x + 44}
                y="183"
                textAnchor="middle"
                className="fill-ink-muted font-mono"
                fontSize="8.8"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      );

    case "programming-assistant":
      return (
        <svg
          viewBox="0 0 480 220"
          fill="none"
          role="img"
          aria-label="Diagram of Programming Assistant GPT-4 mathematical and code verification pipeline"
          className="w-full h-full"
        >
          {/* Terminal / Evaluation Window */}
          <rect
            x="32"
            y="24"
            width="258"
            height="172"
            rx="10"
            className="fill-surface stroke-line-strong"
            strokeWidth="1.2"
          />
          <line
            x1="32"
            y1="52"
            x2="290"
            y2="52"
            className="stroke-line"
            strokeWidth="1"
          />
          <circle cx="50" cy="38" r="3.5" className="fill-ink-muted/40" />
          <circle cx="63" cy="38" r="3.5" className="fill-ink-muted/40" />
          <circle cx="76" cy="38" r="3.5" className="fill-accent/70" />
          <text
            x="92"
            y="42"
            className="fill-ink-muted font-mono"
            fontSize="9.5"
          >
            gpt4_math_eval.py
          </text>

          <text x="48" y="76" className="fill-accent font-mono" fontSize="10">
            import sympy, numpy as np
          </text>
          <text
            x="48"
            y="98"
            className="fill-ink-secondary font-mono"
            fontSize="10"
          >
            def verify_trajectory(step):
          </text>
          <text
            x="62"
            y="118"
            className="fill-ink-muted font-mono"
            fontSize="10"
          >
            res = sympy.simplify(step)
          </text>
          <text
            x="62"
            y="138"
            className="fill-ink-muted font-mono"
            fontSize="10"
          >
            assert res.is_valid
          </text>
          <rect
            x="48"
            y="156"
            width="224"
            height="24"
            rx="5"
            className="fill-accent/12 stroke-accent/40"
          />
          <text x="60" y="172" className="fill-accent font-mono" fontSize="9.5">
            ✓ 500+ MODEL FLAWS RECTIFIED
          </text>

          {/* Right Metric Cards */}
          <rect
            x="308"
            y="24"
            width="140"
            height="78"
            rx="10"
            className="fill-surface stroke-accent/50"
          />
          <text
            x="324"
            y="48"
            className="fill-ink-muted font-mono"
            fontSize="9"
          >
            UPGRADE PATH
          </text>
          <text
            x="324"
            y="72"
            className="fill-ink-primary font-mono"
            fontSize="14"
            fontWeight="700"
          >
            GPT-3.5 → 4
          </text>
          <text
            x="324"
            y="90"
            className="fill-accent font-mono"
            fontSize="9.5"
          >
            Plugin Architecture
          </text>

          <rect
            x="308"
            y="116"
            width="140"
            height="80"
            rx="10"
            className="fill-surface stroke-line-strong"
          />
          <text
            x="324"
            y="140"
            className="fill-ink-muted font-mono"
            fontSize="9"
          >
            CORE DOMAINS
          </text>
          <rect
            x="324"
            y="152"
            width="108"
            height="14"
            rx="3"
            className="fill-subtle"
          />
          <rect
            x="324"
            y="152"
            width="92"
            height="14"
            rx="3"
            className="fill-accent/40"
          />
          <rect
            x="324"
            y="172"
            width="108"
            height="14"
            rx="3"
            className="fill-subtle"
          />
          <rect
            x="324"
            y="172"
            width="80"
            height="14"
            rx="3"
            className="fill-warm/45"
          />
        </svg>
      );

    case "rateeat":
      return (
        <svg
          viewBox="0 0 480 220"
          fill="none"
          role="img"
          aria-label="Stylized mobile interface preview for RateEat item-specific review application"
          className="w-full h-full"
        >
          {/* Clean Architecture Layers on Left */}
          <rect
            x="34"
            y="30"
            width="176"
            height="160"
            rx="10"
            className="fill-surface stroke-line-strong"
          />
          <text
            x="50"
            y="54"
            className="fill-ink-muted font-mono"
            fontSize="9"
          >
            FLUTTER · CLEAN ARCH
          </text>
          {[
            { y: 68, label: "PRESENTATION · BLoC", active: true },
            { y: 106, label: "DOMAIN · USE CASES", active: false },
            { y: 144, label: "DATA · FIREBASE + MAPS", active: false },
          ].map((layer) => (
            <g key={layer.label}>
              <rect
                x="48"
                y={layer.y}
                width="148"
                height="28"
                rx="6"
                className={
                  layer.active
                    ? "fill-accent/15 stroke-accent/60"
                    : "fill-subtle stroke-line-strong"
                }
              />
              <text
                x="122"
                y={layer.y + 17}
                textAnchor="middle"
                className={
                  layer.active
                    ? "fill-accent font-mono"
                    : "fill-ink-secondary font-mono"
                }
                fontSize="8.8"
              >
                {layer.label}
              </text>
            </g>
          ))}

          {/* Stylized Phone Frame on Right */}
          <rect
            x="246"
            y="20"
            width="196"
            height="180"
            rx="16"
            className="fill-surface stroke-line-strong"
            strokeWidth="1.5"
          />
          <rect
            x="316"
            y="29"
            width="56"
            height="5"
            rx="2.5"
            className="fill-ink-muted/30"
          />

          <text
            x="266"
            y="56"
            className="fill-ink-primary font-mono"
            fontSize="11"
            fontWeight="700"
          >
            RateEat · Dish Ratings
          </text>
          <rect
            x="266"
            y="68"
            width="156"
            height="48"
            rx="8"
            className="fill-subtle stroke-line"
          />
          <circle cx="288" cy="92" r="11" className="fill-warm/25 stroke-warm/60" />
          <text
            x="308"
            y="88"
            className="fill-ink-primary font-mono"
            fontSize="9.5"
          >
            Item-Level Reviews
          </text>
          <text
            x="308"
            y="104"
            className="fill-warm font-mono"
            fontSize="8.5"
          >
            ★ 4.8 · Dish Insights
          </text>

          <rect
            x="266"
            y="128"
            width="156"
            height="54"
            rx="8"
            className="fill-subtle stroke-accent/35"
          />
          <text
            x="280"
            y="148"
            className="fill-ink-muted font-mono"
            fontSize="8.5"
          >
            FIGMA UI COVERAGE
          </text>
          <rect
            x="280"
            y="158"
            width="128"
            height="10"
            rx="5"
            className="fill-surface"
          />
          <rect
            x="280"
            y="158"
            width="90"
            height="10"
            rx="5"
            className="fill-accent"
          />
        </svg>
      );

    case "erdata":
      return (
        <svg
          viewBox="0 0 480 220"
          fill="none"
          role="img"
          aria-label="System architecture diagram for Erdata humanitarian web and mobile aid platform"
          className="w-full h-full"
        >
          {/* Left Clients */}
          <rect
            x="32"
            y="34"
            width="126"
            height="64"
            rx="8"
            className="fill-surface stroke-accent/50"
          />
          <text
            x="95"
            y="62"
            textAnchor="middle"
            className="fill-ink-primary font-mono"
            fontSize="10"
            fontWeight="600"
          >
            FLUTTER APP
          </text>
          <text
            x="95"
            y="80"
            textAnchor="middle"
            className="fill-ink-muted font-mono"
            fontSize="8.5"
          >
            Mobile Aid Client
          </text>

          <rect
            x="32"
            y="122"
            width="126"
            height="64"
            rx="8"
            className="fill-surface stroke-line-strong"
          />
          <text
            x="95"
            y="150"
            textAnchor="middle"
            className="fill-ink-primary font-mono"
            fontSize="10"
            fontWeight="600"
          >
            WEB PORTAL
          </text>
          <text
            x="95"
            y="168"
            textAnchor="middle"
            className="fill-ink-muted font-mono"
            fontSize="8.5"
          >
            Global Donor Access
          </text>

          {/* Flow Paths */}
          <path
            d="M158 66 H196 V110 H218 M158 154 H196 V110"
            className="stroke-accent/60"
            strokeWidth="1.5"
          />

          {/* Spring Boot Core */}
          <rect
            x="218"
            y="66"
            width="116"
            height="88"
            rx="10"
            className="fill-accent/12 stroke-accent/60"
            strokeWidth="1.5"
          />
          <text
            x="276"
            y="102"
            textAnchor="middle"
            className="fill-accent font-mono"
            fontSize="10.5"
            fontWeight="700"
          >
            SPRING BOOT
          </text>
          <text
            x="276"
            y="120"
            textAnchor="middle"
            className="fill-ink-secondary font-mono"
            fontSize="8.8"
          >
            REST API + MySQL
          </text>

          {/* Right Impact Hub */}
          <path
            d="M334 110 H364"
            className="stroke-warm/70"
            strokeWidth="1.5"
          />
          <rect
            x="364"
            y="54"
            width="86"
            height="112"
            rx="10"
            className="fill-surface stroke-warm/50"
          />
          <circle cx="407" cy="92" r="14" className="fill-warm/20 stroke-warm/60" />
          <text
            x="407"
            y="96"
            textAnchor="middle"
            className="fill-warm font-mono"
            fontSize="10"
            fontWeight="700"
          >
            ADD
          </text>
          <text
            x="407"
            y="126"
            textAnchor="middle"
            className="fill-ink-primary font-mono"
            fontSize="8.5"
          >
            ADDIS ABABA
          </text>
          <text
            x="407"
            y="142"
            textAnchor="middle"
            className="fill-ink-muted font-mono"
            fontSize="8"
          >
            AID NETWORK
          </text>
        </svg>
      );

    case "agenagn":
      return (
        <svg
          viewBox="0 0 480 220"
          fill="none"
          role="img"
          aria-label="Wireframe preview of Agenagn peer-to-peer secondhand marketplace"
          className="w-full h-full"
        >
          <rect
            x="38"
            y="22"
            width="404"
            height="176"
            rx="10"
            className="fill-surface stroke-line-strong"
          />
          {/* Browser Header */}
          <line
            x1="38"
            y1="52"
            x2="442"
            y2="52"
            className="stroke-line"
            strokeWidth="1"
          />
          <text
            x="56"
            y="41"
            className="fill-ink-primary font-mono"
            fontSize="10"
            fontWeight="600"
          >
            AGENAGN · P2P MARKETPLACE
          </text>
          <rect
            x="294"
            y="30"
            width="132"
            height="15"
            rx="4"
            className="fill-subtle stroke-line"
          />
          <text
            x="304"
            y="40.5"
            className="fill-ink-muted font-mono"
            fontSize="8"
          >
            Search listings...
          </text>

          {/* 3 Listing Wireframe Cards */}
          {[
            { x: 56, tag: "ELECTRONICS", accent: true },
            { x: 184, tag: "VEHICLES", accent: false },
            { x: 312, tag: "HOME & GEAR", accent: false },
          ].map((item) => (
            <g key={item.tag}>
              <rect
                x={item.x}
                y="68"
                width="112"
                height="112"
                rx="8"
                className="fill-subtle stroke-line-strong"
              />
              <rect
                x={item.x + 10}
                y="78"
                width="92"
                height="46"
                rx="5"
                className={
                  item.accent
                    ? "fill-accent/15 stroke-accent/40"
                    : "fill-surface stroke-line"
                }
              />
              <text
                x={item.x + 56}
                y="105"
                textAnchor="middle"
                className={
                  item.accent
                    ? "fill-accent font-mono"
                    : "fill-ink-muted font-mono"
                }
                fontSize="8.5"
              >
                {item.tag}
              </text>
              <rect
                x={item.x + 10}
                y="134"
                width="68"
                height="8"
                rx="3"
                className="fill-ink-muted/30"
              />
              <rect
                x={item.x + 10}
                y="148"
                width="48"
                height="8"
                rx="3"
                className="fill-ink-muted/20"
              />
              <rect
                x={item.x + 10}
                y="162"
                width="92"
                height="10"
                rx="3"
                className="fill-accent/20"
              />
            </g>
          ))}
        </svg>
      );

    default:
      return (
        <svg
          viewBox="0 0 480 220"
          fill="none"
          role="img"
          aria-label="Machine learning inference diagram for Disease Prediction System"
          className="w-full h-full"
        >
          {/* Input Symptoms */}
          <rect
            x="30"
            y="42"
            width="118"
            height="136"
            rx="9"
            className="fill-surface stroke-line-strong"
          />
          <text
            x="89"
            y="64"
            textAnchor="middle"
            className="fill-ink-muted font-mono"
            fontSize="8.5"
          >
            SYMPTOM VECTOR
          </text>
          {[80, 106, 132, 154].map((y, idx) => (
            <rect
              key={y}
              x="44"
              y={y}
              width="90"
              height="16"
              rx="4"
              className={
                idx % 2 === 0
                  ? "fill-accent/15 stroke-accent/40"
                  : "fill-subtle stroke-line"
              }
            />
          ))}

          {/* Arrows */}
          <path
            d="M148 110 H182"
            className="stroke-accent/60"
            strokeWidth="1.5"
          />

          {/* ML Classifier */}
          <rect
            x="182"
            y="58"
            width="116"
            height="104"
            rx="10"
            className="fill-accent/12 stroke-accent/60"
            strokeWidth="1.5"
          />
          <text
            x="240"
            y="96"
            textAnchor="middle"
            className="fill-accent font-mono"
            fontSize="10"
            fontWeight="700"
          >
            SCIKIT-LEARN
          </text>
          <text
            x="240"
            y="114"
            textAnchor="middle"
            className="fill-ink-secondary font-mono"
            fontSize="9"
          >
            Trained Model
          </text>
          <text
            x="240"
            y="136"
            textAnchor="middle"
            className="fill-ink-secondary font-mono"
            fontSize="8.5"
          >
            Django API
          </text>

          {/* Arrows */}
          <path
            d="M298 110 H332"
            className="stroke-accent/60"
            strokeWidth="1.5"
          />

          {/* Output Probabilities */}
          <rect
            x="332"
            y="42"
            width="118"
            height="136"
            rx="9"
            className="fill-surface stroke-line-strong"
          />
          <text
            x="391"
            y="64"
            textAnchor="middle"
            className="fill-ink-muted font-mono"
            fontSize="8.5"
          >
            P(DISEASE | X)
          </text>
          {[
            { y: 84, w: 84, fill: "fill-accent" },
            { y: 114, w: 54, fill: "fill-accent/55" },
            { y: 144, w: 32, fill: "fill-ink-muted/40" },
          ].map((bar) => (
            <g key={bar.y}>
              <rect
                x="346"
                y={bar.y}
                width="90"
                height="14"
                rx="4"
                className="fill-subtle"
              />
              <rect
                x="346"
                y={bar.y}
                width={bar.w}
                height="14"
                rx="4"
                className={bar.fill}
              />
            </g>
          ))}
        </svg>
      );
  }
}
