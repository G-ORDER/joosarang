/* ================= 여기만 수정하세요 =================
   날짜 키: 그 주일 날짜 "YYYY-MM-DD"
   links : 파트별 연습 링크 S 소프라노 · A 알토 · T 테너 · B 베이스
           choir 합창 링크 · live 우리 찬양대 실제 찬양 영상
   notes : 찬양대 전체 주의점
   tips  : 파트별 부르는 팁 사진. 사진을 tips 폴더에 넣고
           { part: "S", img: "tips/파일명.jpg", text: "이 부분은 이렇게" }
           part 는 S·A·T·B, 전체면 "all"
   attend: 그 주만 인원이 다르면 적기 (없으면 DEFAULT_ATTEND)
*/
const DEFAULT_ATTEND = { S: 12, A: 10, T: 6, B: 7 };

const SONGS = {
  "2026-12-13": {
    title: "은혜의 강가로",
    composer: "홍지열 편곡 · 3부 SAB",
    links: { S: "https://youtu.be/xp8e83emCiE", A: "", T: "", B: "", choir: "", live: "https://youtu.be/diaKseXyRes" },
    notes: [],
    tips: []
  },
  "2026-12-20": {
    title: "오소서, 임마누엘",
    composer: "크리스마스 칸타타 「크리스마스를 노래하자」 02 · 빛나라",
    links: { S: "", A: "", T: "", B: "", choir: "https://youtu.be/A9u8gDB0Dtc", live: "" },
    notes: [],
    tips: []
  }
};
