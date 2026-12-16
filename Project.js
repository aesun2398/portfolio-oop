// 프로젝트 1개의 정보와 규칙을 책임지는 객체
class Project {
  #title;
  #description;
  #start;
  #end;
  #tags;
  #link;

  constructor({ title, description = "", start, end = null, tags = [], link = "" }) {
    // 규칙 1: 제목은 비어 있을 수 없다.
    if (typeof title !== "string" || title.trim() === "") {
      throw new Error("프로젝트 제목은 비어 있을 수 없습니다.");
    }
    // 규칙 2: 날짜는 YYYY-MM 형식이다. end가 null이면 진행 중이라는 뜻이다.
    if (!Project.#isMonth(start) || (end !== null && !Project.#isMonth(end))) {
      throw new Error("날짜는 YYYY-MM 형식이어야 합니다.");
    }
    // 규칙 3: 종료월은 시작월보다 빠를 수 없다.
    if (end !== null && end < start) {
      throw new Error("종료월은 시작월보다 빠를 수 없습니다.");
    }

    this.#title = title.trim();
    this.#description = description;
    this.#start = start;
    this.#end = end;
    this.#tags = [...tags]; // 복사해서 보관: 바깥 배열이 바뀌어도 영향이 없다.
    this.#link = link;
  }

  static #isMonth(value) {
    return typeof value === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(value);
  }

  get title() { return this.#title; }
  get description() { return this.#description; }
  get start() { return this.#start; }
  get tags() { return [...this.#tags]; }
  get link() { return this.#link; }

  get period() {
    return `${this.#start} ~ ${this.#end ?? "진행 중"}`;
  }

  hasTag(tag) {
    return this.#tags.includes(tag);
  }

  matchesKeyword(keyword) {
    const text = `${this.#title} ${this.#description} ${this.#tags.join(" ")}`;
    return text.toLowerCase().includes(keyword.toLowerCase());
  }
}
