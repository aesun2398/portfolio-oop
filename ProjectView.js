// 화면(HTML) 표시와 사용자 입력 감지를 책임지는 객체
class ProjectView {
  #search;
  #sort;
  #reset;
  #tags;
  #count;
  #list;

  constructor(root) {
    this.#search = root.querySelector(".pf-search");
    this.#sort = root.querySelector(".pf-sort");
    this.#reset = root.querySelector(".pf-reset");
    this.#tags = root.querySelector(".pf-tags");
    this.#count = root.querySelector(".pf-count");
    this.#list = root.querySelector(".pf-list");
  }

  // 사용자가 조작하면 무엇을 할지는 PortfolioApp이 정해서 넘겨준다.
  bindEvents({ onSearch, onSort, onReset, onTag }) {
    this.#search.addEventListener("input", () => onSearch(this.#search.value));
    this.#sort.addEventListener("change", () => onSort(this.#sort.value));
    this.#reset.addEventListener("click", () => {
      this.#search.value = "";
      onReset();
    });
    this.#tags.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (button) onTag(button.dataset.tag || null);
    });
  }

  render({ projects, total, tags, selectedTag, sort }) {
    this.#sort.value = sort;
    this.#count.textContent = `전체 ${total}개 중 ${projects.length}개 표시`;
    this.#renderTags(tags, selectedTag);

    if (projects.length === 0) {
      this.#list.replaceChildren(
        this.#element("p", "pf-empty", "조건에 맞는 프로젝트가 없습니다.")
      );
      return;
    }
    this.#list.replaceChildren(...projects.map((project) => this.#createCard(project)));
  }

  #renderTags(tags, selectedTag) {
    // 버튼은 처음 한 번만 만들고, 이후에는 선택 표시만 바꾼다.
    if (this.#tags.children.length === 0) {
      for (const tag of [null, ...tags]) {
        const button = this.#element("button", "pf-tag", tag ?? "전체");
        button.type = "button";
        button.dataset.tag = tag ?? "";
        this.#tags.append(button);
      }
    }
    for (const button of this.#tags.children) {
      const isSelected = button.dataset.tag === (selectedTag ?? "");
      button.setAttribute("aria-pressed", String(isSelected));
    }
  }

  #createCard(project) {
    const card = this.#element("article", "pf-card");
    card.append(
      this.#element("h3", "pf-title", project.title),
      this.#element("p", "pf-period", project.period),
      this.#element("p", "pf-description", project.description),
      this.#element("p", "pf-card-tags", project.tags.map((tag) => `#${tag}`).join(" "))
    );
    if (project.link) {
      const link = this.#element("a", "pf-link", "자세히 보기");
      link.href = project.link;
      card.append(link);
    }
    return card;
  }

  #element(tagName, className, text = "") {
    const element = document.createElement(tagName);
    element.className = className;
    element.textContent = text;
    return element;
  }
}
