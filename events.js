// ─────────────────────────────────────────────
// 행사 정보와 사진 목록입니다. 사진을 추가하려면 images 목록에
// { src: "img/events/폴더/파일명.jpg", alt: "사진 설명", caption: "캡션" } 을 한 줄 더하면 됩니다.
// ─────────────────────────────────────────────
window.EVENTS = {
  talk: {
    date: "", tag: "강연",
    title: "토크 콘서트 ‘지금 이 순간: 내 인생 플레이리스트’",
    desc: "명사를 초청해 음악과 삶의 이야기를 나누는 토크 강연을 열었습니다. 객석을 가득 채운 주민들과 함께하며, 함께:온이 지역의 배움과 소통의 장으로 자리 잡고 있음을 보여준 행사였습니다.",
    hash: "#명사특강 #평생학습 #주민소통",
    images: [
      { src: "img/events/talk/1.webp?v=4", alt: "무대에서 대화를 나누는 토크 콘서트 진행자", caption: "토크 콘서트 무대" },
      { src: "img/events/talk/2.webp?v=4", alt: "박수를 치는 관객들", caption: "박수 치는 관객들" },
      { src: "img/events/talk/3.webp?v=4", alt: "휴대폰 불빛을 켠 객석과 공연 무대", caption: "휴대폰 불빛으로 함께한 공연" },
      { src: "img/events/talk/4.webp?v=4", alt: "로비에서 입장을 기다리는 참석자들", caption: "입장 안내 현장" },
      { src: "img/events/talk/5.webp?v=4", alt: "참여 카드를 들고 있는 모습", caption: "감정 기록 참여 카드" }
    ]
  },
  music: {
    date: "", tag: "공연",
    title: "소외 이웃을 위한 문화나눔 음악공연",
    desc: "공연을 접할 기회가 적은 이웃들을 초대한 음악공연은 여러 차례 이어지고 있습니다. 클래식 콘서트와 국악 기악 연주, 보컬 앙상블 무대를 선보였습니다. 공연과 함께 함께:온의 지역 소모임을 소개하고 체험 신청을 받아, 문화를 누리는 경험이 동네 모임 참여로 이어지도록 했습니다.",
    hash: "#문화나눔 #문화소외해소 #지역소모임",
    images: [
      { src: "img/events/music/1.webp", alt: "무대 위 보컬 공연과 객석", caption: "무대와 객석" },
      { src: "img/events/music/2.webp", alt: "국악 기악 연주 무대", caption: "국악 기악 연주" },
      { src: "img/events/music/3.webp", alt: "보컬 앙상블 무대", caption: "보컬 앙상블" },
      { src: "img/events/music/4.webp", alt: "출연진 전체 무대 인사", caption: "출연진 인사" },
      { src: "img/events/music/5.webp", alt: "프로그램을 소개하는 진행자", caption: "프로그램 소개" }
    ]
  },
  musical: {
    date: "", tag: "강연",
    title: "재능기부 강연",
    desc: "재능기부로 강의해 주시는 분들과 함께 강연을 열어, 지역 주민에게 배움과 소통의 기회를 드립니다.",
    hash: "#재능기부 #지역주민 #배움과소통",
    images: [
      { src: "img/events/lecture/1.webp", alt: "강의실에서 강연을 듣는 주민들", caption: "강연 현장" },
      { src: "img/events/lecture/2.webp", alt: "강연에 박수를 보내는 주민들", caption: "강연에 박수를 보내는 주민들" },
      { src: "img/events/lecture/3.webp", alt: "1:1 상담 부스에서 이야기를 나누는 모습", caption: "1:1 상담 부스" },
      { src: "img/events/lecture/4.webp", alt: "마이크를 들고 강연하는 강사님", caption: "강연하는 강사님" },
      { src: "img/events/lecture/5.webp", alt: "테이블에 둘러앉아 상담하는 모습", caption: "상담 체험 현장" },
      { src: "img/events/lecture/6.webp", alt: "함께 웃으며 기념 촬영을 하는 참여자들", caption: "함께 웃는 참여자들" }
    ]
  },
  booth: {
    date: "", tag: "나눔",
    title: "동아리 재능기부 행사",
    desc: "강동구 동아리들이 퍼스널컬러 진단, 핸드메이드 공예 등 저마다의 재능으로 체험 부스를 열고 이웃과 온기를 나눴습니다. 첫 행사는 함께:온이 처음 연 연합 행사이자 지금까지 함께하는 동아리 네트워크가 시작된 자리였고, 동아리 재능기부 행사는 이후에도 여러 차례 이어지고 있습니다.",
    hash: "#재능기부 #동아리연합 #나눔",
    images: [
      { src: "img/events/club/1.webp", alt: "크리스마스 장식을 한 수공예 소품 부스", caption: "수공예 소품 부스" },
      { src: "img/events/club/2.webp", alt: "반려견 의류와 소품 부스", caption: "반려견 의류·소품 부스" },
      { src: "img/events/club/3.webp", alt: "파우치와 가방 수공예 소품", caption: "파우치·가방 소품" },
      { src: "img/events/club/4.webp", alt: "뜨개 가방과 아크릴 수세미 소품", caption: "뜨개 가방·수세미 소품" },
      { src: "img/events/club/5.webp", alt: "크리스마스 트리에 걸린 매듭 키링", caption: "매듭 키링" },
      { src: "img/events/club/6.webp", alt: "비누 만들기 체험 부스", caption: "체험 부스 현장" },
      { src: "img/events/club/7.webp", alt: "소품 만들기 체험 부스", caption: "소품 만들기 체험" },
      { src: "img/events/club/8.webp", alt: "퍼스널컬러 진단 체험", caption: "퍼스널컬러 진단 체험" },
      { src: "img/events/club/9.webp", alt: "나무 조각에 글씨를 쓰는 캘리그라피 체험", caption: "캘리그라피 체험" },
      { src: "img/events/booth/1.webp", alt: "자개공예 체험 재능기부 부스", caption: "자개공예 체험 부스" },
      { src: "img/events/booth/2.webp", alt: "기초소묘 소모임 체험 부스", caption: "기초소묘 체험 부스" },
      { src: "img/events/booth/3.webp", alt: "체험 부스에서 참여자가 신청서를 쓰는 모습", caption: "체험 부스 현장" },
      { src: "img/events/booth/4.webp", alt: "무대 공연을 즐기는 관객들", caption: "무대 공연과 관객" },
      { src: "img/events/booth/5.webp", alt: "광장에 설치된 행사 부스 천막", caption: "행사장 전경" },
      { src: "img/events/booth/6.webp", alt: "부스 안내 리플렛", caption: "부스 안내 리플렛" }
    ]
  }
};
