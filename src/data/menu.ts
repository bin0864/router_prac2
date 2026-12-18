import type { Menu, Tab } from '../type'

export const categories: Tab[] = [
    "전체", "토마토", "크림", "오일", "사이드", "음료"
];

export const menus: Menu[] = [
    { id: 1, name: "포모도로", category: "토마토", price: 12000, emoji: "🍅", color: "#F3EEEB", desc: "신선한 토마토와 바질의 풍미를 담은 클래식 파스타입니다." },
    { id: 2, name: "아라비아타", category: "토마토", price: 13000, emoji: "🌶️", color: "#F3EEEB", desc: "토마토와 마늘, 페페론치노를 더한 매콤한 파스타입니다." },
    { id: 3, name: "볼로네제", category: "토마토", price: 15000, emoji: "🍝", color: "#F3EEEB", desc: "소고기와 토마토를 오랜 시간 끓여 깊은 풍미를 담았습니다." },
    { id: 4, name: "해산물 토마토", category: "토마토", price: 16000, emoji: "🦐", color: "#F3EEEB", desc: "풍성한 해산물과 진한 토마토 소스가 어우러진 파스타입니다." },

    { id: 5, name: "까르보나라", category: "크림", price: 14000, emoji: "🥓", color: "#F3F0E8", desc: "고소한 베이컨과 치즈에 부드러운 크림을 더했습니다." },
    { id: 6, name: "트러플 크림", category: "크림", price: 17000, emoji: "🍄", color: "#F3F0E8", desc: "은은한 트러플 향과 진한 크림의 조화를 느낄 수 있습니다." },
    { id: 7, name: "새우 크림", category: "크림", price: 15500, emoji: "🍤", color: "#F3F0E8", desc: "탱글탱글한 새우와 부드러운 크림 소스를 곁들였습니다." },
    { id: 8, name: "머쉬룸 크림", category: "크림", price: 14500, emoji: "🍄‍🟫", color: "#F3F0E8", desc: "향긋한 버섯과 크림으로 깊고 고소한 풍미를 완성했습니다." },

    { id: 9, name: "알리오 올리오", category: "오일", price: 12000, emoji: "🧄", color: "#EEF0E9", desc: "올리브 오일과 마늘의 담백한 풍미를 살린 파스타입니다." },
    { id: 10, name: "봉골레", category: "오일", price: 14500, emoji: "🐚", color: "#EEF0E9", desc: "신선한 조개와 올리브 오일로 감칠맛을 더했습니다." },
    { id: 11, name: "감바스 오일", category: "오일", price: 16000, emoji: "🦐", color: "#EEF0E9", desc: "마늘 향이 가득한 오일에 통새우를 곁들인 파스타입니다." },
    { id: 12, name: "바질 페스토", category: "오일", price: 15000, emoji: "🌿", color: "#EEF0E9", desc: "향긋한 바질과 올리브 오일로 만든 페스토를 사용했습니다." },

    { id: 13, name: "마늘빵", category: "사이드", price: 4000, emoji: "🥖", color: "#F2EFEA", desc: "마늘 버터를 발라 바삭하고 노릇하게 구운 바게트입니다." },
    { id: 14, name: "부라타 샐러드", category: "사이드", price: 9500, emoji: "🥗", color: "#F2EFEA", desc: "신선한 채소와 토마토에 부라타 치즈를 곁들였습니다." },
    { id: 15, name: "감자튀김", category: "사이드", price: 5500, emoji: "🍟", color: "#F2EFEA", desc: "겉은 바삭하고 속은 부드럽게 튀겨낸 감자입니다." },
    { id: 16, name: "브루스케타", category: "사이드", price: 6500, emoji: "🍞", color: "#F2EFEA", desc: "구운 바게트에 토마토와 바질을 올린 이탈리아식 전채 요리입니다." },

    { id: 17, name: "레몬 에이드", category: "음료", price: 4500, emoji: "🍋", color: "#EDF0F0", desc: "상큼한 레몬과 탄산수가 어우러진 청량한 음료입니다." },
    { id: 18, name: "자몽 에이드", category: "음료", price: 4500, emoji: "🍊", color: "#EDF0F0", desc: "자몽의 쌉싸름함과 달콤함을 함께 즐길 수 있습니다." },
    { id: 19, name: "콜라", category: "음료", price: 3000, emoji: "🥤", color: "#EDF0F0", desc: "파스타와 가볍게 곁들이기 좋은 탄산음료입니다." },
    { id: 20, name: "탄산수", category: "음료", price: 3500, emoji: "🫧", color: "#EDF0F0", desc: "깔끔하고 청량한 맛으로 입안을 산뜻하게 정리해 줍니다." }
];