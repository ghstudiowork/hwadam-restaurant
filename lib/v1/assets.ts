/**
 * 에셋 슬롯 중앙 매핑. 화담이 제공한 전용 에셋을 기준으로 사용하며,
 * 앞으로 Pexels/Unsplash 등 임의의 스톡 에셋을 추가하지 않는다.
 * 교체 시 이 파일의 경로만 바꾸면 됨 — 컴포넌트는 건드리지 않음.
 */
export const heroAssets = {
  videoMp4: "/video/hero-temp.mp4",
  poster: "/images/hero-poster-mobile.png",
  /**
   * poster는 화담 전용 에셋(세로 9:16, 집게로 고기를 드는 장면)으로 교체
   * 완료. video는 아직 화담 전용 촬영본이 없어 임시 스톡 유지 —
   * Robin Ramnarain, "Close-up of Glowing Charcoal and Flames on Grill" (Pexels)
   * https://www.pexels.com/video/close-up-of-glowing-charcoal-and-flames-on-grill-35038886/
   */
  status: "poster-final-video-temp" as const,
};

export const brandStoryAssets = {
  image: "/images/brand-story-fire-clean.png",
  /**
   * 화담 전용 최종 비주얼(클린 에셋, 텍스트 없음) — 집게로 숯불 위 고기를
   * 굽는 장면. 카피 "좋은 고기는 / 불을 만나는 순간 완성됩니다."는
   * Desktop/Mobile 모두 라이브 타이포그래피로 노출한다
   * (components/sections/BrandStory.tsx 참고).
   */
  status: "final" as const,
};

export type MenuItem = {
  id: string;
  name: string;
  tag: string;
  image: string;
};

/**
 * 화담 전용 최종 비주얼 3장. 01 원육(플레이팅된 생 등심) → 02 불과 조리
 * (숯불 위 그릴링) → 03 완성된 요리(플레이팅) 순서로 하나의 흐름을
 * 이루도록 배치되어 있다.
 */
export const menuItems: MenuItem[] = [
  {
    id: "01",
    name: "숙성 한우 등심",
    tag: "21 DAYS AGED HANWOO",
    image: "/images/signature-sirloin.png",
  },
  {
    id: "02",
    name: "숯불 눈꽃살",
    tag: "PREMIUM CHARCOAL GRILL",
    image: "/images/signature-snowflake.png",
  },
  {
    id: "03",
    name: "화담 양념갈비",
    tag: "SIGNATURE MARINATED GALBI",
    image: "/images/signature-galbi.png",
  },
];

export type CraftPoint = {
  id: string;
  tagline: string;
  description: string;
};

/**
 * CRAFT 섹션 — ORIGIN / AGING / CHARCOAL을 독립된 3블록이 아니라
 * craftAssets 이미지 한 장 위에서 전달한다. 카피는 craftAssets 이미지에
 * 새겨진 문구와 동일하게 맞춰 Mobile 라이브 타이포그래피와 Desktop
 * 이미지 카피가 통일되도록 한다.
 */
export const craftPoints: CraftPoint[] = [
  {
    id: "ORIGIN",
    tagline: "엄선한 한우, 그 시작의 가치",
    description: "좋은 고기는 좋은 품종에서부터 시작됩니다.",
  },
  {
    id: "AGING",
    tagline: "시간이 만드는 깊은 풍미",
    description: "최적의 온도와 습도에서 정성스럽게 숙성합니다.",
  },
  {
    id: "CHARCOAL",
    tagline: "참숯이 완성하는 불의 예술",
    description: "깊고 균일한 열로 본연의 맛을 끌어올립니다.",
  },
];

export const craftAssets = {
  image: "/images/craft-philosophy-clean.png",
  /**
   * 화담 전용 최종 비주얼(클린 에셋, 텍스트 없음) — ORIGIN·AGING·CHARCOAL을
   * 하나의 장면(가로 트립틱)으로 응축했다. Desktop(1440px+)에서는 원본
   * 비율 그대로 전체 노출, Mobile에서는 CHARCOAL 쪽으로 세로 크롭한다.
   * craftPoints는 Desktop/Mobile 모두 라이브 타이포그래피로 보여준다
   * (Desktop은 01/02/03 라벨만, Mobile은 tagline/description까지).
   */
  status: "final" as const,
};

export const fireBreakAssets = {
  image: "/images/fire-chef.png",
  /**
   * 화담 전용 최종 비주얼 — 셰프가 숯불 위에서 고기를 굽는 장면.
   */
  status: "final" as const,
};

export type SpaceItem = {
  id: string;
  name: string;
  tag: string;
  image: string;
};

/**
 * 3장 모두 같은 화담 매장(메인 다이닝/프라이빗 룸/카운터)의 화담 전용
 * 최종 촬영본. 각 이미지 좌하단에 동일한 火談/HWADAM 워드마크가
 * 새겨져 있어 같은 브랜드 공간이라는 통일감을 준다.
 */
export const spaceItems: SpaceItem[] = [
  {
    id: "01",
    name: "메인 다이닝",
    tag: "MAIN DINING",
    image: "/images/space-main-dining.png",
  },
  {
    id: "02",
    name: "프라이빗 룸",
    tag: "PRIVATE ROOM",
    image: "/images/space-private-room.png",
  },
  {
    id: "03",
    name: "카운터석",
    tag: "COUNTER",
    image: "/images/space-counter.png",
  },
];
