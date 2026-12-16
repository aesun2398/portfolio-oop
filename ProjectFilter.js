// 검색어·태그·정렬 조건을 기억하고 적용하는 객체
class ProjectFilter {
  #keyword = "";
  #tag = null; // null이면 "전체"
  #sort = "newest";

  get keyword() { return this.#keyword; }
  get tag() { return this.#tag; }
  get sort() { return this.#sort; }

  setKeyword(keyword) {
    this.#keyword = keyword.trim();
  }

  setTag(tag) {
    this.#tag = tag;
  }

  setSort(sort) {
    // 규칙 5: 잘못된 정렬 요청은 거부하고 기존 값을 유지한다.
    if (sort !== "newest" && sort !== "oldest") {
      throw new Error(`지원하지 않는 정렬 방식입니다: ${sort}`);
    }
    this.#sort = sort;
  }

  reset() {
    this.#keyword = "";
    this.#tag = null;
    this.#sort = "newest";
  }

  // 받은 배열을 바꾸지 않고 새 배열을 만들어 돌려준다.
  apply(projects) {
    return projects
      .filter((project) => this.#tag === null || project.hasTag(this.#tag))
      .filter((project) => project.matchesKeyword(this.#keyword))
      .sort((a, b) =>
        this.#sort === "newest"
          ? b.start.localeCompare(a.start)
          : a.start.localeCompare(b.start)
      );
  }
}
