/**
 * TEMPLAT OG GUNARA — satu identitas untuk semua halaman (Day 14).
 * Semua opengraph-image.tsx memakai templat ini sehingga tautan yang dibagikan
 * di sosial media memancarkan frame blueprint navy-amber yang sama dengan
 * generator OG artikel CMS (api/cms/og) — satu bahasa visual, dua mesin.
 */

const NAVY = "#060d1f";
const SURFACE = "#0a1628";
const LINE = "#1b3455";
const MUTED = "#5c87b8";
const AMBER = "#f5b53d";
const SNOW = "#e6eef8";

export interface InputOg {
  kicker: string;
  judul: string;
  sub?: string;
}

export function TemplatOg({ kicker, judul, sub }: InputOg) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: NAVY,
        padding: 56,
        position: "relative",
      }}
    >
      {/* Bingkai ganda ala blueprint Gunara — sama dengan OG artikel */}
      <div
        style={{
          position: "absolute",
          inset: 24,
          border: `2px solid ${LINE}`,
          borderRadius: 28,
          display: "flex",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 34,
          border: `1px solid ${LINE}`,
          borderRadius: 20,
          opacity: 0.6,
          display: "flex",
        }}
      />

      {/* Kepala: monogram + nama */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 16,
              background: SURFACE,
              border: `2px solid ${LINE}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 26,
                height: 26,
                borderRadius: "50%",
                border: `5px solid ${AMBER}`,
                display: "flex",
              }}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontFamily: "sans-serif",
                fontWeight: 700,
                fontSize: 22,
                letterSpacing: "0.18em",
                color: SNOW,
              }}
            >
              GUNARA
            </span>
            <span style={{ fontFamily: "monospace", fontSize: 13, letterSpacing: "0.22em", color: MUTED }}>
              .WEB.ID
            </span>
          </div>
        </div>
        <span
          style={{
            fontFamily: "monospace",
            fontSize: 16,
            letterSpacing: "0.2em",
            color: MUTED,
            border: `1px solid ${LINE}`,
            borderRadius: 999,
            padding: "10px 22px",
          }}
        >
          {kicker}
        </span>
      </div>

      {/* Badan: judul besar */}
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div
          style={{
            fontFamily: "sans-serif",
            fontWeight: 800,
            fontSize: judul.length > 44 ? 56 : 68,
            lineHeight: 1.15,
            color: SNOW,
            maxWidth: 980,
          }}
        >
          {judul}
        </div>
        {sub ? (
          <div style={{ fontFamily: "sans-serif", fontSize: 26, color: MUTED, maxWidth: 900 }}>
            {sub}
          </div>
        ) : null}
      </div>

      {/* Kaki: mantra brand */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "monospace", fontSize: 15, letterSpacing: "0.14em", color: MUTED }}>
          STRUKTUR SEBELUM KARYA · SISTEM SEBELUM SKALA
        </span>
        <span
          style={{
            fontFamily: "monospace",
            fontSize: 15,
            color: NAVY,
            background: AMBER,
            borderRadius: 999,
            padding: "8px 20px",
            fontWeight: 700,
          }}
        >
          V → K → A → D → P → S → M → L → E
        </span>
      </div>
    </div>
  );
}
