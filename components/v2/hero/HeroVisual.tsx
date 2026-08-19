"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import EmberField from "./EmberField";
import { heroAssets } from "@/lib/v2/assets";

function subscribeReducedMotion(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}
function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function getReducedMotionServerSnapshot() {
  return false;
}

/**
 * Hero의 순수 비주얼 레이어(사진 + smoke/glow/ember FX). 텍스트는 넣지 않는다 —
 * 부모(Hero.tsx)가 같은 stage 좌표계 위에 타이포를 별도로 얹는다.
 *
 * 절차적 3D steak/charcoal 대신, reference를 그대로 소스로 쓴다: 사실적인
 * 마블링/숯 텍스처를 procedural shader로 따라가는 것보다, 실제 사진 위에
 * 미세한 motion layer를 얹는 쪽이 reference에 훨씬 가깝다. 사진에서는 코너의
 * 타이포/UI 글자와 하단 라인/화살표를 지웠다(hero-backdrop.png) — HTML
 * 타이포/구분선이 그 위에 얹힌다.
 *
 * 고기는 알파채널로 오려낸 hero-meat.png를 hero-backdrop.png(고기 자리가
 * 메워진 배경) 위에 별도 레이어로 얹어 렌더한다 — 과거에는 이 분리를 이용해
 * 고기에만 Y축 floating을 걸었으나, 현재는 floating을 제거하고 고기를
 * reference 기준 정적 위치에 고정했다. 레이어 자체는 alpha extraction
 * 결과물이라 그대로 유지.
 *
 * 이 Hero에서 움직이는 것은 ember/spark뿐이다 — 고기, mouse parallax,
 * camera move 등 다른 motion은 의도적으로 넣지 않는다.
 */
export default function HeroVisual() {
  const [loaded, setLoaded] = useState(false);
  // matchMedia는 React 바깥의(외부) 값이라 useSyncExternalStore로 구독한다 —
  // SSR/첫 클라이언트 렌더는 항상 getServerSnapshot(false)으로 일치시키고,
  // hydration 이후에만 실제 값으로 갱신되어 hydration mismatch가 나지 않는다.
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          transition: "opacity 1.2s var(--ease-cinematic)",
          opacity: loaded ? 1 : 0,
        }}
      >
        <Image
          src={heroAssets.backdrop}
          alt=""
          fill
          priority
          // dt: 미만(모바일)에서는 object-cover가 세로 기준으로 스케일하며
          // 가로 ~1.9~2.2배로 확대 크롭한다("100vw"는 이 확대를 반영하지
          // 못해 항상 최소 640w 후보만 받아와 charcoal이 흐리게 보였다).
          // 실측(360~430px)상 필요한 유효 폭이 1200~1400px이라 1200px를
          // 모바일 하한으로 지정 — 항상 최대 버킷(1920/3840)을 강제하지
          // 않으면서 640w보다는 훨씬 선명한 후보가 선택되게 한다. desktop
          // (dt:, 90rem+)은 기존 100vw 그대로 유지 — object-cover가 거의
          // 크롭하지 않아 원래도 충분했다.
          sizes="(min-width: 90rem) 100vw, 1200px"
          className="object-cover object-center"
          onLoad={() => setLoaded(true)}
        />

        {/* 고기 — DESKTOP 전용(dt: 1440px+), 기존 정밀 좌표 그대로 유지.
            새 backdrop(숯 중심 약 x51%)에 맞춰 정적 위치로 재배치.
            2단계(숯 축소 ~13%)에서 숯 peak가 y57.6%→y64.5%로 내려가서,
            고기-숯 사이 기존 floating gap을 유지하도록 y translate를
            그만큼(+6.9%) 더 내림: 1.2% → 8.1%. x는 숯 중심이 거의 그대로라
            변경 없음.
            바깥 wrapper는 이 정적 translate만 담당하고, 안쪽 wrapper가
            floating(translateY) 애니메이션을 담당한다 — 같은 element에
            정적 transform과 keyframe transform을 같이 걸면 keyframe이
            정적 위치값을 덮어써서 사라지므로 분리했다.
            dt: 미만에서는 완전히 다른 mobile 전용 block(아래)이 대신
            렌더된다 — 이 desktop block은 hidden으로 DOM에서 시각적으로
            빠질 뿐 값 자체는 전혀 건드리지 않는다. */}
        <div
          className="absolute inset-0 hidden dt:block"
          style={{ transform: "translate(-9.9%, 8.1%)" }}
        >
          <div
            className={`absolute inset-0 ${
              reducedMotion ? "" : "animate-hero-meat-float"
            }`}
          >
            <Image
              src={heroAssets.meat}
              alt="숯불 위에 떠 있는 마블링 한우 스테이크, 화담"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* 고기 — MOBILE 전용(dt: 미만). desktop처럼 object-cover로 배경에
            꽉 채우면 세로로 좁은 화면에서 이미지 가로폭 대부분이 잘려나가
            steak가 옆으로 밀리고 crop된다. 대신 object-contain 박스로
            바꿔 alpha-cutout 캔버스(1536×1024) 전체를 항상 그대로 보여준다
            — steak가 어떤 모바일 폭에서도 잘리지 않는 유일한 방법.
            단, steak 실픽셀은 캔버스 안에서 x 46.6~76.0%, y 24.8~49.0%
            (center 61.3%, 36.9%)에만 있고 나머지는 투명이라, 박스를
            화면폭 그대로(100%) 쓰면 steak가 아주 작고 우측 상단에 치우쳐
            보인다(alpha 스캔으로 실측). 그래서 박스 자체는 화면보다 훨씬
            크게(258.5vw) 키우고 — steak 폭이 정확히 화면의 76%가 되도록
            역산한 값 — steak의 중심(61.3%, 36.9%)이 화면 중앙 상단에
            오도록 translateX/calc(top)으로 끌어당긴다. 나머지 투명 여백은
            부모의 overflow-hidden에 의해 잘려 보이지 않는다. 가로 정렬은
            static transform이라 아래 floating(Y translateY) 애니메이션과
            충돌하지 않는다. */}
        <div
          className="absolute left-1/2 dt:hidden"
          style={{
            top: "calc(52% - 63.6vw)",
            width: "258.5vw",
            transform: "translateX(-61.3%)",
          }}
        >
          <div
            className={`relative aspect-[3/2] w-full ${
              reducedMotion ? "" : "animate-hero-meat-float-mobile"
            }`}
          >
            <Image
              src={heroAssets.meat}
              alt="숯불 위에 떠 있는 마블링 한우 스테이크, 화담"
              fill
              priority
              sizes="1200px"
              className="object-contain object-center"
            />
          </div>
        </div>
      </div>

      {/* 숯 틈 사이 deep red/orange glow — 하나의 큰 덩어리가 아니라, 실제
          사진 속 숯 틈(gap) 위치에 맞춘 작은 glow 여러 개를 겹쳐 "틈에서
          올라오는 열기"처럼 보이게 한다. 서로 다른 delay로 비동기 flicker.
          위치는 2단계(숯 ~13% 축소)로 교체된 새 hero-backdrop.png의 ember
          밝기 클러스터를 분석해 다시 잡은 좌표. */}
      <div
        className={`pointer-events-none absolute inset-0 ${
          reducedMotion ? "" : "animate-hero-glow"
        }`}
        style={{
          background:
            "radial-gradient(10% 9% at 54% 76%, rgba(230,95,35,0.6) 0%, rgba(215,70,20,0.3) 50%, rgba(215,70,20,0) 78%)",
          mixBlendMode: "screen",
        }}
      />
      <div
        className={`pointer-events-none absolute inset-0 ${
          reducedMotion ? "" : "animate-hero-glow"
        }`}
        style={{
          background:
            "radial-gradient(7.5% 6% at 47% 76%, rgba(225,85,25,0.48) 0%, rgba(200,60,15,0.2) 55%, rgba(200,60,15,0) 78%)",
          mixBlendMode: "screen",
          animationDelay: "-2.1s",
          animationDuration: "6.5s",
        }}
      />
      <div
        className={`pointer-events-none absolute inset-0 ${
          reducedMotion ? "" : "animate-hero-glow"
        }`}
        style={{
          background:
            "radial-gradient(6.5% 5% at 66% 77%, rgba(225,90,30,0.45) 0%, rgba(200,60,15,0.19) 55%, rgba(200,60,15,0) 78%)",
          mixBlendMode: "screen",
          animationDelay: "-3.6s",
          animationDuration: "5.8s",
        }}
      />
      <div
        className={`pointer-events-none absolute inset-0 ${
          reducedMotion ? "" : "animate-hero-glow"
        }`}
        style={{
          background:
            "radial-gradient(12% 6.5% at 51% 81%, rgba(220,75,20,0.35) 0%, rgba(190,50,12,0.15) 55%, rgba(190,50,12,0) 78%)",
          mixBlendMode: "screen",
          animationDelay: "-0.8s",
          animationDuration: "6s",
        }}
      />

      {/* 고기 아랫면 반사광 — 재배치된 고기 위치(translate y 1.2%→8.1%)에
          맞춰 y좌표도 같은 폭(+6.9%)만큼 내림: 50% → 57%. */}
      <div
        className={`pointer-events-none absolute inset-0 ${
          reducedMotion ? "" : "animate-hero-glow"
        }`}
        style={{
          background:
            "radial-gradient(17% 9% at 49% 57%, rgba(235,120,55,0.35) 0%, rgba(235,120,55,0) 70%)",
          mixBlendMode: "screen",
        }}
      />

      {!reducedMotion && (
        <>
          <div
            className="pointer-events-none absolute inset-0 animate-hero-smoke-a"
            style={{
              background:
                "radial-gradient(22% 30% at 46% 40%, rgba(200,190,180,0.5) 0%, rgba(200,190,180,0) 70%)",
              filter: "blur(18px)",
              mixBlendMode: "screen",
              opacity: 0.12,
            }}
          />
          <div
            className="pointer-events-none absolute inset-0 animate-hero-smoke-b"
            style={{
              background:
                "radial-gradient(18% 26% at 58% 32%, rgba(190,180,170,0.5) 0%, rgba(190,180,170,0) 70%)",
              filter: "blur(22px)",
              mixBlendMode: "screen",
              opacity: 0.1,
            }}
          />
        </>
      )}

      <EmberField reducedMotion={reducedMotion} />

      {/* vignette — 거의 완전한 black, 코너 타이포 가독성 확보 */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 60% at 50% 54%, transparent 40%, rgba(0,0,0,0.5) 78%, rgba(0,0,0,0.94) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 14%, rgba(0,0,0,0) 78%, rgba(0,0,0,0.6) 100%)",
        }}
      />
    </div>
  );
}
