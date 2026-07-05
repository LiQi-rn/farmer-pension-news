"use client";

import { useEffect,useState } from "react";
import { scenes } from "../data/content";

export default function Home() {
const [index, setIndex] = useState(0);
const [navOpen, setNavOpen] = useState(true);
const [compareRevealed, setCompareRevealed] = useState(false);
const [hotSearchRevealed, setHotSearchRevealed] = useState(false);
const [agingRevealed, setAgingRevealed] = useState(false);
const [painRevealed, setPainRevealed] = useState(false);
const [ledgerRevealed, setLedgerRevealed] = useState(false);
const [trapRevealed, setTrapRevealed] = useState(false);
const [investmentRevealed, setInvestmentRevealed] = useState(false);
const [toolkitRevealed, setToolkitRevealed] = useState(false);
const [isChangingScene, setIsChangingScene] = useState(false);
const scene = scenes[index];
  const changeScene = (nextIndex) => {
  if (nextIndex === index) return;
  if (nextIndex < 0 || nextIndex >= scenes.length) return;
  if (isChangingScene) return;

  setIsChangingScene(true);

  setTimeout(() => {
    setIndex(nextIndex);
    setCompareRevealed(false);
    setHotSearchRevealed(false);
    setAgingRevealed(false);
    setPainRevealed(false);
    setLedgerRevealed(false);
    setTrapRevealed(false);
    setInvestmentRevealed(false);
    setToolkitRevealed(false);

    setTimeout(() => {
      setIsChangingScene(false);
    }, 120);
  }, 420);
};

  const goToScene = (i) => {
    setIndex(i);
    
  };

 const handlePageClick = (event) => {
  const clickX = event.clientX;
  const screenMiddle = window.innerWidth / 2;
  const isRightSide = clickX > screenMiddle;
  const isLeftSide = clickX <= screenMiddle;

  // 第一幕：第一次点击右侧，只揭示数据卡，不翻页
  if (isRightSide && scene.visualType === "compare" && !compareRevealed) {
    setCompareRevealed(true);
    return;
  }

  // 第二幕：第一次点击右侧，只揭示顶部三句话，不翻页
  if (isRightSide && scene.visualType === "keywords" && !hotSearchRevealed) {
    setHotSearchRevealed(true);
    return;
  }

  // 第三幕：第一次点击右侧，只揭示老龄化核心数据，不翻页
  if (isRightSide && scene.navId === "03" && !agingRevealed) {
    setAgingRevealed(true);
    return;
  }

  // 第四幕：第一次点击右侧，只揭示医疗与照护压力，不翻页
  if (isRightSide && scene.navId === "04" && !painRevealed) {
    setPainRevealed(true);
    return;
  }

  // 第五幕：第一次点击右侧，翻开历史账本，不翻页
if (isRightSide && scene.navId === "05" && !ledgerRevealed) {
  setLedgerRevealed(true);
  return;
}
// 第七幕：第一次点击右侧，展开福利陷阱证据卡，不翻页
if (isRightSide && scene.navId === "07" && !trapRevealed) {
  setTrapRevealed(true);
  return;
}
// 第八幕：第一次点击右侧，点亮投资链条，不翻页
if (isRightSide && scene.navId === "08" && !investmentRevealed) {
  setInvestmentRevealed(true);
  return;
}
// 第九幕：第一次点击右侧，展开破局工具箱，不翻页
if (isRightSide && scene.navId === "09" && !toolkitRevealed) {
  setToolkitRevealed(true);
  return;
}

  // 右侧点击：进入下一幕
  if (isRightSide && index < scenes.length - 1) {
    changeScene(index + 1);
    return;
  }

  // 左侧点击：返回上一幕
  if (isLeftSide && index > 0) {
    changeScene(index - 1);
  }
};

  const bg = scene.dark ? "#0f0f0f" : "#faf7f2";
  const color = scene.dark ? "#ffffff" : "#171717";

  return (
   <main
   
  onClick={handlePageClick}
  style={{
    minHeight: "100vh",
      background:
      scene.visualType === "compare"
    ? "url('/images/01-bg.jpg') center center / cover no-repeat"
    : bg,
    color,
        cursor:"pointer",
        fontFamily:
          'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        transition: "background 0.35s ease, color 0.35s ease",
      }}
    >
      {/* 黑色幕间过渡层 */}
<div
  style={{
    position: "fixed",
    inset: 0,
    background: "#000",
    opacity: isChangingScene ? 1 : 0,
    pointerEvents: "none",
    zIndex: 9998,
    transition: "opacity 0.42s ease",
  }}
/>
  {navOpen ? (
  <nav
    onClick={(event) => event.stopPropagation()}
    style={{
      position: "fixed",
      top: 22,
      left: 22,
      zIndex: 10,
      width: 220,
      padding: 14,
      borderRadius: 24,
      background: scene.dark ? "rgba(255,255,255,0.10)" : "rgba(255,255,255,0.72)",
      backdropFilter: "blur(16px)",
      boxShadow: scene.dark
        ? "0 20px 70px rgba(0,0,0,0.28)"
        : "0 20px 70px rgba(80,50,20,0.10)",
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 12,
        paddingLeft: 8,
      }}
    >
      <div
        style={{
          fontSize: 12,
          letterSpacing: "0.18em",
          color: scene.dark ? "#ffffff99" : "#7a6a5b",
        }}
      >
        CHAPTERS
      </div>

      <button
        onClick={() => setNavOpen(false)}
        title="收起导航"
        style={{
          width: 28,
          height: 28,
          borderRadius: "50%",
          border: "none",
          cursor: "pointer",
          background: scene.dark ? "rgba(255,255,255,0.16)" : "rgba(0,0,0,0.08)",
          color: scene.dark ? "#fff" : "#111",
          fontWeight: 900,
        }}
      >
        ×
      </button>
    </div>

    <div style={{ display: "grid", gap: 6 }}>
      {scenes.map((item, i) => (
        <button
          key={item.id}
          onClick={() => goToScene(i)}
          title={item.title}
          style={{
            display: "grid",
            gridTemplateColumns: "30px 1fr",
            alignItems: "center",
            gap: 8,
            width: "100%",
            border: "none",
            borderRadius: 14,
            padding: "8px 10px",
            cursor: "pointer",
            textAlign: "left",
            background:
              i === index
                ? "#d89b3d"
                : scene.dark
                ? "rgba(255,255,255,0.08)"
                : "rgba(0,0,0,0.04)",
            color:
              i === index
                ? "#111"
                : scene.dark
                ? "#ffffffcc"
                : "#2a2118",
            fontWeight: i === index ? 800 : 600,
          }}
        >
          <span
            style={{
              fontVariantNumeric: "tabular-nums",
              opacity: i === index ? 1 : 0.65,
            }}
          >
            {item.navId}
          </span>

          <span
            style={{
              overflow: "hidden",
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
              fontSize: 13,
            }}
          >
            {item.navLabel}
          </span>
        </button>
      ))}
    </div>
  </nav>
) : (
  <button
    onClick={(event) => {
      event.stopPropagation();
      setNavOpen(true);
    }}
    title="展开章节导航"
    style={{
      position: "fixed",
      top: 22,
      left: 22,
      zIndex: 10,
      width: 48,
      height: 48,
      borderRadius: "50%",
      border: "none",
      cursor: "pointer",
      background: scene.dark ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.78)",
      color: scene.dark ? "#fff" : "#111",
      backdropFilter: "blur(16px)",
      boxShadow: scene.dark
        ? "0 20px 70px rgba(0,0,0,0.28)"
        : "0 20px 70px rgba(80,50,20,0.12)",
      fontSize: 22,
      fontWeight: 900,
    }}
  >
    ☰
  </button>
)}

<div
  style={{
    opacity: isChangingScene ? 0 : 1,
    transform: isChangingScene ? "translateY(10px)" : "translateY(0)",
    transition: "opacity 0.42s ease, transform 0.42s ease",
  }}
>
  {scene.visualType === "cover" ? (
  <CoverScene scene={scene} navOpen={navOpen} />
) : scene.visualType === "keywords" ? (
  <HotSearchScene
    scene={scene}
    navOpen={navOpen}
    hotSearchRevealed={hotSearchRevealed}
  />
) : scene.navId === "03" ? (
  <AgingScene
    scene={scene}
    navOpen={navOpen}
    agingRevealed={agingRevealed}
  />
) : scene.navId === "04" ? (
  <PainScene
    scene={scene}
    navOpen={navOpen}
    painRevealed={painRevealed}
  />
) : scene.navId === "05" ? (
  <LedgerScene
    scene={scene}
    navOpen={navOpen}
    ledgerRevealed={ledgerRevealed}
  />
) : scene.navId === "06" ? (
  <TypewriterScene scene={scene} navOpen={navOpen} />
) : scene.navId === "07" ? (
  <TrapScene
    scene={scene}
    navOpen={navOpen}
    trapRevealed={trapRevealed}
  />
) : scene.navId === "08" ? (
  <InvestmentScene
    scene={scene}
    navOpen={navOpen}
    investmentRevealed={investmentRevealed}
  />
) : scene.navId === "09" ? (
  <ToolkitScene
    scene={scene}
    navOpen={navOpen}
    toolkitRevealed={toolkitRevealed}
  />
) : scene.navId === "10" ? (
  <EndingScene scene={scene} navOpen={navOpen} />
) : (
  <section
      style={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: "1.1fr 0.9fr",
        alignItems: "center",
        gap: scene.visualType === "compare" ? 48 : 60,
        padding: navOpen ? "120px 8vw 80px 300px" : "120px 8vw 80px 120px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div>
        <p
          style={{
            letterSpacing: "0.28em",
            fontSize: 13,
            color: scene.dark ? "#ffffff99" : "#6b6257",
            marginBottom: 24,
          }}
        >
          {scene.kicker}
        </p >

        <h1
          style={{
            fontSize:
              scene.visualType === "compare"
                ? "clamp(58px, 6vw, 92px)"
                : "clamp(42px, 6vw, 82px)",
            lineHeight: 1.05,
            margin: 0,
            letterSpacing: "-0.05em",
          }}
        >
          {scene.title}
        </h1>

        <p
          style={{
            marginTop: 28,
            fontSize: "clamp(18px, 2vw, 26px)",
            lineHeight: 1.6,
            color: scene.dark ? "#ffffffcc" : "#4c4339",
            maxWidth: 720,
          }}
        >
          {scene.subtitle}
        </p >

        <p
          style={{
            marginTop: 28,
            fontSize: 18,
            lineHeight: 1.9,
            color: scene.dark ? "#ffffffb3" : "#554b42",
            maxWidth: 680,
          }}
        >
          {scene.body}
        </p >
      </div>

      <Visual scene={scene} index={index} compareRevealed={compareRevealed} />
    </section>
  )}
</div>

      <div
  style={{
    position: "fixed",
    right: 28,
    bottom: 24,
    textAlign: "right",
    color: scene.dark ? "#ffffff99" : "#6b6257",
    pointerEvents: "none",
  }}
>
  <div style={{ fontSize: 14, marginBottom: 6 }}>
    点击左侧返回 · 点击右侧继续
  </div>

  <div style={{ fontSize: 14, fontWeight: 700 }}>
    {scene.navId}/10
  </div>
</div>
    </main>
  );
}

function Visual({ scene, index,compareRevealed }) {
  if (scene.visualType === "typewriter") {
    return (
      <div
        style={{
          minHeight: 460,
          borderRadius: 36,
          background: "linear-gradient(135deg, #1c1c1c, #050505)",
          boxShadow: "0 30px 90px rgba(0,0,0,0.45)",
          padding: 42,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "1px solid rgba(255,255,255,0.12)",
        }}
      >
        <div
          style={{
            fontFamily: "serif",
            fontSize: 30,
            lineHeight: 1.8,
            color: "#f6ead8",
            maxWidth: 560,
          }}
        >
          <p style={{ margin: 0 }}>“他们曾用弯曲的脊梁，</p >
          <p style={{ margin: 0 }}>撑起工业化的第一根钢梁。”</p >
          <p
            style={{
              marginTop: 34,
              fontSize: 16,
              color: "#d89b3d",
              letterSpacing: "0.18em",
            }}
          >
            时代反哺 · 示例打字视觉区
          </p >
        </div>
      </div>
    );
  }
  if (scene.visualType === "compare") {
  if (!compareRevealed) {
    return <CompareHidden />;
  }

  return <CompareVisual scene={scene} />;
}

  if (scene.visualType === "keywords") {
  return <HotSearchVisual scene={scene} />;
}

  if (scene.visualType === "cards" || scene.visualType === "policy") {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {scene.cards.map((card) => (
          <div
            key={card}
            style={{
              minHeight: 150,
              padding: 24,
              borderRadius: 24,
              background: "#ffffff",
              boxShadow: "0 24px 80px rgba(0,0,0,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: 800,
              textAlign: "center",
            }}
          >
            {card}
          </div>
        ))}
      </div>
    );
  }

  if (scene.visualType === "timeline") {
    return (
      <div style={visualBox(scene.dark)}>
        {scene.timeline.map((item, i) => (
          <div key={item} style={{ display: "flex", gap: 16, alignItems: "center", margin: "18px 0" }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: "50%",
                background: "#d89b3d",
                color: "#111",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 900,
              }}
            >
              {i + 1}
            </div>
            <p style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>{item}</p >
          </div>
        ))}
      </div>
    );
  }

  if (scene.visualType === "debate") {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <DebateCard title="高福利陷阱？" text="示例观点：保障提高是否会带来财政压力。" />
        <DebateCard title="公共投资？" text="示例观点：养老支出也可能转化为消费与社会稳定。" dark />
      </div>
    );
  }

  if (scene.visualType === "balance") {
    return (
      <div style={visualBox(scene.dark)}>
        <p style={{ fontSize: 22, fontWeight: 800, marginBottom: 24 }}>历史贡献</p >
        <div style={{ height: 4, background: "#d89b3d", width: "80%", margin: "0 auto" }} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 28 }}>
          <span>农业税</span>
          <span>工农剪刀差</span>
          <span>义务工</span>
        </div>
      </div>
    );
  }

  return (
    <div style={visualBox(scene.dark)}>
      <p
        style={{
          fontSize: 90,
          fontWeight: 900,
          margin: 0,
          color: scene.dark ? "#ffffff" : "#2a2118",
        }}
      >
        {String(index + 1).padStart(2, "0")}
      </p >
      <p
        style={{
          fontSize: 18,
          color: scene.dark ? "#ffffff99" : "#6b6257",
          marginTop: 12,
          textAlign: "center",
        }}
      >
        视觉占位区：后续可替换为图片、图表或交互模块
      </p >
    </div>
  );
}

function NumberCard({ label, value, unit, dark }) {
  return (
    <div
      style={{
        padding: 30,
        borderRadius: 28,
        background: dark ? "#111" : "#ffffff",
        color: dark ? "#ffffff" : "#111",
        boxShadow: dark
          ? "0 24px 80px rgba(0,0,0,0.24)"
          : "0 24px 80px rgba(0,0,0,0.08)",
      }}
    >
      <p style={{ margin: 0, color: dark ? "#ffffff99" : "#777" }}>{label}</p >
      <p style={{ margin: "10px 0 0", fontSize: 58, fontWeight: 900 }}>
        {value}
      </p >
      <p style={{ margin: 0, color: dark ? "#ffffff99" : "#777" }}>{unit}</p >
    </div>
  );
}

function DebateCard({ title, text, dark }) {
  return (
    <div
      style={{
        minHeight: 260,
        padding: 28,
        borderRadius: 28,
        background: dark ? "#111" : "#ffffff",
        color: dark ? "#fff" : "#111",
        boxShadow: "0 24px 80px rgba(0,0,0,0.1)",
      }}
    >
      <h3 style={{ fontSize: 28 }}>{title}</h3>
      <p style={{ lineHeight: 1.8, color: dark ? "#ffffffaa" : "#666" }}>{text}</p >
    </div>
  );
}

function visualBox(dark) {
  return {
    height: 460,
    borderRadius: 36,
    background: dark
      ? "linear-gradient(135deg, #2b2b2b, #111)"
      : "linear-gradient(135deg, #ffffff, #efe5d6)",
    boxShadow: dark
      ? "0 30px 90px rgba(0,0,0,0.35)"
      : "0 30px 90px rgba(80,50,20,0.12)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: 40,
    position: "relative",
    overflow: "hidden",
  };
}
function CoverScene({ scene, navOpen }) {
  return (
    <section
      style={{
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        padding: navOpen ? "120px 8vw 80px 300px" : "120px 8vw 80px 120px",
        display: "flex",
        alignItems: "center",
        backgroundImage: "url('/images/cover-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* 暗色遮罩：保证文字清晰 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.48) 38%, rgba(0,0,0,0.18) 72%, rgba(0,0,0,0.20) 100%)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      {/* 暗角：增强新闻专题质感 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.18) 52%, rgba(0,0,0,0.66) 100%)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      {/* 正文 */}
      <div
        style={{
          position: "relative",
          zIndex: 3,
          maxWidth: 1080,
        }}
      >
        <h1
          style={{
            fontSize: "clamp(72px, 8.6vw, 142px)",
            lineHeight: 1.02,
            margin: 0,
            color: "#f8efe3",
            letterSpacing: "-0.07em",
            fontFamily: "serif",
            textShadow: "0 12px 48px rgba(0,0,0,0.55)",
          }}
        >
          中国农民养老的
          <br />
          制度突围
        </h1>

        <p
          style={{
            marginTop: 34,
            fontSize: "clamp(22px, 2.2vw, 34px)",
            lineHeight: 1.5,
            color: "#e1b36d",
            fontWeight: 700,
            textShadow: "0 8px 32px rgba(0,0,0,0.45)",
          }}
        >
          从 163 元到 3500 元：一场关于晚年、贡献与公平的追问
        </p >

        <div
          style={{
            width: 92,
            height: 2,
            background: "#d89b3d",
            marginTop: 26,
            marginBottom: 26,
          }}
        />

        <p
          style={{
            maxWidth: 850,
            fontSize: 21,
            lineHeight: 1.8,
            color: "rgba(255,255,255,0.88)",
            textShadow: "0 8px 32px rgb(0, 0, 0)",
          }}
        >
          当城市退休职工在公园晨练时，70岁的农村老人依然习惯性地走向田间。
        </p >
      </div>
    </section>
  );
}
function CompareVisual({ scene }) {
  const rural = scene.data.rural;
  const urban = scene.data.urban;
  const ratio = Math.round(urban / rural);
  const ruralPercent = Math.max((rural / 4000) * 100, 7);
  const urbanPercent = (urban / 4000) * 100;

  return (
    <>
    <style>
      {`
        @keyframes compareCardFadeIn {
          from {
            opacity: 0;
            transform: translateY(22px) scale(0.985);
            filter: blur(4px);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);
          }
        }
      `}
    </style>

    <div
      style={{
        position: "relative",
        padding: 38,
        borderRadius: 34,
        background: "rgba(255, 252, 245, 0.86)",
        boxShadow: "0 34px 110px rgba(92, 62, 28, 0.20)",
        border: "1px solid rgba(120, 82, 38, 0.14)",
        backdropFilter: "blur(10px)",
        overflow: "hidden",
        animation: "compareCardFadeIn 0.72s ease forwards",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.34), rgba(255,255,255,0.06))",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", zIndex: 2 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            alignItems: "center",
            gap: 28,
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: "clamp(72px, 6.4vw, 112px)",
                lineHeight: 1,
                fontWeight: 950,
                color: "#a26321",
                letterSpacing: "-0.075em",
              }}
            >
              {rural}
            </div>

            <div
              style={{
                marginTop: 8,
                fontSize: 22,
                color: "#251d14",
                fontWeight: 850,
              }}
            >
              元 / 月
            </div>

            <div
              style={{
                marginTop: 12,
                color: "#6f6255",
                fontSize: 17,
                fontWeight: 750,
              }}
            >
              农村老人基础养老金
            </div>
          </div>

          <div
            style={{
              width: 1,
              height: 128,
              background:
                "linear-gradient(to bottom, transparent, rgba(92,62,28,0.26), transparent)",
              position: "relative",
            }}
          >
            <span
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                background: "rgba(249, 241, 222, 0.94)",
                padding: "8px 10px",
                borderRadius: 999,
                fontSize: 24,
                color: "#7a6a5b",
                fontWeight: 950,
              }}
            >
              VS
            </span>
          </div>

          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: "clamp(72px, 6.4vw, 112px)",
                lineHeight: 1,
                fontWeight: 950,
                color: "#1c1c1c",
                letterSpacing: "-0.075em",
              }}
            >
              {urban}
            </div>

            <div
              style={{
                marginTop: 8,
                fontSize: 22,
                color: "#2a2118",
                fontWeight: 850,
              }}
            >
              元 / 月
            </div>

            <div
              style={{
                marginTop: 12,
                color: "#6f6255",
                fontSize: 17,
                fontWeight: 750,
              }}
            >
              城镇职工月均养老金
            </div>
          </div>
        </div>

        <div
          style={{
            height: 1,
            background:
              "linear-gradient(90deg, transparent, rgba(120,82,38,0.30), transparent)",
            margin: "34px 0 26px",
          }}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "180px 1fr",
            gap: 28,
            alignItems: "center",
          }}
        >
          <div>
            <p
              style={{
                margin: 0,
                color: "#6f6255",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              差距约
            </p >

            <p
              style={{
                margin: "4px 0 0",
                fontSize: 64,
                lineHeight: 1,
                color: "#a26321",
                fontWeight: 950,
                letterSpacing: "-0.06em",
              }}
            >
              {ratio}倍
            </p >
          </div>

          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                color: "#4d443c",
                fontSize: 15,
                fontWeight: 850,
                marginBottom: 10,
              }}
            >
              <span>农村老人 {rural} 元/月</span>
              <span>城镇职工 {urban} 元/月</span>
            </div>

            <div
              style={{
                height: 30,
                borderRadius: 999,
                background: "rgba(70,50,30,0.12)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${urbanPercent}%`,
                  height: "100%",
                  background: "linear-gradient(90deg, #242424, #3d352e)",
                  borderRadius: 999,
                }}
              />

              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: `${ruralPercent}%`,
                  height: "100%",
                  background: "linear-gradient(90deg, #b47429, #d8a15a)",
                  borderRadius: 999,
                  boxShadow: "0 0 24px rgba(216,155,61,0.42)",
                }}
              />
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(5, 1fr)",
                marginTop: 10,
                color: "#9a9188",
                fontSize: 13,
              }}
            >
              <span>0</span>
              <span>1000</span>
              <span>2000</span>
              <span>3000</span>
              <span style={{ textAlign: "right" }}>4000</span>
            </div>
          </div>
        </div>

        <div
  style={{
    marginTop: 30,
    padding: "18px 24px",
    borderRadius: 20,
    background: "rgba(255,255,255,0.58)",
    border: "1px solid rgba(120,82,38,0.10)",
    textAlign: "center",
  }}
>
  <p
    style={{
      margin: 0,
      color: "#8a5a25",
      fontSize: 16,
      lineHeight: 1.9,
      fontWeight: 850,
    }}
  >
    这组差距只是开端。后文将继续追问：它为何频频引爆舆论？历史贡献如何被折叠？提高养老金究竟是福利陷阱，还是投资于人？
  </p >
</div>
      </div>
    </div>
    </>
  );
}
function CompareBar({ label, value, width, dark }) {
  return (
    <div style={{ marginTop: 18 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 8,
          fontSize: 14,
          color: "#7a6a5b",
          fontWeight: 800,
        }}
      >
        <span>{label}</span>
        <span>{value}</span>
      </div>

      <div
        style={{
          height: 18,
          borderRadius: 999,
          background: "rgba(80,50,20,0.10)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${width}%`,
            height: "100%",
            borderRadius: 999,
            background: dark
              ? "linear-gradient(90deg, #111, #d89b3d)"
              : "linear-gradient(90deg, #d8a15a, #e8c78c)",
          }}
        />
      </div>
    </div>
  );
}
function CompareHidden() {
  return (
    <div
      style={{
        minHeight: 430,
        borderRadius: 34,
        background: "rgba(255, 252, 245, 0.42)",
        border: "1px dashed rgba(120, 82, 38, 0.34)",
        backdropFilter: "blur(8px)",
        boxShadow: "0 30px 90px rgba(92, 62, 28, 0.08)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: 36,
      }}
    >
      <div>
        <p
          style={{
            margin: 0,
            fontSize: 15,
            color: "#8a5a25",
            fontWeight: 900,
            letterSpacing: "0.16em",
          }}
        >
          点击右侧揭示
        </p >

        <p
          style={{
            margin: "14px 0 0",
            fontSize: 32,
            lineHeight: 1.35,
            color: "#2a2118",
            fontWeight: 950,
          }}
        >
          这场养老金差距
        </p >

        <p
          style={{
            margin: "18px 0 0",
            fontSize: 15,
            lineHeight: 1.8,
            color: "#7a6a5b",
          }}
        >
          
        </p >
      </div>
    </div>
  );
}
function HotSearchScene({ scene, navOpen, hotSearchRevealed }) {
  const introLines = [
    "2025年全国两会期间，“农民养老金”成为微博热搜话题，相关议题持续引发关注。",
    "2026年全国两会期间，提高农民养老金的发言再次刷屏网络，引发广泛共鸣。",
    "2025—2026年全国两会期间，多位人大代表围绕提高农民养老金集中建言。",
  ];
const coreWord = {
  text: "农民养老金",
  left: "50%",
  top: "40%",
  size: 124,
  weight: 950,
  color: "#000000",
  delay: 0
};

const cloudWords = [
  // 左上区域
  { text: "上调养老补贴", left: "25%", top: "18%", size: 24, weight: 800, color: "#663e25", delay: 1.2 },
  { text: "农村留守老人", left: "18%", top: "34%", size: 24, weight: 820, color: "#695617", delay: 1.5 },
  { text: "提高基础养老金标准", left: "26%", top: "23%", size: 22, weight: 650, color: "#6a6259", delay: 2.55 },
  { text: "城乡居民养老保险", left: "27%", top: "28%", size: 34, weight: 900, color: "#53340f", delay: 1.65 },
  { text: "上调养老补贴", left: "46%", top: "29%", size: 24, weight: 800, color: "#3d4103", delay: 1.95 },
  { text: "低收入农户", left: "21%", top: "40%", size: 22, weight: 760, color: "#554817", delay: 2.95 },
  { text: "农村留守老人", left: "20%", top: "57%", size: 24, weight: 820, color: "#422219", delay: 2.1 },
  { text: "老年医疗报销", left: "15%", top: "50%", size: 22, weight: 800, color: "#413908", delay: 2.25 },
  { text: "老年医疗报销", left: "29%", top: "52%", size: 22, weight: 800, color: "#47392f", delay: 1.4 },

  // 左侧边缘小词
  { text: "老年养老金待遇", left: "10%", top: "38%", size: 15, weight: 720, color: "#494d11", delay: 1.85 },
  { text: "上调养老金待遇", left: "11%", top: "42%", size: 15, weight: 700, color: "#593c0b", delay: 1.7 },
  { text: "老年医疗保障", left: "15%", top: "45%", size: 18, weight: 760, color: "#5d1521", delay: 1.55 },

  // 中上区域
  { text: "城乡居民养老保险", left: "47%", top: "54%", size: 32, weight: 900, color: "#4e2308", delay: 1.0 },
  { text: "老农补贴", left: "62%", top: "29%", size: 26, weight: 820, color: "#42250f", delay: 2.15 },
  { text: "城乡居民养老保险", left: "48%", top: "70%", size: 30, weight: 900, color: "#a49273", delay: 1.3 },
  { text: "低收入农户", left: "78%", top: "13%", size: 15, weight: 680, color: "#2b251e", delay: 2.45 },

  // 核心词下方
  { text: "提高基础养老金标准", left: "35%", top: "60%", size: 21, weight: 650, color: "#312e2a", delay: 2.6 },
  { text: "农民养老待遇", left: "27%", top: "65%", size: 22, weight: 650, color: "#3c2c1a", delay: 1.75 },
  { text: "老年医疗报销", left: "41%", top: "65%", size: 22, weight: 800, color: "#767056", delay: 1.9 },
  { text: "缩小城乡养老差距", left: "54%", top: "60%", size: 22, weight: 820, color: "#8d7d64", delay: 2.05 },
  { text: "养老公平", left: "38%", top: "75%", size: 24, weight: 850, color: "#baa6a6", delay: 1.2 },
  { text: "低收入农户", left: "65%", top: "68%", size: 22, weight: 760, color: "#5e350e", delay: 1.35 },
  { text: "农民养老待遇", left: "55%", top: "84%", size: 22, weight: 650, color: "#cda675", delay: 2.5 },
  { text: "老农补贴", left: "45%", top: "85%", size: 24, weight: 820, color: "#20150c", delay: 1.65 },

  // 右上区域
  { text: "养老公平", left: "77%", top: "9%", size: 18, weight: 850, color: "rgb(79, 25, 25)", delay: 1.8 },
  { text: "农村留守老人", left: "88%", top: "13%", size: 24, weight: 820, color: "#582513", delay: 1.95 },
  { text: "缩小城乡养老差距", left: "80%", top: "18%", size: 24, weight: 820, color: "#dec9af", delay: 1.1 },
  { text: "提高基础养老金标准", left: "82%", top: "23%", size: 21, weight: 650, color: "#aca08f", delay: 2.25 },
  { text: "缩小城乡养老差距", left: "78%", top: "28%", size: 24, weight: 820, color: "#151100", delay: 2.4 },
  { text: "缩小城乡养老差距", left: "82%", top: "33%", size: 24, weight: 820, color: "#3c2727", delay: 1.55 },
  { text: "低收入农户", left: "85%", top: "38%", size: 22, weight: 760, color: "#50270c", delay: 1.7 },
  { text: "上调养老补贴", left: "70%", top: "52%", size: 24, weight: 800, color: "#e3d09d", delay: 2.85 },
  { text: "养老公平", left: "75%", top: "56%", size: 22, weight: 850, color: "#dfc0a9", delay: 3.0 },
  { text: "老年医疗报销", left: "76%", top: "60%", size: 23, weight: 800, color: "#562212", delay: 1.15 },
  { text: "老农补贴", left: "67%", top: "56%", size: 22, weight: 820, color: "#8c6750", delay: 2.3 },
  { text: "低收入农户", left: "80%", top: "64%", size: 22, weight: 760, color: "#9b7171", delay: 1.45 },

  // 右下区域
  { text: "提高基础养老金标准", left: "65%", top: "64%", size: 22, weight: 650, color: "#211f1b", delay: 1.6 },
  { text: "养老公平", left: "75%", top: "70%", size: 22, weight: 850, color: "#cfad87", delay: 2.75 },
  { text: "农民养老金", left: "55%", top: "77%", size: 48, weight: 900, color: "#391e04", delay: 1.9 },
  { text: "老农补贴", left: "70%", top: "82%", size: 22, weight: 820, color: "#2f2701", delay: 3.05 },
  { text: "城乡居民养老保险", left: "75%", top: "76%", size: 31, weight: 900, color: "#d1be96", delay: 1.2 },
  { text: "城乡居民养老保险", left: "60%", top: "90%", size: 31, weight: 900, color: "#290202", delay: 2.35 },
  { text: "农民养老待遇", left: "75%", top: "86%", size: 20, weight: 650, color: "#b7a390", delay: 1.5 },
  { text: "养老公平", left: "79%", top: "82%", size: 22, weight: 850, color: "#a47d58", delay: 2.65 },
  { text: "老农补贴", left: "56%", top: "97%", size: 22, weight: 820, color: "#282204", delay: 1.8 },
  { text: "养老公平", left: "85%", top: "88%", size: 22, weight: 850, color: "#a47d58", delay: 2.65 }
];

  return (
    <>
      <style>
        {`
          @keyframes hotTopLineFadeIn {
            from {
              opacity: 0;
              transform: translateY(-10px);
              filter: blur(4px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
              filter: blur(0);
            }
          }

          @keyframes hotCloudAppear {
            from {
              opacity: 0;
              transform: translate(-50%, -50%) scale(0.94);
              filter: blur(5px);
            }
            to {
              opacity: 1;
              transform: translate(-50%, -50%) scale(1);
              filter: blur(0);
            }
          }

          @keyframes hotCorePop {
            0% {
              opacity: 0;
              transform: translate(-50%, -50%) scale(0.86);
              filter: blur(8px);
            }
            68% {
              opacity: 1;
              transform: translate(-50%, -50%) scale(1.05);
              filter: blur(0);
            }
            100% {
              opacity: 1;
              transform: translate(-50%, -50%) scale(1);
              filter: blur(0);
            }
          }
        `}
      </style>

      <section
  style={{
    minHeight: "100vh",
    padding: navOpen ? "100px 6vw 70px 300px" : "100px 6vw 70px 120px",
    position: "relative",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundImage: "url('/images/02-bg.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center center",
    backgroundRepeat: "no-repeat",
  }}
>
  {/* 背景柔化遮罩 */}
<div
  style={{
    position: "absolute",
    inset: 0,
    background: "rgba(250, 243, 231, 0.15)",
    pointerEvents: "none",
    zIndex: 0,
  }}
/>
        <div
          style={{
            position: "relative",
            zIndex:1,
            width: "100%",
            minHeight: "82vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              bottom: 0,
              maxWidth: 430,
              zIndex: 3,
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: 30,
                lineHeight: 1.4,
                color: "#000000",
                fontWeight: 820,
                letterSpacing: "-0.02em",
              }}
            >
              {scene.title}
            </p >

            <p
              style={{
                margin: "10px 0 0",
                fontSize: 15,
                lineHeight: 1.9,
                color: "#f7dbc0",
              }}
            >
              {scene.subtitle}
            </p >
          </div>

          {hotSearchRevealed && (
            <div
              style={{
                position: "absolute",
                top: 0,
                left: "50%",
                transform: "translateX(-50%)",
                width: "min(960px, 80vw)",
                display: "grid",
                gap: 10,
                textAlign: "center",
                zIndex: 4,
              }}
            >
              {introLines.map((line, i) => (
                <p
                  key={line}
                  style={{
                    margin: 0,
                    fontSize: 16,
                    lineHeight: 1.8,
                    color: "#3f260f",
                    fontWeight: 700,
                    opacity: 0,
                    animation: "hotTopLineFadeIn 0.72s ease forwards",
                    animationDelay: `${i * 0.45}s`,
                  }}
                >
                  {line}
                </p >
              ))}
            </div>
          )}

          <div
            style={{
              position: "relative",
              width: "min(1180px, 88vw)",
              height: 670,
              marginTop: hotSearchRevealed ? 90 : 40,
              overflow: "visible",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "55%",
                transform: "translate(-50%, -50%)",
                width: 520,
                height: 260,
                borderRadius: "50%",
                background: "rgba(47, 103, 178, 0.06)",
                filter: "blur(28px)",
              }}
            />

            {/* 中心词：一定先出现 */}
            <span
              style={{
                position: "absolute",
                left: coreWord.left,
                top: coreWord.top,
                transform: "translate(-50%, -50%)",
                fontSize: coreWord.size,
                lineHeight: 1.08,
                whiteSpace: "nowrap",
                fontWeight: coreWord.weight,
                color: coreWord.color,
                letterSpacing: "-0.06em",
                textShadow: "0 12px 30px rgba(47,103,178,0.10)",
                opacity: 0,
                zIndex: 3,
                animation: "hotCorePop 0.9s ease forwards",
                animationDelay: "0.1s",
              }}
            >
              {coreWord.text}
            </span>

            {/* 其他词：中心词之后陆续出现 */}
            {cloudWords.map((word, i) => (
              <span
                key={`${word.text}-${i}`}
                style={{
                  position: "absolute",
                  left: word.left,
                  top: word.top,
                  transform: "translate(-50%, -50%)",
                  fontSize: word.size,
                  lineHeight: 1.08,
                  whiteSpace: "nowrap",
                  fontWeight: word.weight,
                  color: word.color,
                  letterSpacing: "-0.02em",
                  opacity: 0,
                  zIndex: 2,
                  animation: "hotCloudAppear 0.58s ease forwards",
                  animationDelay: `${word.delay}s`,
                }}
              >
                {word.text}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
function AgingScene({ scene, navOpen, agingRevealed }) {
  return (
    <>
      <style>
        {`
          @keyframes agingFadeUp {
            from {
              opacity: 0;
              transform: translateY(18px);
              filter: blur(5px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
              filter: blur(0);
            }
          }

          @keyframes agingReveal {
            from {
              opacity: 0;
              transform: translateY(18px) scale(0.97);
              filter: blur(5px);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
              filter: blur(0);
            }
          }

          @keyframes scaleTiltIn {
            from {
              opacity: 0;
              transform: rotate(0deg) scale(0.98);
              filter: blur(5px);
            }
            to {
              opacity: 1;
              transform: rotate(-7deg) scale(1);
              filter: blur(0);
            }
          }

          @keyframes scaleCardIn {
            from {
              opacity: 0;
              transform: translateY(16px);
              filter: blur(4px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
              filter: blur(0);
            }
          }
        `}
      </style>

      <section
        style={{
          minHeight: "100vh",
          padding: navOpen ? "110px 7vw 80px 300px" : "110px 7vw 80px 120px",
          position: "relative",
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: "0.82fr 1.18fr",
          alignItems: "center",
          gap: 56,
          backgroundImage: "url('/images/03-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* 背景柔化遮罩 */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(250, 243, 231, 0.20)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* 左侧文案 */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            animation: "agingFadeUp 0.75s ease forwards",
          }}
        >
          <p
            style={{
              margin: 0,
              color: "#32261a",
              fontSize: 14,
              letterSpacing: "0.22em",
              fontWeight: 900,
            }}
          >
            03 / 现实结构
          </p >

          <h1
            style={{
              margin: "22px 0 0",
              fontSize: "clamp(64px, 6.4vw, 108px)",
              lineHeight: 1.02,
              letterSpacing: "-0.07em",
              color: "#000000",
              fontFamily: "serif",
            }}
          >
            未富先老
          </h1>

          <p
            style={{
              margin: "28px 0 0",
              fontSize: 26,
              lineHeight: 1.65,
              color: "#2c241b",
              fontWeight: 820,
              maxWidth: 640,
            }}
          >
            更老的一侧，保障更薄。
          </p >

          <p
            style={{
              margin: "18px 0 0",
              fontSize: 18,
              lineHeight: 1.9,
              color: "#2e2a25",
              maxWidth: 640,
            }}
          >
            “每月200块，连买药都不够。”乡村比城市更早进入老龄化，却拥有更薄的保障底座。
          </p >

          {!agingRevealed && (
            <p
              style={{
                margin: "42px 0 0",
                fontSize: 15,
                color: "#523212",
                fontWeight: 850,
                letterSpacing: "0.08em",
              }}
            >
              点击右侧，揭示倒挂的压力结构
            </p >
          )}

          {agingRevealed && (
            <div
              style={{
                marginTop: 34,
                padding: "22px 24px",
                borderRadius: 24,
                background: "rgba(17,17,17,0.88)",
                color: "#f8efe3",
                boxShadow: "0 24px 80px rgba(0,0,0,0.18)",
                animation: "agingReveal 0.7s ease forwards",
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontSize: 16,
                  lineHeight: 1.8,
                  color: "#e4b86f",
                  fontWeight: 900,
                }}
              >
                农村60岁及以上人口占比达 23.81%
              </p >

              <p
                style={{
                  margin: "8px 0 0",
                  fontSize: 15,
                  lineHeight: 1.8,
                  color: "rgba(255,255,255,0.78)",
                }}
              >
                比城镇高近8个百分点；但城乡居民基础养老金仍远低于城镇职工养老金。
              </p >
            </div>
          )}
        </div>

        {/* 右侧倒挂压力秤 */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            minHeight: 620,
            borderRadius: 40,
            background: "rgba(37,31,25,0.72)",
            border: "1px solid rgba(240,194,123,0.16)",
            boxShadow: "0 34px 110px rgba(92,62,28,0.14)",
            backdropFilter: "blur(10px)",
            padding: 34,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              right: -120,
              top: -120,
              width: 330,
              height: 330,
              borderRadius: "50%",
              background:
                "repeating-radial-gradient(circle, rgba(138,93,42,0.08) 0px, rgba(138,93,42,0.08) 1px, transparent 2px, transparent 13px)",
              opacity: 0.48,
            }}
          />

          <div style={{ position: "relative", zIndex: 2 }}>
            <h3
              style={{
                margin: 0,
                fontSize: 30,
                color: "#f8efe3",
                letterSpacing: "-0.04em",
              }}
            >
              倒挂的压力结构
            </h3>

            <p
              style={{
                margin: "10px 0 20px",
                color: "rgba(248,239,227,0.68)",
                lineHeight: 1.8,
              }}
            >
              乡村承受更高的老龄化压力，却拥有更薄的养老金托底。
            </p >

            <ImbalanceScale revealed={agingRevealed} />

            {agingRevealed && (
              <div
                style={{
                  marginTop: 28,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 18,
                  animation: "agingReveal 0.8s ease forwards",
                }}
              >
                <ScaleDataCard
                  label="农村"
                  title="更老"
                  value="23.81%"
                  desc="60岁及以上人口占比"
                  tone="warm"
                />

                <ScaleDataCard
                  label="城镇"
                  title="保障更厚"
                  value="约3500元/月"
                  desc="城镇职工月均养老金"
                  tone="dark"
                />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
function ImbalanceScale({ revealed }) {
  return (
    <div
      style={{
        position: "relative",
        height: 360,
        marginTop: 20,
        transform:"translateY(-120px)",
      }}
    >
      {/* 横梁 */}
      <div
        style={{
          position: "absolute",
          left: "11%",
          right: "11%",
          top: "46%",
          height: 14,
          borderRadius: 999,
          background: "linear-gradient(90deg, #9a5b20, #2a2118)",
          boxShadow: "0 18px 50px rgba(92,62,28,0.25)",
          opacity: revealed ? 1 : 0.6,
          transformOrigin: "center",
          transform: revealed ? "rotate(-7deg)" : "rotate(0deg)",
          transition: "transform 0.9s ease, opacity 0.5s ease",
        }}
      />

      {/* 中心支点 */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "47%",
          transform: "translate(-50%, -50%)",
          width: 74,
          height: 74,
          borderRadius: "50%",
          background: "#111",
          boxShadow: "0 22px 70px rgba(0,0,0,0.24)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#f0c27b",
          fontWeight: 950,
          zIndex: 3,
        }}
      >
        倒挂
      </div>

      {/* 支架 */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "53%",
          transform: "translateX(-50%)",
          width: 8,
          height: 138,
          borderRadius: 999,
          background: "rgba(17,17,17,0.75)",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: 0,
          transform: "translateX(-50%)",
          width: 180,
          height: 18,
          borderRadius: 999,
          background: "rgba(17,17,17,0.75)",
        }}
      />

      {/* 左侧农村下沉 */}
      <div
        style={{
          position: "absolute",
          left: "6%",
          top: revealed ? "45%" : "39%",
          width: "38%",
          padding: "24px 22px",
          borderRadius: 30,
          background: "rgba(154,91,32,0.94)",
          color: "#fff8ed",
          boxShadow: "0 28px 80px rgba(154,91,32,0.26)",
          transition: "top 0.9s ease",
          zIndex: 2,
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: 18,
            fontWeight: 900,
            opacity: 0.85,
          }}
        >
          农村
        </p >

        <p
          style={{
            margin: "12px 0 0",
            fontSize: revealed ? 56 : 34,
            lineHeight: 1,
            fontWeight: 950,
            letterSpacing: "-0.06em",
            transition: "font-size 0.8s ease",
          }}
        >
          {revealed ? "23.81%" : "老龄化压力"}
        </p >

        <p
          style={{
            margin: "12px 0 0",
            lineHeight: 1.7,
            color: "rgba(255,255,255,0.78)",
            fontSize: 15,
          }}
        >
          {revealed ? "60岁及以上人口占比" : "点击揭示数据"}
        </p >

        {revealed && (
          <div
            style={{
              marginTop: 18,
              paddingTop: 16,
              borderTop: "1px solid rgba(255,255,255,0.22)",
              animation: "scaleCardIn 0.7s ease forwards",
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: 14,
                color: "rgba(255,255,255,0.70)",
              }}
            >
              基础养老金
            </p >

            <p
              style={{
                margin: "6px 0 0",
                fontSize: 28,
                fontWeight: 950,
                color: "#f0c27b",
              }}
            >
              163元/月
            </p >
          </div>
        )}
      </div>

      {/* 右侧城镇上浮 */}
      <div
        style={{
          position: "absolute",
          right: "6%",
          top: revealed ? "21%" : "39%",
          width: "38%",
          padding: "24px 22px",
          borderRadius: 30,
          background: "rgba(17,17,17,0.92)",
          color: "#fff",
          boxShadow: "0 28px 80px rgba(0,0,0,0.22)",
          transition: "top 0.9s ease",
          zIndex: 2,
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: 18,
            fontWeight: 900,
            opacity: 0.75,
          }}
        >
          城镇
        </p >

        <p
          style={{
            margin: "12px 0 0",
            fontSize: revealed ? 42 : 34,
            lineHeight: 1,
            fontWeight: 950,
            letterSpacing: "-0.05em",
            transition: "font-size 0.8s ease",
            color: "#f0c27b",
          }}
        >
          {revealed ? "约16%" : "保障基础"}
        </p >

        <p
          style={{
            margin: "12px 0 0",
            lineHeight: 1.7,
            color: "rgba(255,255,255,0.68)",
            fontSize: 15,
          }}
        >
          {revealed ? "60岁及以上人口占比" : "点击揭示数据"}
        </p >

        {revealed && (
          <div
            style={{
              marginTop: 18,
              paddingTop: 16,
              borderTop: "1px solid rgba(255,255,255,0.16)",
              animation: "scaleCardIn 0.7s ease forwards",
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: 14,
                color: "rgba(255,255,255,0.60)",
              }}
            >
              城镇职工养老金
            </p >

            <p
              style={{
                margin: "6px 0 0",
                fontSize: 28,
                fontWeight: 950,
                color: "#f0c27b",
              }}
            >
              约3500元/月
            </p >
          </div>
        )}
      </div>
    </div>
  );
}
function ScaleDataCard({ label, title, value, desc, tone }) {
  const dark = tone === "dark";

  return (
    <div
      style={{
        padding: 22,
        borderRadius: 26,
        background: dark ? "#111" : "#fff8ed",
        color: dark ? "#fff" : "#2a2118",
        border: dark ? "none" : "1px solid rgba(216,155,61,0.24)",
        boxShadow: dark ? "0 24px 80px rgba(0,0,0,0.18)" : "none",
      }}
    >
      <p
        style={{
          margin: 0,
          color: dark ? "rgba(255,255,255,0.62)" : "#7a6a5b",
          fontSize: 14,
          fontWeight: 800,
        }}
      >
        {label}
      </p >

      <p
        style={{
          margin: "8px 0 0",
          fontSize: 24,
          lineHeight: 1.25,
          fontWeight: 950,
          color: dark ? "#f0c27b" : "#8a5a25",
        }}
      >
        {title}
      </p >

      <p
        style={{
          margin: "12px 0 0",
          fontSize: 30,
          lineHeight: 1,
          fontWeight: 950,
          letterSpacing: "-0.05em",
        }}
      >
        {value}
      </p >

      <p
        style={{
          margin: "10px 0 0",
          color: dark ? "rgba(255,255,255,0.66)" : "#7a6a5b",
          fontSize: 14,
          lineHeight: 1.7,
        }}
      >
        {desc}
      </p >
    </div>
  );
}
function PainScene({ scene, navOpen, painRevealed }) {
  const cards = [
    {
      title: "慢性病压力",
      value: "79.5%",
      desc: "农村老人慢性病患病率",
      detail: "长期服药、复诊与护理，让养老金很快被医疗支出吞没。",
      color: "#9a5b20",
    },
    {
      title: "失能照护",
      value: "约19%",
      desc: "失能、半失能比例",
      detail: "当照护从家庭内部被动承担，子女外出务工与老人照护之间形成拉扯。",
      color: "#9a5b20",
    },
    {
      title: "医疗账单",
      value: "买药难",
      desc: "基础养老金难以覆盖持续支出",
      detail: "“有地就能温饱”的经验，在现代医疗账单面前变得越来越脆弱。",
      color: "#9a5b20",
    },
  ];

  return (
    <>
      <style>
        {`
          @keyframes painFadeUp {
            from {
              opacity: 0;
              transform: translateY(18px);
              filter: blur(5px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
              filter: blur(0);
            }
          }

          @keyframes painRevealBox {
            from {
              opacity: 0;
              transform: translateY(18px) scale(0.96);
              filter: blur(6px);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
              filter: blur(0);
            }
          }

          .pain-hover-card {
            position: relative;
            min-height: 330px;
            padding: 34px 32px;
            border-radius: 34px;
            background: rgba(255, 248, 237, 0.78);
            border: 1px solid rgba(120, 82, 38, 0.16);
            box-shadow: 0 26px 80px rgba(92, 62, 28, 0.18);
            overflow: hidden;
            cursor: default;
            transition: transform 0.35s ease, background 0.35s ease, box-shadow 0.35s ease;
          }

          .pain-hover-card:hover {
            transform: translateY(-10px) scale(1.02);
            background: rgba(37, 31, 25, 0.94);
            box-shadow: 0 36px 110px rgba(0, 0, 0, 0.30);
          }

          .pain-card-front,
          .pain-card-back {
            transition: opacity 0.28s ease, transform 0.28s ease;
          }

          .pain-card-front {
            opacity: 1;
            transform: translateY(0);
          }

          .pain-card-back {
            position: absolute;
            inset: 34px 32px;
            opacity: 0;
            transform: translateY(18px);
          }

          .pain-hover-card:hover .pain-card-front {
            opacity: 0;
            transform: translateY(-16px);
          }

          .pain-hover-card:hover .pain-card-back {
            opacity: 1;
            transform: translateY(0);
          }
        `}
      </style>

      <section
        style={{
          minHeight: "100vh",
          padding: navOpen
            ? "88px 7vw 66px 300px"
            : "88px 7vw 66px 120px",
          position: "relative",
          overflow: "hidden",
          backgroundImage: "url('/images/04-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
          color: "#f8efe3",
        }}
      >
        {/* 背景柔化遮罩 */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(68,49,31,0.48) 0%, rgba(68,49,31,0.25) 48%, rgba(68,49,31,0.14) 100%)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 2,
            minHeight: "calc(100vh - 154px)",
            display: "grid",
            gridTemplateRows: "auto 1fr auto",
            rowGap: 26,
          }}
        >
          {/* 上方标题 */}
          <div
            style={{
              animation: "painFadeUp 0.75s ease forwards",
              maxWidth: 860,
            }}
          >
            <p
              style={{
                margin: 0,
                color: "#3d240e",
                fontSize: 14,
                letterSpacing: "0.22em",
                fontWeight: 950,
              }}
            >
              04 / 民生痛点
            </p >

            <h1
              style={{
                margin: "18px 0 0",
                fontSize: "clamp(58px, 5.7vw, 96px)",
                lineHeight: 1.03,
                letterSpacing: "-0.07em",
                color: "#fff7e8",
                fontFamily: "serif",
                textShadow: "0 12px 40px rgba(0,0,0,0.22)",
              }}
            >
              买药、照护与失能
            </h1>

            <p
              style={{
                margin: "18px 0 0",
                fontSize: 22,
                lineHeight: 1.6,
                color: "#3f220c",
                fontWeight: 900,
              }}
            >
              养老不是只有养老金的问题。
            </p >
          </div>

          {/* 中间：三张卡片 */}
          <div
            style={{
              alignSelf: "center",
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: 24,
              animation: "painFadeUp 0.85s ease forwards",
            }}
          >
            {cards.map((card) => (
              <PainCard key={card.title} card={card} />
            ))}
          </div>

          {/* 底部：横向信息区 */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: painRevealed ? "0.92fr 1.08fr" : "1fr",
              gap: 22,
              alignItems: "stretch",
              animation: "painFadeUp 0.9s ease forwards",
            }}
          >
            {/* 左侧：医疗账单说明 */}
            <div
              style={{
                padding: "26px 30px",
                borderRadius: 30,
                background: "rgba(255,248,237,0.74)",
                border: "1px solid rgba(120,82,38,0.18)",
                boxShadow: "0 26px 82px rgba(92,62,28,0.18)",
                backdropFilter: "blur(10px)",
                display: "grid",
                gridTemplateColumns: "auto 1fr",
                columnGap: 28,
                alignItems: "center",
              }}
            >
              <div>
                <p
                  style={{
                    margin: 0,
                    color: "#8a4f1d",
                    fontSize: 13,
                    letterSpacing: "0.18em",
                    fontWeight: 950,
                  }}
                >
                  MEDICAL BILL
                </p >

                <h3
                  style={{
                    margin: "10px 0 0",
                    fontSize: 34,
                    lineHeight: 1.12,
                    color: "#2a2118",
                    letterSpacing: "-0.06em",
                    fontFamily: "serif",
                    whiteSpace: "nowrap",
                  }}
                >
                  当养老遇到
                  <br />
                  医疗账单
                </h3>
              </div>

              <div>
                <p
                  style={{
                    margin: 0,
                    color: "#5f5143",
                    lineHeight: 1.85,
                    fontSize: 16,
                  }}
                >
                  慢病、照护、复诊、买药……这些支出不会一次性爆发，却会长期消耗一个家庭的承受能力。
                </p >

                {!painRevealed && (
                  <p
                    style={{
                      margin: "12px 0 0",
                      color: "#8a4f1d",
                      fontSize: 14,
                      fontWeight: 900,
                      letterSpacing: "0.06em",
                    }}
                  >
                    悬停卡片查看压力细节 · 点击右侧显示总结
                  </p >
                )}
              </div>
            </div>

            {/* 右侧：点击后出现总结 */}
            {painRevealed && (
              <div
                style={{
                  padding: "26px 30px",
                  borderRadius: 30,
                  background: "rgba(28,22,17,0.86)",
                  color: "#f8efe3",
                  boxShadow: "0 24px 80px rgba(0,0,0,0.22)",
                  animation: "painRevealBox 0.72s ease forwards",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <p
                  style={{
                    margin: 0,
                    color: "#e4b86f",
                    fontWeight: 950,
                    fontSize: 17,
                    lineHeight: 1.8,
                  }}
                >
                  163 元/月，在医疗支出面前显得格外单薄。
                </p >

                <p
                  style={{
                    margin: "8px 0 0",
                    color: "rgba(255,255,255,0.76)",
                    fontSize: 15,
                    lineHeight: 1.85,
                  }}
                >
                  当慢病治疗、失能照护和家庭养老压力同时叠加，农村养老问题就不再只是养老金数额的争论。
                </p >
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
function PainCard({ card }) {
  return (
    <div className="pain-hover-card">
      <div className="pain-card-front">
        <p
          style={{
            margin: 0,
            fontSize: 47,
            color: card.color,
            fontWeight: 950,
            letterSpacing: "-0.06em",
            lineHeight: 1.08,
          }}
        >
          <br />
          {card.title}
        </p >

        <p
          style={{
            margin: "24px 0 0",
            color: "#6a4a2a",
            lineHeight: 1.65,
            fontSize: 18,
            fontWeight: 820,
          }}
        >
          悬停查看
          <br />
          背后的生活压力
        </p >
      </div>

      <div className="pain-card-back">
        <p
          style={{
            margin: 0,
            fontSize: card.value.length > 4 ? 42 : 62,
            lineHeight: 0.96,
            color: "#f0c27b",
            fontWeight: 950,
            letterSpacing: "-0.07em",
          }}
        >
          {card.value}
        </p >

        <p
          style={{
            margin: "22px 0 0",
            color: "#f8efe3",
            fontWeight: 900,
            lineHeight: 1.45,
            fontSize: 19,
          }}
        >
          {card.desc}
        </p >

        <p
          style={{
            margin: "20px 0 0",
            color: "rgba(248,239,227,0.72)",
            fontSize: 16,
            lineHeight: 1.78,
          }}
        >
          {card.detail}
        </p >
      </div>
    </div>
  );
}
function LedgerScene({ scene, navOpen, ledgerRevealed }) {
  const items = [
    {
      label: "维度一",
      title: "工农业剪刀差",
      value: "5823.74亿元",
      desc: "1952—1986年，通过价格机制从农业中提取的资金。",
      note: "同期农业税收约1044.38亿元，两项合计约6868.12亿元。",
    },
    {
      label: "维度二",
      title: "农民义务工投入",
      value: "130亿个",
      desc: "1958—1977年农民义务工投工估算。",
      note: "这些投入参与水利、交通等基础设施建设，长期支撑国家发展。",
    },
    {
      label: "维度三",
      title: "历史贡献折算",
      value: "超18万亿元",
      desc: "若按2024年价值折算，农民历史贡献总额超过18万亿元。",
      note: "这不是简单的补偿清单，而是重新理解贡献与保障的关系。",
    },
  ];

  return (
    <>
      <style>
        {`
          @keyframes ledgerFadeUp {
            from {
              opacity: 0;
              transform: translateY(18px);
              filter: blur(5px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
              filter: blur(0);
            }
          }

          @keyframes ledgerOpen {
            from {
              opacity: 0;
              transform: rotateX(10deg) translateY(20px) scale(0.96);
              filter: blur(6px);
            }
            to {
              opacity: 1;
              transform: rotateX(0deg) translateY(0) scale(1);
              filter: blur(0);
            }
          }

          @keyframes ledgerLineIn {
            from {
              opacity: 0;
              transform: translateX(-18px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
        `}
      </style>

      <section
  style={{
    minHeight: "100vh",
    padding: navOpen
      ? "100px 7vw 78px 300px"
      : "100px 7vw 78px 120px",
    position: "relative",
    overflow: "hidden",
    display: "grid",
    gridTemplateColumns: "0.82fr 1.18fr",
    alignItems: "center",
    gap: 62,
    backgroundImage: "url('/images/05-bg.png')",
    backgroundSize: "cover",
    backgroundPosition: "center center",
    backgroundRepeat: "no-repeat",
    color: "#f8efe3",
  }}
>
        {/* 背景柔化遮罩 */}
<div
  style={{
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(90deg, rgba(32,22,13,0.58) 0%, rgba(32,22,13,0.28) 46%, rgba(32,22,13,0.10) 100%)",
    pointerEvents: "none",
    zIndex: 0,
  }}
/>

        {/* 账本横线纹理 */}
        <div
          style={{
            position: "absolute",
            right: "5%",
            top: "8%",
            width: "54%",
            height: "76%",
            opacity: 0.08,
            backgroundImage:
              "linear-gradient(rgba(248,239,227,0.34) 1px, transparent 1px)",
            backgroundSize: "100% 42px",
            transform: "rotate(-2deg)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* 左侧标题 */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            animation: "ledgerFadeUp 0.75s ease forwards",
          }}
        >
          <p
            style={{
              margin: 0,
              color: "#e4b86f",
              fontSize: 14,
              letterSpacing: "0.22em",
              fontWeight: 950,
            }}
          >
            05 / 历史账本
          </p >

          <h1
            style={{
              margin: "22px 0 0",
              fontSize: "clamp(64px, 6.3vw, 108px)",
              lineHeight: 1.03,
              letterSpacing: "-0.07em",
              color: "#fff4df",
              fontFamily: "serif",
              textShadow: "0 14px 46px rgba(0,0,0,0.34)",
            }}
          >
            被折叠的
            <br />
            时间与缴费
          </h1>

          <p
            style={{
              margin: "28px 0 0",
              fontSize: 24,
              lineHeight: 1.65,
              color: "#f0c27b",
              fontWeight: 860,
              maxWidth: 640,
            }}
          >
            “交公粮”的记忆，为什么仍在今天被反复提起？
          </p >

          <p
            style={{
              margin: "18px 0 0",
              fontSize: 18,
              lineHeight: 1.9,
              color: "rgba(248,239,227,0.76)",
              maxWidth: 640,
            }}
          >
            城镇职工拥有“视同缴费年限”来认定工龄，而农民当年的付出——公粮、义务工、剪刀差——长期处于一种更难被制度记录的状态。
          </p >

          {!ledgerRevealed && (
            <p
              style={{
                margin: "42px 0 0",
                fontSize: 15,
                color: "#e4b86f",
                fontWeight: 900,
                letterSpacing: "0.08em",
              }}
            >
              点击右侧，翻开那本被折叠的历史账单
            </p >
          )}

          {ledgerRevealed && (
            <div
              style={{
                marginTop: 34,
                padding: "22px 24px",
                borderRadius: 24,
                background: "rgba(0,0,0,0.58)",
                border: "1px solid rgba(240,194,123,0.16)",
                color: "#f8efe3",
                boxShadow: "0 24px 80px rgba(0,0,0,0.24)",
                animation: "ledgerOpen 0.72s ease forwards",
              }}
            >
              <p
                style={{
                  margin: 0,
                  color: "#e4b86f",
                  fontWeight: 950,
                  fontSize: 17,
                  lineHeight: 1.8,
                }}
              >
                他们不是没有贡献，只是贡献曾经以另一种方式被记录。
              </p >

              <p
                style={{
                  margin: "8px 0 0",
                  color: "rgba(255,255,255,0.74)",
                  fontSize: 15,
                  lineHeight: 1.85,
                }}
              >
                历史贡献不应只停留在记忆里，也需要进入制度性的晚年保障讨论。
              </p >
            </div>
          )}
        </div>

        {/* 右侧账本 */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            minHeight: 650,
            borderRadius: 42,
            background: "rgba(255,244,223,0.78)",
            border: "1px solid rgba(255,220,160,0.22)",
            boxShadow: "0 38px 120px rgba(0,0,0,0.28)",
            backdropFilter: "blur(10px)",
            padding: 38,
            overflow: "hidden",
            animation: "ledgerFadeUp 0.85s ease forwards",
          }}
        >
          {/* 账本装订线 */}
          <div
            style={{
              position: "absolute",
              left: 34,
              top: 34,
              bottom: 34,
              width: 8,
              borderRadius: 999,
              background:
                "linear-gradient(#8a4f1d, #d6a35d, #8a4f1d)",
              opacity: 0.72,
            }}
          />

          {/* 水印大字 */}
          <div
            style={{
              position: "absolute",
              right: 20,
              top: 10,
              fontSize: 122,
              fontFamily: "serif",
              color: "rgba(120,82,38,0.07)",
              fontWeight: 950,
              letterSpacing: "-0.1em",
              pointerEvents: "none",
            }}
          >
            账
          </div>

          <div
            style={{
              position: "relative",
              zIndex: 2,
              paddingLeft: 28,
            }}
          >
            <p
              style={{
                margin: 0,
                color: "#8a4f1d",
                fontSize: 14,
                letterSpacing: "0.2em",
                fontWeight: 950,
              }}
            >
              HISTORICAL LEDGER
            </p >

            <h2
              style={{
                margin: "18px 0 0",
                fontSize: 46,
                lineHeight: 1.12,
                color: "#2a2118",
                letterSpacing: "-0.06em",
                fontFamily: "serif",
              }}
            >
              历史贡献账单
            </h2>

            <p
              style={{
                margin: "14px 0 0",
                color: "#6a5b4a",
                fontSize: 16,
                lineHeight: 1.8,
                maxWidth: 680,
              }}
            >
              这不是一张简单的补偿清单，而是一份被长期折叠在现代化进程中的贡献记录。
            </p >

            {!ledgerRevealed ? (
              <ClosedLedger />
            ) : (
              <div
                style={{
                  marginTop: 30,
                  display: "grid",
                  gap: 18,
                }}
              >
                {items.map((item, i) => (
                  <LedgerItem key={item.title} item={item} delay={i * 0.14} />
                ))}

                <div
                  style={{
                    marginTop: 8,
                    padding: "22px 24px",
                    borderRadius: 26,
                    background: "#16120e",
                    color: "#fff4df",
                    boxShadow: "0 24px 80px rgba(0,0,0,0.24)",
                    animation: "ledgerLineIn 0.7s ease forwards",
                    animationDelay: "0.48s",
                    opacity: 0,
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      color: "#e4b86f",
                      fontWeight: 950,
                      fontSize: 18,
                      lineHeight: 1.7,
                    }}
                  >
                    当历史贡献被折算为巨大数字，现实养老差距就不再只是“待遇高低”的问题。
                  </p >

                  <p
                    style={{
                      margin: "8px 0 0",
                      color: "rgba(255,255,255,0.72)",
                      fontSize: 15,
                      lineHeight: 1.8,
                    }}
                  >
                    这一幕追问的不是简单补发，而是如何让过去的贡献在今天的制度中被重新看见。
                  </p >
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
function ClosedLedger() {
  return (
    <div
      style={{
        marginTop: 42,
        minHeight: 390,
        borderRadius: 34,
        background:
          "linear-gradient(135deg, rgba(111,75,43,0.92), rgba(61,38,21,0.96))",
        boxShadow: "inset 0 0 0 1px rgba(255,235,190,0.10), 0 28px 90px rgba(0,0,0,0.22)",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        color: "#fff4df",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.15,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.24) 1px, transparent 1px)",
          backgroundSize: "100% 38px",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: "10%",
          top: "16%",
          width: "78%",
          height: "68%",
          border: "1px solid rgba(255,235,190,0.20)",
          borderRadius: 26,
        }}
      />

      <div style={{ position: "relative", zIndex: 2 }}>
        <p
          style={{
            margin: 0,
            color: "#e4b86f",
            fontSize: 14,
            letterSpacing: "0.22em",
            fontWeight: 950,
          }}
        >
          未翻开的账页
        </p >

        <p
          style={{
            margin: "18px 0 0",
            fontSize: 44,
            lineHeight: 1.16,
            fontFamily: "serif",
            fontWeight: 900,
          }}
        >
          公粮、义务工、剪刀差
        </p >

        <p
          style={{
            margin: "18px auto 0",
            maxWidth: 500,
            color: "rgba(255,244,223,0.72)",
            fontSize: 16,
            lineHeight: 1.8,
          }}
        >
          那些曾被视作理所当然的历史投入，正在成为今天养老公平讨论中的关键背景。
        </p >
      </div>
    </div>
  );
}
function LedgerItem({ item, delay }) {
  return (
    <div
      style={{
        padding: "22px 24px",
        borderRadius: 26,
        background: "rgba(255,255,255,0.58)",
        border: "1px solid rgba(120,82,38,0.12)",
        boxShadow: "0 18px 60px rgba(92,62,28,0.10)",
        animation: "ledgerLineIn 0.68s ease forwards",
        animationDelay: `${delay}s`,
        opacity: 0,
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "150px 1fr auto",
          gap: 18,
          alignItems: "center",
        }}
      >
        <div>
          <p
            style={{
              margin: 0,
              color: "#8a4f1d",
              fontSize: 13,
              letterSpacing: "0.14em",
              fontWeight: 950,
            }}
          >
            {item.label}
          </p >

          <p
            style={{
              margin: "8px 0 0",
              color: "#2a2118",
              fontSize: 23,
              lineHeight: 1.2,
              fontWeight: 950,
              letterSpacing: "-0.04em",
            }}
          >
            {item.title}
          </p >
        </div>

        <div>
          <p
            style={{
              margin: 0,
              color: "#5f5143",
              fontSize: 15,
              lineHeight: 1.75,
              fontWeight: 760,
            }}
          >
            {item.desc}
          </p >

          <p
            style={{
              margin: "6px 0 0",
              color: "#7a6a5b",
              fontSize: 13,
              lineHeight: 1.65,
            }}
          >
            {item.note}
          </p >
        </div>

        <div
          style={{
            minWidth: 138,
            textAlign: "right",
          }}
        >
          <p
            style={{
              margin: 0,
              color: "#8a4f1d",
              fontSize: item.value.length > 7 ? 28 : 36,
              lineHeight: 1,
              fontWeight: 950,
              letterSpacing: "-0.06em",
              whiteSpace: "nowrap",
            }}
          >
            {item.value}
          </p >
        </div>
      </div>
    </div>
  );
}
function TypewriterScene({ scene, navOpen }) {
  const lines = [
    "163 元与 18 万亿元之间，不只是数字距离。",
    "它连接着一代人的劳动、国家发展的历史账本，",
    "也连接着今天关于制度反哺的追问。",
    "当社会有能力重新分配增长成果，",
    "养老保障就不只是福利支出，",
    "而是对历史贡献、现实困境与制度公平的回应。",
  ];

  const [currentLine, setCurrentLine] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [finishedLines, setFinishedLines] = useState([]);
  const [allFinished, setAllFinished] = useState(false);

  useEffect(() => {
    setCurrentLine(0);
    setCurrentText("");
    setFinishedLines([]);
    setAllFinished(false);
  }, [scene.navId]);

  useEffect(() => {
    if (currentLine >= lines.length) {
      setAllFinished(true);
      return;
    }

    const fullText = lines[currentLine];

    if (currentText.length < fullText.length) {
      const timer = setTimeout(() => {
        setCurrentText(fullText.slice(0, currentText.length + 1));
      }, 58);

      return () => clearTimeout(timer);
    }

    const nextLineTimer = setTimeout(() => {
      setFinishedLines((prev) => [...prev, fullText]);
      setCurrentText("");
      setCurrentLine((prev) => prev + 1);
    }, 620);

    return () => clearTimeout(nextLineTimer);
  }, [currentText, currentLine, lines]);

  return (
    <>
      <style>
        {`
          @keyframes typeFadeUp {
            from {
              opacity: 0;
              transform: translateY(18px);
              filter: blur(5px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
              filter: blur(0);
            }
          }

          @keyframes cursorBlink {
            0%, 45% {
              opacity: 1;
            }
            46%, 100% {
              opacity: 0;
            }
          }

          @keyframes typeGlowIn {
            from {
              opacity: 0;
              transform: translateY(14px);
              filter: blur(5px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
              filter: blur(0);
            }
          }
        `}
      </style>

      <section
        style={{
          minHeight: "100vh",
          padding: navOpen
            ? "100px 8vw 80px 300px"
            : "100px 8vw 80px 120px",
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          background:
            "radial-gradient(circle at 78% 18%, rgba(228,184,111,0.16) 0%, transparent 28%), radial-gradient(circle at 20% 82%, rgba(138,79,29,0.18) 0%, transparent 30%), linear-gradient(135deg, #16110d 0%, #2a1e15 48%, #53361f 100%)",
          color: "#f8efe3",
        }}
      >
        {/* 暗色纹理遮罩 */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(8,6,4,0.68) 0%, rgba(8,6,4,0.34) 50%, rgba(8,6,4,0.22) 100%)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* 背景里的淡淡纸纹线 */}
        <div
          style={{
            position: "absolute",
            right: "8%",
            top: "10%",
            width: "54%",
            height: "78%",
            opacity: 0.08,
            backgroundImage:
              "linear-gradient(rgba(248,239,227,0.28) 1px, transparent 1px)",
            backgroundSize: "100% 46px",
            transform: "rotate(-2deg)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* 背景大号虚字 */}
        <div
          style={{
            position: "absolute",
            right: "4%",
            bottom: "-6%",
            fontSize: "clamp(160px, 20vw, 360px)",
            fontFamily: "serif",
            fontWeight: 950,
            color: "rgba(248,239,227,0.045)",
            letterSpacing: "-0.16em",
            pointerEvents: "none",
            zIndex: 0,
          }}
        >
          反哺
        </div>

        <div
          style={{
            position: "relative",
            zIndex: 2,
            width: "100%",
            maxWidth: 1180,
            animation: "typeFadeUp 0.75s ease forwards",
          }}
        >
          <p
            style={{
              margin: 0,
              color: "#e4b86f",
              fontSize: 14,
              letterSpacing: "0.22em",
              fontWeight: 950,
            }}
          >
            06 / 时代反哺
          </p >

          <h1
            style={{
              margin: "22px 0 0",
              fontSize: "clamp(64px, 7vw, 122px)",
              lineHeight: 1.02,
              letterSpacing: "-0.07em",
              color: "#fff4df",
              fontFamily: "serif",
              textShadow: "0 14px 46px rgba(0,0,0,0.36)",
            }}
          >
            时代反哺
          </h1>

          <div
            style={{
              marginTop: 54,
              minHeight: 360,
              padding: "42px 46px",
              borderRadius: 38,
              background: "rgba(255,244,223,0.08)",
              border: "1px solid rgba(240,194,123,0.16)",
              boxShadow: "0 34px 110px rgba(0,0,0,0.24)",
              backdropFilter: "blur(10px)",
            }}
          >
            <div
              style={{
                display: "grid",
                gap: 18,
              }}
            >
              {finishedLines.map((line, i) => (
                <p
                  key={`${line}-${i}`}
                  style={{
                    margin: 0,
                    color:
                      i === 0
                        ? "#f0c27b"
                        : "rgba(248,239,227,0.86)",
                    fontSize: i === 0 ? 34 : 28,
                    lineHeight: 1.6,
                    fontWeight: i === 0 ? 920 : 760,
                    letterSpacing: "-0.035em",
                    animation: "typeGlowIn 0.35s ease forwards",
                  }}
                >
                  {line}
                </p >
              ))}

              {!allFinished && currentLine < lines.length && (
                <p
                  style={{
                    margin: 0,
                    color:
                      currentLine === 0
                        ? "#f0c27b"
                        : "rgba(248,239,227,0.92)",
                    fontSize: currentLine === 0 ? 34 : 28,
                    lineHeight: 1.6,
                    fontWeight: currentLine === 0 ? 920 : 760,
                    letterSpacing: "-0.035em",
                  }}
                >
                  {currentText}
                  <span
                    style={{
                      display: "inline-block",
                      width: 12,
                      height: currentLine === 0 ? 34 : 28,
                      marginLeft: 8,
                      transform: "translateY(4px)",
                      background: "#e4b86f",
                      animation: "cursorBlink 0.8s infinite",
                    }}
                  />
                </p >
              )}
            </div>
          </div>

          {allFinished && (
            <div
              style={{
                marginTop: 30,
                display: "grid",
                gridTemplateColumns: "1fr auto",
                gap: 24,
                alignItems: "center",
                animation: "typeGlowIn 0.8s ease forwards",
              }}
            >
              <div
                style={{
                  padding: "22px 26px",
                  borderRadius: 26,
                  background: "rgba(0,0,0,0.42)",
                  border: "1px solid rgba(240,194,123,0.14)",
                }}
              >
                <p
                  style={{
                    margin: 0,
                    color: "#e4b86f",
                    fontSize: 18,
                    lineHeight: 1.8,
                    fontWeight: 950,
                  }}
                >
                  不是简单地“多发一点钱”，而是让增长成果重新回到曾经支撑增长的人身上。
                </p >
              </div>

              <p
                style={{
                  margin: 0,
                  color: "rgba(248,239,227,0.66)",
                  fontSize: 14,
                  letterSpacing: "0.08em",
                  fontWeight: 800,
                  whiteSpace: "nowrap",
                }}
              >
                点击右侧继续
              </p >
            </div>
          )}
        </div>
      </section>
    </>
  );
}
function TrapScene({ scene, navOpen, trapRevealed }) {
  const cards = [
    {
      id: "01",
      title: "财政可持续",
      label: "Fiscal Pressure",
      desc: "提高养老金意味着长期支出责任，必须回答钱从哪里来、如何持续支付。",
      detail:
        "风险不是来自保障本身，而是来自没有筹资方案、没有分层设计、没有长期测算的粗放扩张。",
      color: "#d6a35d",
    },
    {
      id: "02",
      title: "国际警示",
      label: "Aging Lessons",
      desc: "一些国家在快速老龄化中遭遇养老金压力，提醒制度扩张需要节奏和边界。",
      detail:
        "日韩等经验说明，人口老龄化、低增长和高福利承诺叠加时，养老金制度会面临更强财政约束。",
      color: "#9b5c3a",
    },
    {
      id: "03",
      title: "制度设计",
      label: "Policy Design",
      desc: "真正的问题不是“该不该保障”，而是如何建立分层、渐进、可持续的保障机制。",
      detail:
        "提高农民养老金不能只靠一句口号，而要与缴费激励、财政补贴、集体经济和长期护理体系一起设计。",
      color: "#6e7f5b",
    },
  ];

  return (
    <>
      <style>
        {`
          @keyframes trapFadeUp {
            from {
              opacity: 0;
              transform: translateY(18px);
              filter: blur(5px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
              filter: blur(0);
            }
          }

          @keyframes trapCardIn {
            from {
              opacity: 0;
              transform: translateY(24px) scale(0.96);
              filter: blur(6px);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
              filter: blur(0);
            }
          }

          @keyframes trapLineGrow {
            from {
              transform: scaleX(0);
              opacity: 0;
            }
            to {
              transform: scaleX(1);
              opacity: 1;
            }
          }
        `}
      </style>

      <section
        style={{
          minHeight: "100vh",
          padding: navOpen
            ? "96px 7vw 76px 300px"
            : "96px 7vw 76px 120px",
          position: "relative",
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: "0.82fr 1.18fr",
          alignItems: "center",
          gap: 64,
          background:
            "radial-gradient(circle at 82% 18%, rgba(214,163,93,0.16) 0%, transparent 26%), radial-gradient(circle at 20% 82%, rgba(110,127,91,0.12) 0%, transparent 30%), linear-gradient(135deg, #15120f 0%, #2a211a 50%, #463321 100%)",
          color: "#f8efe3",
        }}
      >
        {/* 暗色审议遮罩 */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(8,7,6,0.72) 0%, rgba(8,7,6,0.36) 48%, rgba(8,7,6,0.18) 100%)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* 背景证据线 */}
        <div
          style={{
            position: "absolute",
            right: "5%",
            top: "10%",
            width: "54%",
            height: "76%",
            opacity: 0.08,
            backgroundImage:
              "linear-gradient(rgba(248,239,227,0.26) 1px, transparent 1px)",
            backgroundSize: "100% 44px",
            transform: "rotate(-2deg)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        <div
          style={{
            position: "absolute",
            right: "3%",
            bottom: "-6%",
            fontSize: "clamp(150px, 18vw, 320px)",
            fontFamily: "serif",
            fontWeight: 950,
            color: "rgba(248,239,227,0.04)",
            letterSpacing: "-0.16em",
            pointerEvents: "none",
            zIndex: 0,
          }}
        >
          风险
        </div>

        {/* 左侧标题 */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            animation: "trapFadeUp 0.75s ease forwards",
          }}
        >
          <p
            style={{
              margin: 0,
              color: "#d6a35d",
              fontSize: 14,
              letterSpacing: "0.22em",
              fontWeight: 950,
            }}
          >
            07 / 福利陷阱
          </p >

          <h1
            style={{
              margin: "22px 0 0",
              fontSize: "clamp(64px, 6.4vw, 112px)",
              lineHeight: 1.03,
              letterSpacing: "-0.07em",
              color: "#fff4df",
              fontFamily: "serif",
              textShadow: "0 14px 46px rgba(0,0,0,0.34)",
            }}
          >
            风险真实存在
          </h1>

          <p
            style={{
              margin: "28px 0 0",
              fontSize: 25,
              lineHeight: 1.65,
              color: "#f0c27b",
              fontWeight: 880,
              maxWidth: 660,
            }}
          >
            但风险不等于否定改革。
          </p >

          <p
            style={{
              margin: "18px 0 0",
              fontSize: 18,
              lineHeight: 1.9,
              color: "rgba(248,239,227,0.76)",
              maxWidth: 660,
            }}
          >
            提高农民养老金，不是简单把支出做大，而是要回答财政承受力、筹资结构和制度边界。
          </p >

          {!trapRevealed && (
            <p
              style={{
                margin: "42px 0 0",
                fontSize: 15,
                color: "#d6a35d",
                fontWeight: 900,
                letterSpacing: "0.08em",
              }}
            >
              点击右侧，展开三张风险证据卡
            </p >
          )}

          {trapRevealed && (
            <div
              style={{
                marginTop: 34,
                padding: "22px 24px",
                borderRadius: 24,
                background: "rgba(0,0,0,0.56)",
                border: "1px solid rgba(214,163,93,0.18)",
                boxShadow: "0 24px 80px rgba(0,0,0,0.24)",
                animation: "trapCardIn 0.72s ease forwards",
              }}
            >
              <p
                style={{
                  margin: 0,
                  color: "#d6a35d",
                  fontWeight: 950,
                  fontSize: 17,
                  lineHeight: 1.8,
                }}
              >
                所谓福利陷阱，真正警示的不是“不该保障”，而是不能用粗放方式保障。
              </p >

              <p
                style={{
                  margin: "8px 0 0",
                  color: "rgba(255,255,255,0.74)",
                  fontSize: 15,
                  lineHeight: 1.85,
                }}
              >
                如果制度设计得当，提高养老金未必只是福利支出，也可能成为投资于人的起点。
              </p >
            </div>
          )}
        </div>

        {/* 右侧证据墙 */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            minHeight: 590,
            borderRadius: 42,
            background: "rgba(255,244,223,0.08)",
            border: "1px solid rgba(214,163,93,0.16)",
            boxShadow: "0 38px 120px rgba(0,0,0,0.28)",
            backdropFilter: "blur(10px)",
            padding: 32,
            overflow: "hidden",
            animation: "trapFadeUp 0.85s ease forwards",
          }}
        >
          <div
            style={{
              position: "absolute",
              right: -120,
              top: -120,
              width: 340,
              height: 340,
              borderRadius: "50%",
              background:
                "repeating-radial-gradient(circle, rgba(214,163,93,0.10) 0px, rgba(214,163,93,0.10) 1px, transparent 2px, transparent 14px)",
              opacity: 0.42,
            }}
          />

          <div style={{ position: "relative", zIndex: 2 }}>
            <p
              style={{
                margin: 0,
                color: "#d6a35d",
                fontSize: 14,
                letterSpacing: "0.2em",
                fontWeight: 950,
              }}
            >
              RISK EVIDENCE WALL
            </p >

            <h2
              style={{
                margin: "18px 0 0",
                fontSize: 44,
                lineHeight: 1.14,
                color: "#fff4df",
                letterSpacing: "-0.06em",
                fontFamily: "serif",
              }}
            >
              不是否定保障，
              <br />
              而是审视风险
            </h2>

            <div
  style={{
    marginTop: 34,
    display: "grid",
    gridTemplateColumns: trapRevealed
      ? "repeat(3, minmax(0, 1fr))"
      : "1fr",
    gap: trapRevealed ? 18 : 20,
  }}
>
  {cards.map((card, i) => (
    <TrapCard
      key={card.title}
      card={card}
      revealed={trapRevealed}
      delay={i * 0.14}
    />
  ))}
</div>

            {trapRevealed && (
              <div
                style={{
                  marginTop: 24,
                  padding: "18px 22px",
                  borderRadius: 26,
                  background: "rgba(255,244,223,0.10)",
                  border: "1px solid rgba(214,163,93,0.18)",
                  animation: "trapCardIn 0.72s ease forwards",
                  opacity: 0,
                }}
              >
                <p
                  style={{
                    margin: 0,
                    color: "#f0c27b",
                    fontSize: 16,
                    lineHeight: 1.65,
                    fontWeight: 950,
                  }}
                >
                  改革的关键，不是回避支出，而是让支出有来源、有边界、有长期回报。
                </p >
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
function TrapCard({ card, revealed, delay }) {
  const cardAnimation = revealed
    ? `trapCardIn 0.72s ease ${delay}s forwards`
    : "none";

  return (
    <div
      style={{
        position: "relative",
        minHeight: revealed ? 300 : "auto",
        padding: revealed ? "24px 22px" : "26px 28px",
        borderRadius: 28,
        background: revealed
          ? "rgba(255,248,237,0.78)"
          : "rgba(255,248,237,0.12)",
        border: revealed
          ? "1px solid rgba(120,82,38,0.16)"
          : "1px solid rgba(214,163,93,0.14)",
        boxShadow: revealed
          ? "0 24px 80px rgba(0,0,0,0.18)"
          : "none",
        overflow: "hidden",
        animation: cardAnimation,
        opacity: revealed ? 0 : 1,
        transition: "background 0.35s ease, border 0.35s ease",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 7,
          background: card.color,
          opacity: revealed ? 0.9 : 0.5,
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: revealed ? "1fr" : "82px 1fr auto",
          gap: revealed ? 12 : 18,
          alignItems: "center",
        }}
      >
        <div>
          <p
            style={{
              margin: 0,
              color: revealed ? "#8a4f1d" : "#d6a35d",
              fontSize: 12,
              letterSpacing: "0.14em",
              fontWeight: 950,
            }}
          >
            EVIDENCE
          </p >

          <p
            style={{
              margin: "8px 0 0",
              color: revealed ? "#8a4f1d" : "#fff4df",
              fontSize: revealed ? 22 : 30,
              lineHeight: 1,
              fontWeight: 950,
            }}
          >
            {card.id}
          </p >
        </div>

        <div>
          <p
            style={{
              margin: 0,
              color: revealed ? "#2a2118" : "#fff4df",
              fontSize: revealed ? 24 : 30,
              lineHeight: 1.15,
              fontWeight: 950,
              letterSpacing: "-0.05em",
            }}
          >
            {card.title}
          </p >

          <p
            style={{
              margin: "8px 0 0",
              color: revealed ? "#8a4f1d" : "rgba(248,239,227,0.58)",
              fontSize: 12,
              letterSpacing: "0.1em",
              fontWeight: 850,
            }}
          >
            {card.label}
          </p >
        </div>

        {!revealed && (
          <div
            style={{
              width: 76,
              height: 2,
              background: card.color,
              transformOrigin: "left",
              animation: "trapLineGrow 0.9s ease forwards",
            }}
          />
        )}
      </div>

      {revealed && (
        <div
          style={{
            marginTop: 18,
            paddingTop: 16,
            borderTop: "1px solid rgba(120,82,38,0.14)",
          }}
        >
          <p
            style={{
              margin: 0,
              color: "#5f5143",
              fontSize: 15,
              lineHeight: 1.65,
              fontWeight: 800,
            }}
          >
            {card.desc}
          </p >

          <p
            style={{
              margin: "10px 0 0",
              color: "#7a6a5b",
              fontSize: 13,
              lineHeight: 1.65,
            }}
          >
            {card.detail}
          </p >
        </div>
      )}
    </div>
  );
}
function InvestmentScene({ scene, navOpen, investmentRevealed }) {
  const nodes = [
    {
      id: "01",
      title: "基础保障",
      desc: "让农村老人拥有更稳定的现金流。",
      detail: "养老金提高首先改善的是最基本的生活确定性。",
      color: "#d6a35d",
    },
    {
      id: "02",
      title: "医疗可及",
      desc: "买药、复诊和日常照护更容易被承担。",
      detail: "基础保障越稳，医疗支出的冲击就越不容易压垮家庭。",
      color: "#b86f45",
    },
    {
      id: "03",
      title: "家庭减压",
      desc: "减轻子女赡养与照护压力。",
      detail: "老人有托底，家庭就能把更多资源投入教育、就业和生活改善。",
      color: "#8f7f4f",
    },
    {
      id: "04",
      title: "消费回流",
      desc: "养老金会进入乡村日常消费。",
      detail: "这不是钱消失了，而是转化为食品、药品、服务和照护需求。",
      color: "#6e7f5b",
    },
    {
      id: "05",
      title: "县域循环",
      desc: "带动基层服务与地方经济。",
      detail: "养老保障也可能成为县域消费和公共服务建设的稳定需求来源。",
      color: "#4f6f6b",
    },
  ];

  return (
    <>
      <style>
        {`
          @keyframes investFadeUp {
            from {
              opacity: 0;
              transform: translateY(18px);
              filter: blur(5px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
              filter: blur(0);
            }
          }

          @keyframes investNodeIn {
            from {
              opacity: 0;
              transform: translateY(24px) scale(0.94);
              filter: blur(6px);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
              filter: blur(0);
            }
          }

          @keyframes investFlow {
            from {
              transform: scaleX(0);
              opacity: 0;
            }
            to {
              transform: scaleX(1);
              opacity: 1;
            }
          }
        `}
      </style>

      <section
        style={{
          minHeight: "100vh",
          padding: navOpen
            ? "96px 7vw 76px 300px"
            : "96px 7vw 76px 120px",
          position: "relative",
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: "0.78fr 1.22fr",
          alignItems: "center",
          gap: 64,
          background:
            "radial-gradient(circle at 78% 20%, rgba(214,163,93,0.18) 0%, transparent 28%), radial-gradient(circle at 18% 82%, rgba(110,127,91,0.16) 0%, transparent 30%), linear-gradient(135deg, #17130f 0%, #2c2118 50%, #4d3823 100%)",
          color: "#f8efe3",
        }}
      >
        {/* 背景柔化层 */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(8,7,6,0.66) 0%, rgba(8,7,6,0.32) 48%, rgba(8,7,6,0.16) 100%)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* 背景大字 */}
        <div
          style={{
            position: "absolute",
            right: "3%",
            bottom: "-7%",
            fontSize: "clamp(150px, 18vw, 320px)",
            fontFamily: "serif",
            fontWeight: 950,
            color: "rgba(248,239,227,0.04)",
            letterSpacing: "-0.14em",
            pointerEvents: "none",
            zIndex: 0,
          }}
        >
          投资
        </div>

        {/* 左侧 */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            animation: "investFadeUp 0.75s ease forwards",
          }}
        >
          <p
            style={{
              margin: 0,
              color: "#d6a35d",
              fontSize: 14,
              letterSpacing: "0.22em",
              fontWeight: 950,
            }}
          >
            08 / 投资于人
          </p >

          <h1
            style={{
              margin: "22px 0 0",
              fontSize: "clamp(64px, 6.4vw, 112px)",
              lineHeight: 1.03,
              letterSpacing: "-0.07em",
              color: "#fff4df",
              fontFamily: "serif",
              textShadow: "0 14px 46px rgba(0,0,0,0.34)",
            }}
          >
            不只是支出
            <br />
            而是投资
          </h1>

          <p
            style={{
              margin: "28px 0 0",
              fontSize: 25,
              lineHeight: 1.65,
              color: "#f0c27b",
              fontWeight: 880,
              maxWidth: 660,
            }}
          >
            提高养老金，不一定只是“福利包袱”。
          </p >

          <p
            style={{
              margin: "18px 0 0",
              fontSize: 18,
              lineHeight: 1.9,
              color: "rgba(248,239,227,0.76)",
              maxWidth: 660,
            }}
          >
            对农村老人而言，基础养老金不是孤立的转移支付。它会进入生活、家庭、医疗和县域消费，形成一条重新流动的社会链条。
          </p >

          {!investmentRevealed && (
            <p
              style={{
                margin: "42px 0 0",
                fontSize: 15,
                color: "#d6a35d",
                fontWeight: 900,
                letterSpacing: "0.08em",
              }}
            >
              点击右侧，点亮这条投资链
            </p >
          )}

          {investmentRevealed && (
            <div
              style={{
                marginTop: 34,
                padding: "22px 24px",
                borderRadius: 24,
                background: "rgba(0,0,0,0.54)",
                border: "1px solid rgba(214,163,93,0.18)",
                boxShadow: "0 24px 80px rgba(0,0,0,0.24)",
                animation: "investNodeIn 0.72s ease forwards",
              }}
            >
              <p
                style={{
                  margin: 0,
                  color: "#d6a35d",
                  fontWeight: 950,
                  fontSize: 17,
                  lineHeight: 1.8,
                }}
              >
                钱不是消失了，而是重新进入人的生活、家庭和地方经济。
              </p >

              <p
                style={{
                  margin: "8px 0 0",
                  color: "rgba(255,255,255,0.74)",
                  fontSize: 15,
                  lineHeight: 1.85,
                }}
              >
                当保障被设计得更稳定，它就可能从“兜底支出”转化为社会长期韧性的投资。
              </p >
            </div>
          )}
        </div>

        {/* 右侧投资链 */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            minHeight: 650,
            borderRadius: 42,
            background: "rgba(255,244,223,0.08)",
            border: "1px solid rgba(214,163,93,0.16)",
            boxShadow: "0 38px 120px rgba(0,0,0,0.28)",
            backdropFilter: "blur(10px)",
            padding: 36,
            overflow: "hidden",
            animation: "investFadeUp 0.85s ease forwards",
          }}
        >
          <p
            style={{
              margin: 0,
              color: "#d6a35d",
              fontSize: 14,
              letterSpacing: "0.2em",
              fontWeight: 950,
            }}
          >
            SOCIAL INVESTMENT CHAIN
          </p >

          <h2
            style={{
              margin: "18px 0 0",
              fontSize: 44,
              lineHeight: 1.14,
              color: "#fff4df",
              letterSpacing: "-0.06em",
              fontFamily: "serif",
            }}
          >
            一笔养老金，
            <br />
            如何重新流动？
          </h2>

          <div
            style={{
              marginTop: 44,
              position: "relative",
              display: "grid",
              gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
              gap: 18,
              alignItems: "stretch",
            }}
          >
            {/* 流动线 */}
            <div
              style={{
                position: "absolute",
                left: "6%",
                right: "6%",
                top: 48,
                height: 4,
                borderRadius: 999,
                background: "rgba(214,163,93,0.28)",
                transformOrigin: "left",
                animation: investmentRevealed
                  ? "investFlow 1.2s ease forwards"
                  : "none",
                opacity: investmentRevealed ? 1 : 0.28,
              }}
            />

            {nodes.map((node, i) => (
              <InvestmentNode
                key={node.title}
                node={node}
                revealed={investmentRevealed}
                delay={i * 0.16}
              />
            ))}
          </div>

          {investmentRevealed && (
            <div
              style={{
                marginTop: 36,
                padding: "22px 24px",
                borderRadius: 26,
                background: "rgba(255,244,223,0.10)",
                border: "1px solid rgba(214,163,93,0.18)",
                animation: "investNodeIn 0.72s ease 0.72s forwards",
                opacity: 0,
              }}
            >
              <p
                style={{
                  margin: 0,
                  color: "#f0c27b",
                  fontSize: 18,
                  lineHeight: 1.75,
                  fontWeight: 950,
                }}
              >
                这不是把钱“花掉”，而是把人的晚年、家庭的稳定和基层社会的韧性重新连接起来。
              </p >
            </div>
          )}
        </div>
      </section>
    </>
  );
}
function InvestmentNode({ node, revealed, delay }) {
  const nodeAnimation = revealed
    ? `investNodeIn 0.72s ease ${delay}s forwards`
    : "none";

  return (
    <div
      style={{
        position: "relative",
        minHeight: 330,
        padding: "24px 20px",
        borderRadius: 30,
        background: revealed
          ? "rgba(255,248,237,0.78)"
          : "rgba(255,248,237,0.10)",
        border: revealed
          ? "1px solid rgba(120,82,38,0.16)"
          : "1px solid rgba(214,163,93,0.14)",
        boxShadow: revealed
          ? "0 24px 80px rgba(0,0,0,0.18)"
          : "none",
        animation: nodeAnimation,
        opacity: revealed ? 0 : 1,
        transition: "background 0.35s ease, border 0.35s ease",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: "50%",
          background: revealed ? node.color : "rgba(214,163,93,0.22)",
          color: revealed ? "#fff8ed" : "#d6a35d",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 950,
          fontSize: 16,
          marginBottom: 28,
          position: "relative",
          zIndex: 2,
          boxShadow: revealed ? `0 12px 36px ${node.color}55` : "none",
        }}
      >
        {node.id}
      </div>

      <p
        style={{
          margin: 0,
          color: revealed ? "#2a2118" : "#fff4df",
          fontSize: 24,
          lineHeight: 1.15,
          fontWeight: 950,
          letterSpacing: "-0.05em",
        }}
      >
        {node.title}
      </p >

      <p
        style={{
          margin: "16px 0 0",
          color: revealed ? "#5f5143" : "rgba(248,239,227,0.60)",
          fontSize: 15,
          lineHeight: 1.65,
          fontWeight: 760,
        }}
      >
        {revealed ? node.desc : "等待点亮"}
      </p >

      {revealed && (
        <p
          style={{
            margin: "18px 0 0",
            color: "#7a6a5b",
            fontSize: 13,
            lineHeight: 1.7,
          }}
        >
          {node.detail}
        </p >
      )}
    </div>
  );
}
function ToolkitScene({ scene, navOpen, toolkitRevealed }) {
  const tools = [
    {
      id: "01",
      title: "分层提标",
      subtitle: "先托住最脆弱的人",
      desc: "优先提高低收入、高龄、失能农村老人的基础保障水平。",
      detail: "不是平均加码，而是把有限资源先投向风险更高、承压更重的人群。",
      color: "#d6a35d",
    },
    {
      id: "02",
      title: "多元筹资",
      subtitle: "钱从哪里来",
      desc: "中央财政、地方财政、集体经济与个人缴费共同分担。",
      detail: "真正可持续的制度，不能只依靠单一财政口径，而要形成稳定、多层次的筹资结构。",
      color: "#b86f45",
    },
    {
      id: "03",
      title: "制度衔接",
      subtitle: "不让保障碎片化",
      desc: "推动城乡居民养老保险与医疗、长期护理、社会救助制度协同。",
      detail: "养老金不是孤岛，必须和医疗报销、照护服务、救助体系一起发挥作用。",
      color: "#6e7f5b",
    },
    {
      id: "04",
      title: "照护补位",
      subtitle: "钱之外还有服务",
      desc: "把养老金提高与农村养老服务、助餐、巡访、护理支持结合起来。",
      detail: "对失能、高龄老人来说，现金保障需要和身边可获得的服务一起出现。",
      color: "#4f6f6b",
    },
  ];

  return (
    <>
      <style>
        {`
          @keyframes toolkitFadeUp {
            from {
              opacity: 0;
              transform: translateY(18px);
              filter: blur(5px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
              filter: blur(0);
            }
          }

          @keyframes toolkitCardIn {
            from {
              opacity: 0;
              transform: translateY(22px) scale(0.95);
              filter: blur(6px);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
              filter: blur(0);
            }
          }

          @keyframes toolkitLine {
            from {
              transform: scaleX(0);
              opacity: 0;
            }
            to {
              transform: scaleX(1);
              opacity: 1;
            }
          }
        `}
      </style>

      <section
        style={{
          minHeight: "100vh",
          padding: navOpen
            ? "96px 7vw 76px 300px"
            : "96px 7vw 76px 120px",
          position: "relative",
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: "0.78fr 1.22fr",
          alignItems: "center",
          gap: 64,
          background:
            "radial-gradient(circle at 78% 20%, rgba(214,163,93,0.16) 0%, transparent 28%), radial-gradient(circle at 18% 82%, rgba(79,111,107,0.14) 0%, transparent 30%), linear-gradient(135deg, #17130f 0%, #2d241a 50%, #4a3622 100%)",
          color: "#f8efe3",
        }}
      >
        {/* 背景柔化 */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(8,7,6,0.66) 0%, rgba(8,7,6,0.32) 48%, rgba(8,7,6,0.16) 100%)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* 背景大字 */}
        <div
          style={{
            position: "absolute",
            right: "3%",
            bottom: "-7%",
            fontSize: "clamp(150px, 18vw, 320px)",
            fontFamily: "serif",
            fontWeight: 950,
            color: "rgba(248,239,227,0.04)",
            letterSpacing: "-0.14em",
            pointerEvents: "none",
            zIndex: 0,
          }}
        >
          工具
        </div>

        {/* 左侧标题 */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            animation: "toolkitFadeUp 0.75s ease forwards",
          }}
        >
          <p
            style={{
              margin: 0,
              color: "#d6a35d",
              fontSize: 14,
              letterSpacing: "0.22em",
              fontWeight: 950,
            }}
          >
            09 / 破局工具箱
          </p >

          <h1
            style={{
              margin: "22px 0 0",
              fontSize: "clamp(64px, 6.4vw, 112px)",
              lineHeight: 1.03,
              letterSpacing: "-0.07em",
              color: "#fff4df",
              fontFamily: "serif",
              textShadow: "0 14px 46px rgba(0,0,0,0.34)",
            }}
          >
            不是一把钥匙
            <br />
            而是一组工具
          </h1>

          <p
            style={{
              margin: "28px 0 0",
              fontSize: 25,
              lineHeight: 1.65,
              color: "#f0c27b",
              fontWeight: 880,
              maxWidth: 660,
            }}
          >
            破局不靠单一答案，而靠一组制度工具。
          </p >

          <p
            style={{
              margin: "18px 0 0",
              fontSize: 18,
              lineHeight: 1.9,
              color: "rgba(248,239,227,0.76)",
              maxWidth: 660,
            }}
          >
            如果说提高农民养老金是一道政策命题，那么答案不应只是“加钱”，而是如何让筹资、待遇、医疗和照护一起运转。
          </p >

          {!toolkitRevealed && (
            <p
              style={{
                margin: "42px 0 0",
                fontSize: 15,
                color: "#d6a35d",
                fontWeight: 900,
                letterSpacing: "0.08em",
              }}
            >
              点击右侧，打开破局工具箱
            </p >
          )}

          {toolkitRevealed && (
            <div
              style={{
                marginTop: 34,
                padding: "22px 24px",
                borderRadius: 24,
                background: "rgba(0,0,0,0.54)",
                border: "1px solid rgba(214,163,93,0.18)",
                boxShadow: "0 24px 80px rgba(0,0,0,0.24)",
                animation: "toolkitCardIn 0.72s ease forwards",
              }}
            >
              <p
                style={{
                  margin: 0,
                  color: "#d6a35d",
                  fontWeight: 950,
                  fontSize: 17,
                  lineHeight: 1.8,
                }}
              >
                真正的破局，不是把一个数字简单抬高。
              </p >

              <p
                style={{
                  margin: "8px 0 0",
                  color: "rgba(255,255,255,0.74)",
                  fontSize: 15,
                  lineHeight: 1.85,
                }}
              >
                而是让养老金、医疗、照护和基层服务形成组合，让制度托底真正抵达人的晚年。
              </p >
            </div>
          )}
        </div>

        {/* 右侧工具箱 */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            minHeight: 650,
            borderRadius: 42,
            background: "rgba(255,244,223,0.08)",
            border: "1px solid rgba(214,163,93,0.16)",
            boxShadow: "0 38px 120px rgba(0,0,0,0.28)",
            backdropFilter: "blur(10px)",
            padding: 36,
            overflow: "hidden",
            animation: "toolkitFadeUp 0.85s ease forwards",
          }}
        >
          <p
            style={{
              margin: 0,
              color: "#d6a35d",
              fontSize: 14,
              letterSpacing: "0.2em",
              fontWeight: 950,
            }}
          >
            POLICY TOOLKIT
          </p >

          <h2
            style={{
              margin: "18px 0 0",
              fontSize: 44,
              lineHeight: 1.14,
              color: "#fff4df",
              letterSpacing: "-0.06em",
              fontFamily: "serif",
            }}
          >
            四件工具，
            <br />
            共同回答“怎么做”
          </h2>

          <div
            style={{
              marginTop: 36,
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: 20,
            }}
          >
            {tools.map((tool, i) => (
              <ToolkitCard
                key={tool.title}
                tool={tool}
                revealed={toolkitRevealed}
                delay={i * 0.12}
              />
            ))}
          </div>

          {toolkitRevealed && (
            <div
              style={{
                marginTop: 26,
                padding: "20px 24px",
                borderRadius: 26,
                background: "rgba(255,244,223,0.10)",
                border: "1px solid rgba(214,163,93,0.18)",
                animation: "toolkitCardIn 0.72s ease 0.46s forwards",
                opacity: 0,
              }}
            >
              <p
                style={{
                  margin: 0,
                  color: "#f0c27b",
                  fontSize: 17,
                  lineHeight: 1.7,
                  fontWeight: 950,
                }}
              >
                从“该不该提高”走向“如何可持续提高”，才是真正的制度突围。
              </p >
            </div>
          )}
        </div>
      </section>
    </>
  );
}
function ToolkitCard({ tool, revealed, delay }) {
  const cardAnimation = revealed
    ? `toolkitCardIn 0.72s ease ${delay}s forwards`
    : "none";

  return (
    <div
      style={{
        position: "relative",
        minHeight: 230,
        padding: "24px 24px",
        borderRadius: 30,
        background: revealed
          ? "rgba(255,248,237,0.78)"
          : "rgba(255,248,237,0.10)",
        border: revealed
          ? "1px solid rgba(120,82,38,0.16)"
          : "1px solid rgba(214,163,93,0.14)",
        boxShadow: revealed
          ? "0 24px 80px rgba(0,0,0,0.18)"
          : "none",
        animation: cardAnimation,
        opacity: revealed ? 0 : 1,
        transition: "background 0.35s ease, border 0.35s ease",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 8,
          background: tool.color,
          opacity: revealed ? 0.9 : 0.5,
        }}
      />

      <p
        style={{
          margin: 0,
          color: revealed ? "#8a4f1d" : "#d6a35d",
          fontSize: 13,
          letterSpacing: "0.16em",
          fontWeight: 950,
        }}
      >
        TOOL {tool.id}
      </p >

      <p
        style={{
          margin: "14px 0 0",
          color: revealed ? "#2a2118" : "#fff4df",
          fontSize: 30,
          lineHeight: 1.1,
          fontWeight: 950,
          letterSpacing: "-0.06em",
        }}
      >
        {tool.title}
      </p >

      <p
        style={{
          margin: "10px 0 0",
          color: revealed ? "#8a4f1d" : "rgba(248,239,227,0.58)",
          fontSize: 14,
          lineHeight: 1.5,
          fontWeight: 880,
        }}
      >
        {tool.subtitle}
      </p >

      {revealed && (
        <div
          style={{
            marginTop: 18,
            paddingTop: 16,
            borderTop: "1px solid rgba(120,82,38,0.14)",
          }}
        >
          <p
            style={{
              margin: 0,
              color: "#5f5143",
              fontSize: 15,
              lineHeight: 1.65,
              fontWeight: 800,
            }}
          >
            {tool.desc}
          </p >

          <p
            style={{
              margin: "10px 0 0",
              color: "#7a6a5b",
              fontSize: 13,
              lineHeight: 1.65,
            }}
          >
            {tool.detail}
          </p >
        </div>
      )}

      {!revealed && (
        <div
          style={{
            position: "absolute",
            right: 22,
            bottom: 22,
            width: 76,
            height: 2,
            background: tool.color,
            transformOrigin: "left",
            animation: "toolkitLine 0.9s ease forwards",
          }}
        />
      )}
    </div>
  );
}
function EndingScene({ scene, navOpen }) {
  return (
    <>
      <style>
        {`
          @keyframes endingFadeUp {
            from {
              opacity: 0;
              transform: translateY(20px);
              filter: blur(5px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
              filter: blur(0);
            }
          }

          @keyframes endingLineGrow {
            from {
              transform: scaleX(0);
              opacity: 0;
            }
            to {
              transform: scaleX(1);
              opacity: 1;
            }
          }

          @keyframes endingGlow {
            0%, 100% {
              opacity: 0.34;
              transform: scale(1);
            }
            50% {
              opacity: 0.56;
              transform: scale(1.04);
            }
          }
        `}
      </style>

      <section
        style={{
          minHeight: "100vh",
          padding: navOpen
            ? "110px 8vw 86px 300px"
            : "110px 8vw 86px 120px",
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          backgroundImage: "url('/images/end.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
          color: "#f8efe3",
        }}
      >
        {/* 背景遮罩 */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(12,9,6,0.72) 0%, rgba(12,9,6,0.42) 46%, rgba(12,9,6,0.18) 100%)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* 暖色光晕 */}
        <div
          style={{
            position: "absolute",
            left: "12%",
            bottom: "10%",
            width: 360,
            height: 360,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(240,194,123,0.26) 0%, transparent 68%)",
            filter: "blur(8px)",
            animation: "endingGlow 4.8s ease-in-out infinite",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 2,
            maxWidth: 980,
            animation: "endingFadeUp 0.9s ease forwards",
          }}
        >
          <p
            style={{
              margin: 0,
              color: "#e4b86f",
              fontSize: 14,
              letterSpacing: "0.24em",
              fontWeight: 950,
            }}
          >
            10 / 结尾
          </p >

          <h1
            style={{
              margin: "24px 0 0",
              fontSize: "clamp(64px, 7vw, 128px)",
              lineHeight: 1.04,
              letterSpacing: "-0.08em",
              color: "#fff4df",
              fontFamily: "serif",
              textShadow: "0 16px 54px rgba(0,0,0,0.45)",
            }}
          >
            让晚年，
            <br />
            被制度看见
          </h1>

          <div
            style={{
              marginTop: 34,
              width: 220,
              height: 3,
              borderRadius: 999,
              background: "#e4b86f",
              transformOrigin: "left",
              animation: "endingLineGrow 0.95s ease 0.25s forwards",
              opacity: 0,
            }}
          />

          <p
            style={{
              margin: "36px 0 0",
              maxWidth: 760,
              fontSize: 24,
              lineHeight: 1.8,
              color: "rgba(255,244,223,0.88)",
              fontWeight: 760,
              textShadow: "0 10px 32px rgba(0,0,0,0.38)",
            }}
          >
            农村养老不是一个遥远的群体议题，而是中国式现代化绕不开的制度考题。
          </p >

          <div
            style={{
              marginTop: 34,
              padding: "26px 30px",
              borderRadius: 30,
              background: "rgba(0,0,0,0.46)",
              border: "1px solid rgba(240,194,123,0.16)",
              boxShadow: "0 28px 90px rgba(0,0,0,0.26)",
              backdropFilter: "blur(10px)",
              maxWidth: 820,
            }}
          >
            <p
              style={{
                margin: 0,
                color: "#e4b86f",
                fontSize: 18,
                lineHeight: 1.85,
                fontWeight: 950,
              }}
            >
              真正的制度突围，不只是提高一个数字。
            </p >

            <p
              style={{
                margin: "10px 0 0",
                color: "rgba(255,255,255,0.76)",
                fontSize: 16,
                lineHeight: 1.9,
              }}
            >
              而是让历史贡献、现实困境和未来保障被放进同一张制度蓝图里，让每一个曾经支撑土地、粮食与家庭的人，都能在晚年获得更稳固的尊严。
            </p >
          </div>

          <p
            style={{
              margin: "34px 0 0",
              color: "rgba(255,244,223,0.66)",
              fontSize: 14,
              letterSpacing: "0.12em",
              fontWeight: 800,
            }}
          >
            中国农民养老的制度突围
          </p >
        </div>
      </section>
    </>
  );
}
