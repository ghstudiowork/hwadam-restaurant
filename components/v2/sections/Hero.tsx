import HeroVisual from "@/components/v2/hero/HeroVisual";
import { MenuProvider } from "@/components/v2/nav/MenuContext";
import MenuTrigger from "@/components/v2/nav/MenuTrigger";
import MenuOverlay from "@/components/v2/nav/MenuOverlay";

/**
 * Desktop Hero — reference(public/images/hwadam-hero-reference.png)를
 * source of truth로 재현한다.
 *
 * 절차적 3D 대신 reference 사진 자체를 비주얼로 쓴다(HeroVisual). 사진은
 * viewport 전체를 채우는 "stage"(section과 동일한 full-bleed box) 위에
 * object-fit: cover로 놓인다 — 예전에는 aspect-[3/2] + width: min(100%,150svh)로
 * stage를 letterbox(pillarbox) 처리해 이미지 전체를 항상 보여줬지만, 이 방식은
 * desktop 비율(1440~1920, 1.5보다 넓음)에서 좌우에 큰 검은 여백을 남겨 배경이
 * viewport를 채우지 못하는 것처럼 보였다. steak(y 25~49%)와 charcoal 더미
 * (y 57~88%)는 이미지 세로축 중앙대에 있어, cover 크롭이 위/아래에서 걷어내는
 * 여백(가장 타이트한 1920px에서도 상하 7.8%)에 결코 닿지 않는 것을 실측
 * 확인했다 — 그래서 crop 걱정 없이 pillarbox를 제거할 수 있었다.
 * 사진에서 타이포/UI는 전부 지웠다(구분선·다이아몬드·화살표 포함) — 여기서
 * 실제 HTML로 다시 그린다. 모든 타이포 클러스터의 위치는 reference 이미지
 * 위에서 실측한 좌표를 1536×1024 기준 %로 변환한 값이다(px로 고정하지 않음).
 * stage에 container-type: inline-size를 걸어서 cqw 폰트도 비례한다.
 *
 * 이 정밀 배치는 stage가 넓고 얕은 desktop 비율(과제 범위)을 전제로 한다.
 * 세로가 긴 모바일 비율에서는 겹치므로, `dt:`(1440px) 미만에서는 겹치지 않는
 * 단순 flex 레이아웃으로 대체한다.
 */
export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-[100svh] w-full overflow-hidden bg-charcoal"
    >
      <MenuProvider>
      <div
        className="absolute inset-0"
        style={{ containerType: "inline-size" }}
      >
        <HeroVisual />

          {/* dt: 이상에서만 정밀 배치 렌더 — display:contents라 stage 내
              absolute 배치는 그대로 유지되고, 아래(1440px 미만)에서는
              display:none으로 통째로 빠져 겹침을 막는다. */}
          <div className="hidden dt:contents">
          {/* TOP LEFT — 火談 / HWADAM. reference 실측 위치. */}
          <div
            className="pointer-events-none absolute flex flex-col gap-[0.6cqw]"
            style={{ left: "2.5%", top: "5.9%" }}
          >
            <span
              className="font-serif-kr font-semibold text-warm-ivory"
              style={{ fontSize: "clamp(1.1rem, 3.5cqw, 2rem)" }}
            >
              火談
            </span>
            <span
              className="font-sans-kr text-warm-ivory/75 uppercase"
              style={{
                fontSize: "clamp(0.55rem, 1cqw, 0.8rem)",
                letterSpacing: "0.32em",
              }}
            >
              HWADAM
            </span>
          </div>

          {/* TOP RIGHT — MENU. reference 실측 위치. */}
          <MenuTrigger
            className="pointer-events-auto absolute flex items-center gap-[1.1cqw] border-0 bg-transparent p-0"
            style={{ right: "1.9%", top: "7.6%" }}
          >
            <span
              className="font-sans-kr text-warm-ivory/85 uppercase transition-colors hover:text-warm-amber-glow"
              style={{
                fontSize: "clamp(0.65rem, 1.1cqw, 0.95rem)",
                letterSpacing: "0.3em",
              }}
            >
              Menu
            </span>
            <span
              className="w-px bg-warm-ivory/25"
              style={{ height: "clamp(0.85rem, 1.6cqw, 1.15rem)" }}
            />
            <span className="flex flex-col" style={{ gap: "0.5cqw" }}>
              <span
                className="block h-px bg-warm-ivory/70"
                style={{ width: "clamp(0.85rem, 1.7cqw, 1.3rem)" }}
              />
              <span
                className="block h-px bg-warm-ivory/70"
                style={{ width: "clamp(0.85rem, 1.7cqw, 1.3rem)" }}
              />
              <span
                className="block h-px bg-warm-ivory/70"
                style={{ width: "clamp(0.85rem, 1.7cqw, 1.3rem)" }}
              />
            </span>
          </MenuTrigger>

          {/* MIDDLE LEFT — headline + subtitle. steak 영역(좌측 경계 약 44.6%)과
              눈에 띄게 분리되도록 왼쪽 끝(1.2%, 뷰포트 가장자리 — 이 구간은
              reference에서도 순수 black이라 안전)까지 확실히 붙인다. */}
          <div
            className="pointer-events-none absolute flex flex-col"
            style={{
              left: "1.2%",
              top: "37%",
              width: "24%",
              gap: "clamp(1.5rem, 2.6cqw, 2.25rem)",
            }}
          >
            <h1
              className="font-serif-kr font-bold text-warm-ivory"
              style={{
                fontSize: "clamp(2.9rem, 4.3cqw, 4.9rem)",
                lineHeight: 1.07,
              }}
            >
              <span className="block">불맛을</span>
              <span className="block">디자인하다.</span>
            </h1>
            <div
              className="flex flex-col"
              style={{ gap: "clamp(0.7rem, 1.1cqw, 1rem)" }}
            >
              <span
                className="h-px bg-warm-amber"
                style={{ width: "clamp(2.25rem, 4.2cqw, 3.5rem)" }}
              />
              <span
                className="font-sans-kr text-warm-amber uppercase"
                style={{
                  fontSize: "clamp(0.65rem, 1.05cqw, 0.95rem)",
                  letterSpacing: "0.28em",
                }}
              >
                Korean Charcoal Dining
              </span>
              <p
                className="font-sans-kr leading-relaxed text-warm-ivory/70"
                style={{ fontSize: "clamp(0.78rem, 1.15cqw, 1rem)" }}
              >
                좋은 사람과의 대화가 깊어지는 곳,
                <br />
                화담은 오직 불과 사람,
                <br />
                그리고 시간만으로 맛을 디자인합니다.
              </p>
            </div>
          </div>

          {/* BOTTOM LEFT — 01 / 06 + 이어지는 구분선/다이아몬드(직접 그림). reference 실측 위치. */}
          <div
            className="pointer-events-none absolute flex items-center gap-4"
            style={{ left: "2.5%", bottom: "6.8%" }}
          >
            <span
              className="font-sans-kr text-warm-ivory/70"
              style={{
                fontSize: "clamp(0.65rem, 1.05cqw, 0.95rem)",
                letterSpacing: "0.2em",
              }}
            >
              01 / 06
            </span>
            <span
              className="relative block h-px bg-warm-ivory/25"
              style={{ width: "clamp(5rem, 9cqw, 10rem)" }}
            >
              <span className="absolute top-1/2 left-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-warm-amber" />
            </span>
          </div>

          {/* BOTTOM RIGHT — SCROLL + vertical line + arrow(직접 그림). reference 실측 위치. */}
          <div
            className="pointer-events-none absolute flex flex-col items-center gap-3"
            style={{ right: "3.6%", bottom: "4.8%" }}
          >
            <span
              className="font-sans-kr text-warm-ivory/60 uppercase"
              style={{
                fontSize: "clamp(0.55rem, 0.95cqw, 0.8rem)",
                letterSpacing: "0.3em",
              }}
            >
              Scroll
            </span>
            <svg
              width="10"
              height="56"
              viewBox="0 0 10 56"
              fill="none"
              className="text-warm-ivory/45"
            >
              <line
                x1="5"
                y1="0"
                x2="5"
                y2="44"
                stroke="currentColor"
                strokeWidth="1"
              />
              <path
                d="M0.5 40 L5 49 L9.5 40"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          </div>
        </div>
      {/* dt: 미만(모바일/태블릿) 대체 레이아웃 — 같은 비주얼 위에, stage 좌표계
          대신 뷰포트 기준 flex 배치를 쓴다. 구분선/화살표는 사진 속 것을 재활용할
          수 없으므로(letterbox로 아주 작아짐) 직접 그린다. */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col px-6 py-8 dt:hidden">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-1.5">
            <span className="font-serif-kr text-xl font-semibold text-warm-ivory">
              火談
            </span>
            <span className="font-sans-kr text-[10px] tracking-[0.32em] text-warm-ivory/75 uppercase">
              HWADAM
            </span>
          </div>

          <MenuTrigger className="pointer-events-auto flex items-center gap-4 border-0 bg-transparent p-0">
            <span className="font-sans-kr text-xs tracking-[0.3em] text-warm-ivory/85 uppercase transition-colors hover:text-warm-amber-glow">
              Menu
            </span>
            <span className="h-4 w-px bg-warm-ivory/25" />
            <span className="flex flex-col gap-[3px]">
              <span className="block h-px w-4 bg-warm-ivory/70" />
              <span className="block h-px w-4 bg-warm-ivory/70" />
              <span className="block h-px w-4 bg-warm-ivory/70" />
            </span>
          </MenuTrigger>
        </div>

        {/* headline — steak visual(HeroVisual의 mobile-only meat block,
            top ~21%)과 겹치지 않도록 top row 바로 아래로 옮겼다(기존에는
            mt-auto로 화면 하단, steak/charcoal과 겹치는 위치였음). 폭을
            제한해 description이 옆으로 길게 늘어지지 않게 한다. */}
        <div className="mt-8 flex max-w-[82%] flex-col gap-4">
          <h1 className="font-serif-kr text-[clamp(2.25rem,9vw,3.25rem)] leading-[1.1] font-bold text-warm-ivory">
            <span className="block">불맛을</span>
            <span className="block">디자인하다.</span>
          </h1>
          <span className="h-px w-12 bg-warm-amber" />
          <span className="font-sans-kr text-xs tracking-[0.28em] text-warm-amber uppercase">
            Korean Charcoal Dining
          </span>
          {/* description은 mobile(<md, 768px)에서만 숨긴다 — 좁은 폭에서
              3줄로 줄바꿈되며 steak(top ~21%) 쪽으로 내려와 겹쳤다. steak
              위치/크기는 건드리지 않고 텍스트만 뺀다. tablet(md~dt)에서는
              겹칠 만큼 세로 폭이 좁지 않으므로 그대로 노출. flex-col
              gap이라 hidden 처리해도(display:none) 남는 gap이 생기지
              않는다. */}
          <p className="hidden font-sans-kr text-sm leading-relaxed text-warm-ivory/70 md:block">
            좋은 사람과의 대화가 깊어지는 곳, 화담은 오직 불과 사람, 그리고
            시간만으로 맛을 디자인합니다.
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <span className="font-sans-kr text-xs tracking-[0.2em] text-warm-ivory/70">
              01 / 06
            </span>
            <span className="h-px w-16 bg-warm-ivory/20" />
          </div>

          <div className="flex flex-col items-center gap-2">
            <span className="font-sans-kr text-[10px] tracking-[0.3em] text-warm-ivory/60 uppercase">
              Scroll
            </span>
            <span className="h-8 w-px bg-warm-ivory/25" />
          </div>
        </div>
      </div>

      <MenuOverlay />
      </MenuProvider>
    </section>
  );
}
