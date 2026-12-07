import { CVSection, ArtistNoteItem, SiteSettings } from '../types';

// CV and artist statement transcribed from PARK JIN SOO portfolio PDF #4, pp.2–3.
export const DEFAULT_CV_SECTIONS: CVSection[] = [
  {
    "id": "education",
    "category": "education",
    "titleKo": "학력",
    "titleEn": "Education",
    "items": [
      {
        "id": "edu-2024",
        "category": "education",
        "year": "2024",
        "title": "홍익대학교 미술대학원 회화과 석사 졸업 (M.F.A.)",
        "institution": "홍익대학교 미술대학원 회화과",
        "subtitle": "홍익대학교 미술대학원 회화과",
        "location": "서울, 한국",
        "period": "",
        "displayOrder": 1,
        "order": 1,
        "selected": true,
        "includeInPortfolio": true
      }
    ]
  },
  {
    "id": "soloExhibitions",
    "category": "soloExhibitions",
    "titleKo": "개인전",
    "titleEn": "Solo Exhibitions",
    "items": [
      {
        "id": "solo-1",
        "category": "soloExhibitions",
        "year": "2026",
        "title": "To HeteroTopia",
        "institution": "ArtNgallery",
        "subtitle": "ArtNgallery",
        "location": "서울, 한국",
        "period": "",
        "displayOrder": 1,
        "order": 1,
        "selected": true,
        "includeInPortfolio": true
      },
      {
        "id": "solo-2",
        "category": "soloExhibitions",
        "year": "2026",
        "title": "헤테로토피아를 찾아서 : (To HeteroTopia)",
        "institution": "공갤러리",
        "subtitle": "공갤러리",
        "location": "일산, 한국",
        "period": "04.06~05.03",
        "displayOrder": 2,
        "order": 2,
        "selected": true,
        "includeInPortfolio": true
      },
      {
        "id": "solo-3",
        "category": "soloExhibitions",
        "year": "2025",
        "title": "HeteroTopia",
        "institution": "인사아트플라자 부스전 (Insa Art Plaza)",
        "subtitle": "인사아트플라자 부스전 (Insa Art Plaza)",
        "location": "서울, 한국",
        "period": "10.14~10.22",
        "displayOrder": 3,
        "order": 3,
        "selected": true,
        "includeInPortfolio": true
      },
      {
        "id": "solo-4",
        "category": "soloExhibitions",
        "year": "2021",
        "title": "현실의 삶과 꿈의 향연 사이",
        "institution": "아트뮤제",
        "subtitle": "아트뮤제",
        "location": "서울, 한국",
        "period": "10.22~11.14",
        "displayOrder": 4,
        "order": 4,
        "selected": true,
        "includeInPortfolio": true
      },
      {
        "id": "solo-5",
        "category": "soloExhibitions",
        "year": "2021",
        "title": "가상과 현실사이",
        "institution": "갤러리 3S",
        "subtitle": "갤러리 3S",
        "location": "서울, 한국",
        "period": "02.01~02.28",
        "displayOrder": 5,
        "order": 5,
        "selected": true,
        "includeInPortfolio": true
      }
    ]
  },
  {
    "id": "groupExhibitions",
    "category": "groupExhibitions",
    "titleKo": "단체전",
    "titleEn": "Group Exhibitions",
    "items": [
      {
        "id": "group-1",
        "category": "groupExhibitions",
        "year": "2026",
        "title": "제38회 전국 하남 이성산성 미술대전",
        "institution": "하남문화예술회관 전시장",
        "subtitle": "하남문화예술회관 전시장",
        "location": "경기 하남",
        "period": "",
        "displayOrder": 1,
        "order": 1,
        "selected": true,
        "includeInPortfolio": true
      },
      {
        "id": "group-2",
        "category": "groupExhibitions",
        "year": "2026",
        "title": "제19회 서울국제미술대회",
        "institution": "서울미술협회 / 한전아트센터 갤러리",
        "subtitle": "서울미술협회 / 한전아트센터 갤러리",
        "location": "서울, 한국",
        "period": "09.30~10.09",
        "displayOrder": 2,
        "order": 2,
        "selected": true,
        "includeInPortfolio": true
      },
      {
        "id": "group-3",
        "category": "groupExhibitions",
        "year": "2026",
        "title": "AB0아트 부천 \"올해의 작가전\"",
        "institution": "한국예총 부천지회 / 부천아트뱅커 B39",
        "subtitle": "한국예총 부천지회 / 부천아트뱅커 B39",
        "location": "경기, 한국",
        "period": "09.09~09.13",
        "displayOrder": 3,
        "order": 3,
        "selected": true,
        "includeInPortfolio": true
      },
      {
        "id": "group-4",
        "category": "groupExhibitions",
        "year": "2026",
        "title": "제62회 경기 미술 대전",
        "institution": "한국미술협회 경기지회 / 화랑 전시관",
        "subtitle": "한국미술협회 경기지회 / 화랑 전시관",
        "location": "서울, 한국",
        "period": "08.26~08.29",
        "displayOrder": 4,
        "order": 4,
        "selected": true,
        "includeInPortfolio": true
      },
      {
        "id": "group-5",
        "category": "groupExhibitions",
        "year": "2026",
        "title": "현대 미술작가 초대전",
        "institution": "YK갤러리",
        "subtitle": "YK갤러리",
        "location": "경기, 한국",
        "period": "08.13~08.23",
        "displayOrder": 5,
        "order": 5,
        "selected": true,
        "includeInPortfolio": true
      },
      {
        "id": "group-6",
        "category": "groupExhibitions",
        "year": "2026",
        "title": "제95회 삭일회전",
        "institution": "동경도 미술관",
        "subtitle": "동경도 미술관",
        "location": "동경, 일본",
        "period": "",
        "displayOrder": 6,
        "order": 6,
        "selected": true,
        "includeInPortfolio": true
      },
      {
        "id": "group-7",
        "category": "groupExhibitions",
        "year": "2026",
        "title": "제11회 조형아트서울 PLAS",
        "institution": "COEX B Hall",
        "subtitle": "COEX B Hall",
        "location": "서울, 한국",
        "period": "06.04~06.07",
        "displayOrder": 7,
        "order": 7,
        "selected": true,
        "includeInPortfolio": true
      },
      {
        "id": "group-8",
        "category": "groupExhibitions",
        "year": "2026",
        "title": "서울아트쇼",
        "institution": "SETEC",
        "subtitle": "SETEC",
        "location": "서울, 한국",
        "period": "05.13~05.17",
        "displayOrder": 8,
        "order": 8,
        "selected": true,
        "includeInPortfolio": true
      },
      {
        "id": "group-9",
        "category": "groupExhibitions",
        "year": "2025",
        "title": "현대미술 부천 작가회 전시",
        "institution": "부천 전시관",
        "subtitle": "부천 전시관",
        "location": "부천, 한국",
        "period": "03.27~04.10",
        "displayOrder": 9,
        "order": 9,
        "selected": true,
        "includeInPortfolio": true
      },
      {
        "id": "group-10",
        "category": "groupExhibitions",
        "year": "2024",
        "title": "한프 교류전",
        "institution": "한프 교류전",
        "subtitle": "한프 교류전",
        "location": "파리, 프랑스",
        "period": "",
        "displayOrder": 10,
        "order": 10,
        "selected": true,
        "includeInPortfolio": true
      },
      {
        "id": "group-11",
        "category": "groupExhibitions",
        "year": "2022",
        "title": "피클",
        "institution": "ABS갤러리",
        "subtitle": "ABS갤러리",
        "location": "서울, 한국",
        "period": "12.13~12.20",
        "displayOrder": 11,
        "order": 11,
        "selected": true,
        "includeInPortfolio": true
      }
    ]
  },
  {
    "id": "awards",
    "category": "awards",
    "titleKo": "수상 및 선정",
    "titleEn": "Awards",
    "items": [
      {
        "id": "award-1",
        "category": "awards",
        "year": "2026",
        "title": "제38회 전국하남 이성산성 미술대전 특선",
        "institution": "한국미술협회 하남지부",
        "subtitle": "한국미술협회 하남지부",
        "location": "경기 하남",
        "period": "",
        "displayOrder": 1,
        "order": 1,
        "selected": true,
        "includeInPortfolio": true
      },
      {
        "id": "award-2",
        "category": "awards",
        "year": "2026",
        "title": "제19회 서울 국제 미술 대전 장려상",
        "institution": "서울 미술 협회",
        "subtitle": "서울 미술 협회",
        "location": "서울, 한국",
        "period": "",
        "displayOrder": 2,
        "order": 2,
        "selected": true,
        "includeInPortfolio": true
      },
      {
        "id": "award-3",
        "category": "awards",
        "year": "2026",
        "title": "제62회 경기미술대전 입선",
        "institution": "한국미술협회 경기도 지회",
        "subtitle": "한국미술협회 경기도 지회",
        "location": "경기, 한국",
        "period": "",
        "displayOrder": 3,
        "order": 3,
        "selected": true,
        "includeInPortfolio": true
      },
      {
        "id": "award-4",
        "category": "awards",
        "year": "2026",
        "title": "올해 베스트 인물대상(문화 예술분야)",
        "institution": "대한민국인물 선정 위원회",
        "subtitle": "대한민국인물 선정 위원회",
        "location": "서울/대한민국",
        "period": "",
        "displayOrder": 4,
        "order": 4,
        "selected": true,
        "includeInPortfolio": true
      },
      {
        "id": "award-5",
        "category": "awards",
        "year": "2026",
        "title": "일본 95회 삭일회전",
        "institution": "동경도 미술관",
        "subtitle": "동경도 미술관",
        "location": "동경, 일본",
        "period": "",
        "displayOrder": 5,
        "order": 5,
        "selected": true,
        "includeInPortfolio": true
      }
    ]
  },
  {
    "id": "collections",
    "category": "collections",
    "titleKo": "작품 소장",
    "titleEn": "Collections",
    "items": [
      {
        "id": "collection-1",
        "category": "collections",
        "year": "2026",
        "title": "동아일보",
        "institution": "동아일보",
        "subtitle": "동아일보",
        "location": "서울, 한국",
        "period": "",
        "displayOrder": 1,
        "order": 1,
        "selected": true,
        "includeInPortfolio": true
      }
    ]
  },
  {
    "id": "otherActivities",
    "category": "otherActivities",
    "titleKo": "기타 활동 및 레지던시",
    "titleEn": "Other Activities & Residencies",
    "items": [
      {
        "id": "activity-1",
        "category": "otherActivities",
        "year": "2025",
        "title": "KBS 드라마 협찬",
        "institution": "KBS",
        "subtitle": "KBS",
        "location": "",
        "period": "",
        "displayOrder": 1,
        "order": 1,
        "selected": true,
        "includeInPortfolio": true
      }
    ]
  }
];

export const DEFAULT_ARTIST_NOTES: ArtistNoteItem[] = [{
  id: 'note-a', key: 'A', title: '경계에서 바라본 풍경', titleEn: 'A Landscape Viewed from the Boundary', writtenYear: 2026,
  content: "나는 우리가 살아가는 공간을 바라보며 그 안에 담긴 인간의 삶과 감정을 생각한다. 이번 작업에서 반복해서 등장하는 집과 건축물, 선인장, 새, 하늘은 실제 장소를 그대로 재현한 것이 아니라, 내가 바라보고 느낀 세계를 다시 구성한 것이다.\n\n건축물은 인간이 살아가기 위해 만든 공간이다. 나는 집을 단순한 건물이 아니라 삶과 기억이 머무는 장소라고 생각한다. 그래서 화면 속 건축물은 안정된 공간처럼 보이면서도 서로 다른 방향으로 겹쳐지거나 확장되며, 때로는 현실에서는 쉽게 볼 수 없는 구조를 보여준다. 반듯한 선과 기하학적인 형태는 질서를 나타내지만, 그 안에는 긴장과 불안도 함께 존재한다.\n\n나는 이러한 건축을 통해 우리가 살아가는 현실을 바라본다. 우리는 정해진 공간과 규칙 속에서 살아가지만 동시에 그 경계를 넘어 자신만의 삶과 세계를 만들고 싶어 한다. 안정과 변화, 질서와 자유는 서로 반대되는 것처럼 보이지만 실제 삶에서는 늘 함께 존재한다.\n\n선인장은 척박한 환경에서도 살아가는 생명이다. 나는 그것을 인내와 생명력의 모습으로 바라본다. 인간 역시 완벽하지 않은 환경 속에서 자신의 자리를 만들며 살아간다. 건축물이 인간이 만든 질서라면 선인장은 그 질서 안에서 스스로 살아가는 자연의 모습이다.\n\n새는 이러한 공간의 경계를 넘어가는 존재이다. 땅에 머무는 건축물과 달리 새는 하늘을 자유롭게 가로지른다. 나에게 새는 현실 너머의 가능성과 자유를 상징한다. 화면의 하늘 역시 단순한 배경이 아니라 아직 결정되지 않은 새로운 세계를 의미한다.\n\n나는 특별하거나 극적인 장면보다 일상적인 풍경 속에 숨어 있는 긴장과 아름다움을 그리고 싶다. 익숙한 건축물을 조금 낯설게 바라보고 그 안에 인간의 욕망과 불안, 그리고 희망을 담아내고자 한다.\n\n결국 내가 그리고 있는 것은 건축물이 아니라 그 공간을 살아가는 인간의 모습이다. 우리는 자신만의 공간을 만들며 살아가지만 동시에 그 공간을 넘어 새로운 세계를 꿈꾼다. 나의 작업은 바로 그 현실과 꿈 사이의 경계, 그리고 그 경계에서 바라본 우리의 삶에 대한 이야기이다.",
  contentKo: "나는 우리가 살아가는 공간을 바라보며 그 안에 담긴 인간의 삶과 감정을 생각한다. 이번 작업에서 반복해서 등장하는 집과 건축물, 선인장, 새, 하늘은 실제 장소를 그대로 재현한 것이 아니라, 내가 바라보고 느낀 세계를 다시 구성한 것이다.\n\n건축물은 인간이 살아가기 위해 만든 공간이다. 나는 집을 단순한 건물이 아니라 삶과 기억이 머무는 장소라고 생각한다. 그래서 화면 속 건축물은 안정된 공간처럼 보이면서도 서로 다른 방향으로 겹쳐지거나 확장되며, 때로는 현실에서는 쉽게 볼 수 없는 구조를 보여준다. 반듯한 선과 기하학적인 형태는 질서를 나타내지만, 그 안에는 긴장과 불안도 함께 존재한다.\n\n나는 이러한 건축을 통해 우리가 살아가는 현실을 바라본다. 우리는 정해진 공간과 규칙 속에서 살아가지만 동시에 그 경계를 넘어 자신만의 삶과 세계를 만들고 싶어 한다. 안정과 변화, 질서와 자유는 서로 반대되는 것처럼 보이지만 실제 삶에서는 늘 함께 존재한다.\n\n선인장은 척박한 환경에서도 살아가는 생명이다. 나는 그것을 인내와 생명력의 모습으로 바라본다. 인간 역시 완벽하지 않은 환경 속에서 자신의 자리를 만들며 살아간다. 건축물이 인간이 만든 질서라면 선인장은 그 질서 안에서 스스로 살아가는 자연의 모습이다.\n\n새는 이러한 공간의 경계를 넘어가는 존재이다. 땅에 머무는 건축물과 달리 새는 하늘을 자유롭게 가로지른다. 나에게 새는 현실 너머의 가능성과 자유를 상징한다. 화면의 하늘 역시 단순한 배경이 아니라 아직 결정되지 않은 새로운 세계를 의미한다.\n\n나는 특별하거나 극적인 장면보다 일상적인 풍경 속에 숨어 있는 긴장과 아름다움을 그리고 싶다. 익숙한 건축물을 조금 낯설게 바라보고 그 안에 인간의 욕망과 불안, 그리고 희망을 담아내고자 한다.\n\n결국 내가 그리고 있는 것은 건축물이 아니라 그 공간을 살아가는 인간의 모습이다. 우리는 자신만의 공간을 만들며 살아가지만 동시에 그 공간을 넘어 새로운 세계를 꿈꾼다. 나의 작업은 바로 그 현실과 꿈 사이의 경계, 그리고 그 경계에서 바라본 우리의 삶에 대한 이야기이다.",
  contentEn: "I look at the spaces in which we live and reflect on the human lives and emotions they contain. The houses, buildings, cacti, birds, and sky that recur in my work are not literal reproductions of actual places, but reconstructions of the world as I have seen and felt it.\n\nArchitecture is a space created for human life. I see a house not simply as a building, but as a place where life and memories reside. The buildings in my paintings may appear stable, yet overlap or expand in different directions, sometimes forming structures rarely found in reality. Their straight lines and geometric forms suggest order, while also containing tension and anxiety.\n\nThrough architecture, I look at the reality in which we live. We inhabit established spaces and rules, yet at the same time wish to create our own lives and worlds beyond their boundaries. Stability and change, order and freedom may seem opposed, but they coexist in everyday life.\n\nCacti are living things that survive in harsh environments. To me, they embody perseverance and vitality. Human beings, too, make a place for themselves in imperfect conditions. If architecture represents an order created by humans, the cactus represents nature living within that order.\n\nBirds cross the boundaries of space. Unlike buildings rooted to the ground, they move freely across the sky. For me, birds symbolize possibility and freedom beyond reality. The sky is not merely a background, but an image of a new world whose shape has yet to be determined.\n\nRather than extraordinary or dramatic scenes, I want to depict the tension and beauty hidden in everyday landscapes. I look at familiar architecture from a slightly unfamiliar perspective, seeking to express human desire, anxiety, and hope within it.\n\nUltimately, what I paint is not architecture itself, but the human beings who inhabit those spaces. We create places of our own, while also dreaming of worlds beyond them. My work tells a story about the boundary between reality and dreams, and about our lives as seen from that boundary.",
  isCustomEnglish: false
}];

// B is intentionally blank: the supplied portfolio contains one verified artist statement only.
DEFAULT_ARTIST_NOTES.push({ id: 'note-b', key: 'B', title: '작가노트 (추가 예정)', titleEn: '', writtenYear: 2026, content: '', contentKo: '', contentEn: '', isCustomEnglish: false });

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  id: 'general', artistKoreanName: '박진수', artistHanjaName: '朴鎭洙', artistEnglishName: 'PARK JIN SOO',
  contactEmail: 'jinsoop10@gmail.com', inquiryRecipientEmail: 'jinsoop10@gmail.com',
  websiteUrl: 'https://parkjinsoo.art', instagramUrl: 'https://www.instagram.com/sanggodae',
  selectedArtistNoteKey: 'A', portfolioStatement: '경계에서 바라본 풍경 — 건축물과 선인장, 새와 하늘을 통해 현실과 꿈 사이의 경계에서 인간의 삶과 감정을 바라본다.'
};
