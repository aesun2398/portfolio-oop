// 확인할 때마다 새 목록을 만들어서 테스트끼리 영향을 주지 않게 한다.
function makeCollection() {
  const collection = new ProjectCollection();
  collection.add(new Project({ title: "A", start: "2026-01", end: "2026-02", tags: ["Java"] }));
  collection.add(new Project({ title: "B", start: "2026-03", tags: ["Java", "Web"] }));
  collection.add(new Project({ title: "C", start: "2026-02", tags: ["Web"] }));
  return collection;
}

const titles = (projects) => projects.map((project) => project.title).join(",");

function errorOf(action) {
  try {
    action();
    return "오류 없음";
  } catch (error) {
    return error.message;
  }
}

const tests = [
  ["정상: Java 태그 선택", "B,A", () => {
    const filter = new ProjectFilter();
    filter.setTag("Java");
    return titles(filter.apply(makeCollection().getAll()));
  }],
  ["정상: 오래된순 정렬", "A,C,B", () => {
    const filter = new ProjectFilter();
    filter.setSort("oldest");
    return titles(filter.apply(makeCollection().getAll()));
  }],
  ["경계: 없는 검색어 입력", "0개", () => {
    const filter = new ProjectFilter();
    filter.setKeyword("없는검색어");
    return `${filter.apply(makeCollection().getAll()).length}개`;
  }],
  ["경계: 조건 초기화 후 전체 복원", "B,C,A", () => {
    const filter = new ProjectFilter();
    filter.setKeyword("없는검색어");
    filter.setTag("Java");
    filter.reset();
    return titles(filter.apply(makeCollection().getAll()));
  }],
  ["예외: 빈 제목", "프로젝트 제목은 비어 있을 수 없습니다.", () =>
    errorOf(() => new Project({ title: "  ", start: "2026-01" }))],
  ["예외: 종료월이 시작월보다 빠름", "종료월은 시작월보다 빠를 수 없습니다.", () =>
    errorOf(() => new Project({ title: "X", start: "2026-05", end: "2026-04" }))],
  ["예외: 중복 제목 거부 후 개수 유지", "이미 등록된 프로젝트입니다: A / 3개", () => {
    const collection = makeCollection();
    const message = errorOf(() => collection.add(new Project({ title: "A", start: "2026-01" })));
    return `${message} / ${collection.getAll().length}개`;
  }],
  ["상태 유지: 잘못된 정렬 요청 후 기존 값", "oldest", () => {
    const filter = new ProjectFilter();
    filter.setSort("oldest");
    errorOf(() => filter.setSort("random"));
    return filter.sort;
  }],
  ["상태 유지: 필터·정렬 후 원본 순서", "A,B,C", () => {
    const collection = makeCollection();
    const filter = new ProjectFilter();
    filter.setTag("Web");
    filter.apply(collection.getAll());
    return titles(collection.getAll());
  }],
  ["확장: 새 프로젝트 추가 후 태그 필터", "D,B,C", () => {
    const collection = makeCollection();
    collection.add(new Project({ title: "D", start: "2026-04", tags: ["Web"] }));
    const filter = new ProjectFilter();
    filter.setTag("Web");
    return titles(filter.apply(collection.getAll()));
  }],
];

let passed = 0;
for (const [name, expected, run] of tests) {
  const actual = run();
  const isPass = actual === expected;
  if (isPass) passed += 1;
  const row = document.querySelector("#results").insertRow();
  for (const text of [name, expected, actual, isPass ? "통과" : "실패"]) {
    row.insertCell().textContent = text;
  }
  row.lastChild.className = isPass ? "pass" : "fail";
}
document.querySelector("#summary").textContent = `${tests.length}개 중 ${passed}개 통과`;
