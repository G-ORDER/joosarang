/* ================= 여기만 수정하세요 =================
   날짜 키: 그 주일 날짜 "YYYY-MM-DD"
   links : 파트별 연습 링크 S 소프라노 · A 알토 · T 테너 · B 베이스
           choir 합창 링크 · live 우리 찬양대 실제 찬양 영상
   notes : 공지사항 (Notice)
   prayers: 기도제목 ["기도제목1", "기도제목2"]
   attend: 그 주 예상 참석 인원 { S: 5, A: 4, T: 1, B: 2 } (없으면 전원 참석)
   주일이 아닌 날(성탄절 등)도 날짜만 적으면 목록에 들어갑니다.
   한 날짜에 여러 곡이면 [ {곡1}, {곡2} ] 처럼 대괄호로 묶기
*/
const NOTICE = ["연습은 듣는 것이 아닌 부르기"]; // 매주 고정 공지 (모든 주에 자동으로 나옴)
const MEMBERS = { S: 7, A: 6, T: 1, B: 3 }; // 파트별 전체 인원 (17명)

const SONGS = {
  "2026-12-13": {
    title: "은혜의 강가로",
    composer: "홍지열 편곡 · 3부 SAB",
    links: { S: "https://youtu.be/xp8e83emCiE", A: "", T: "", B: "", choir: "", live: "https://youtu.be/diaKseXyRes" },
    notes: [],
    prayers: []
  },
  "2026-12-20": {
    title: "오소서, 임마누엘",
    composer: "크리스마스 칸타타 「크리스마스를 노래하자」 02 · 빛나라",
    links: { S: "", A: "", T: "", B: "", choir: "https://youtu.be/A9u8gDB0Dtc", live: "https://youtu.be/PbCgQJOaEBY" },
    notes: ["성탄조끼 꼭 가져오기", "27일 성가대 회식"],
    prayers: [],
    attend: { S: 2, A: 2, T: 1, B: 1 }
  },
  "2026-12-25": [
    {
      title: "베들레헴",
      composer: "크리스마스 칸타타 「크리스마스를 노래하자」 07 · 빛나라",
      links: { S: "", A: "", T: "", B: "", choir: "https://youtu.be/QTcNUQdjaII", live: "https://youtu.be/9Fbo9jH2BOU" },
      notes: ["9:40까지 오기 (9:30에 와서 간식 먹기)", "성탄조끼 꼭 가져오기", "27일 성가대 회식", "27일 회식 메뉴 선택하기 (카톡 투표)"],
      prayers: [],
      attend: { S: 3, A: 3, T: 1, B: 2 }
    },
    {
      title: "큰 기쁨의 소식",
      composer: "중앙성가 22집",
      links: { S: "", A: "", T: "", B: "", choir: "https://youtu.be/KhTp-RFiyrU", live: "https://youtu.be/9Fbo9jH2BOU" },
      notes: [],
      prayers: []
    }
  ],
  "2026-12-27": {
    title: "위대하신 주를 찬양",
    links: { S: "https://youtu.be/K2hIDHpAP1Y", A: "https://youtu.be/9IwxusRiLLY", T: "https://youtu.be/E_V1xIVv_EE", B: "https://youtu.be/nbW3wJQPvPc", choir: "https://youtu.be/GuZ61UFm5JI", live: "" },
    notes: ["성가대 회식 (장소: 탕미옥)", "김동혁, 김다희 웰컴", "여경환 성가대 참석 어려움 (진우 둥이아이), 커피 가능"],
    prayers: []
  },
  "2027-01-03": {
    title: "묘한 세상주시고",
    composer: "arr. M. Hayes",
    links: { S: "", A: "", T: "", B: "", choir: "https://youtu.be/PWU0ZG20xNg", live: "" },
    notes: [],
    prayers: []
  },
  "2027-01-10": {
    title: "새 노래로 주님을 찬양하라",
    composer: "이기경",
    links: { S: "", A: "", T: "", B: "", choir: "https://youtu.be/eYx5HRw7NI4", live: "" },
    notes: [],
    prayers: []
  }
};
