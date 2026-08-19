/**
 * V2 전용 에셋/콘텐츠 매핑.
 * public/ 안의 실제 파일(화담 전용 최종 촬영본)은 V1과 공유하지만,
 * 이 파일 자체는 V1의 lib/v1/assets.ts와 완전히 독립적이다 — V2 콘텐츠
 * 구조(설명/부가정보 등)가 V1과 다르기 때문에 별도로 유지한다.
 * 새로운 Pexels/Unsplash 등 외부 스톡 에셋은 추가하지 않는다.
 */

export const heroAssets = {
  /**
   * reference에서 타이포/UI(로고, 메뉴, 헤드라인, 01·06 라인, SCROLL 화살표)를
   * 지우고, 고기를 알파채널로 분리해 낸 두 레이어.
   * - backdrop: 고기 자리가 주변 톤으로 자연스럽게 메워진 배경(숯불+연기+스파크).
   * - meat: 고기만 잘라낸 투명 배경 PNG — 이 레이어만 따로 아주 미세하게 띄운다.
   */
  backdrop: "/images/hero-backdrop.png",
  meat: "/images/hero-meat.png",
};

export const brandStoryAssets = {
  image: "/images/brand-story-fire-clean.png",
};

export type MenuSpec = {
  label: string;
  value: string;
};

export type MenuItem = {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  spec: MenuSpec[];
  image: string;
};

export const menuItems: MenuItem[] = [
  {
    id: "01",
    name: "숙성 한우 등심",
    nameEn: "Aged Hanwoo Sirloin",
    description: "21일간 저온 숙성해 감칠맛을 끌어올린 화담의 시그니처 등심.",
    spec: [
      { label: "AGING", value: "21 DAYS" },
      { label: "GRADE", value: "1++(9)" },
      { label: "FLAVOR", value: "DEEP & NUTTY" },
    ],
    image: "/images/signature-sirloin.png",
  },
  {
    id: "02",
    name: "숯불 눈꽃살",
    nameEn: "Snowflake Beef",
    description: "고운 마블링이 눈꽃처럼 퍼지는 부위를 참숯 향으로 완성합니다.",
    spec: [
      { label: "CUT", value: "CHUCK FLAP TAIL" },
      { label: "GRILL", value: "CHARCOAL" },
      { label: "TEXTURE", value: "TENDER & RICH" },
    ],
    image: "/images/signature-snowflake.png",
  },
  {
    id: "03",
    name: "화담 양념갈비",
    nameEn: "Hwadam Marinated Galbi",
    description: "화담만의 비법 양념으로 72시간 숙성한 갈비살.",
    spec: [
      { label: "MARINADE", value: "72 HOURS" },
      { label: "FLAVOR", value: "DEEP & SAVORY" },
      { label: "PAIRING", value: "CHARCOAL FIRE" },
    ],
    image: "/images/signature-galbi.png",
  },
];

export const craftAssets = {
  image: "/images/craft-philosophy-clean.png",
};

export type CraftPoint = {
  id: string;
  label: string;
  lines: [string, string];
};

export const craftPoints: CraftPoint[] = [
  {
    id: "01",
    label: "ORIGIN",
    lines: ["좋은 고기의 시작은", "원육에서부터."],
  },
  {
    id: "02",
    label: "AGING",
    lines: ["시간으로 깊어진", "고기의 풍미."],
  },
  {
    id: "03",
    label: "CHARCOAL",
    lines: ["숯의 열과 향으로", "완성되는 마지막 맛."],
  },
];

export type SpaceItem = {
  id: string;
  name: string;
  tag: string;
  image: string;
};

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
    id: "02",
    name: "카운터석",
    tag: "COUNTER",
    image: "/images/space-counter.png",
  },
];

/**
 * Reservation 섹션 비주얼 — 새 이미지를 만들지 않고 Space에서 쓴
 * 카운터석 촬영본을 재사용한다(火談/HWADAM 워드마크가 찍혀 있어
 * 클로징 CTA와 어울림).
 */
export const reservationAssets = {
  image: spaceItems[2].image,
};

export type InfoItem = {
  label: string;
  value: string;
  href?: string;
};

/**
 * 실제 영업 정보(주소/전화/인스타그램 핸들 등)는 아직 확정되지 않아
 * 자리表시용 placeholder 값을 사용한다 — 실제 오픈 정보가 확정되면
 * 이 배열만 교체하면 된다.
 */
export const reservationInfo: InfoItem[] = [
  { label: "ADDRESS", value: "서울특별시 강남구 언주로 000, 2F" },
  { label: "HOURS", value: "매일 17:00 – 23:00" },
  { label: "LAST ORDER", value: "21:30" },
  { label: "PARKING", value: "발렛 파킹 가능" },
  { label: "PRIVATE ROOM", value: "사전 예약제 운영" },
  { label: "MAP", value: "네이버 지도에서 보기", href: "#" },
  { label: "INSTAGRAM", value: "@hwadam.official", href: "#" },
  { label: "CONTACT", value: "02-0000-0000", href: "tel:0200000000" },
];
