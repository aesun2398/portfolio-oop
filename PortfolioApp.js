// 사용자 요청을 받아 다른 객체들에게 일을 나눠 주는 객체
class PortfolioApp {
  #collection;
  #filter;
  #view;

  constructor(collection, filter, view) {
    this.#collection = collection;
    this.#filter = filter;
    this.#view = view;
  }

  // 잘못된 항목은 등록하지 않고, 나머지 정상 항목은 계속 등록한다.
  load(dataList) {
    for (const data of dataList) {
      try {
        this.#collection.add(new Project(data));
      } catch (error) {
        console.warn(`[등록 거부] ${error.message}`, data);
      }
    }
  }

  start() {
    this.#view.bindEvents({
      onSearch: (keyword) => this.#change(() => this.#filter.setKeyword(keyword)),
      onSort: (sort) => this.#change(() => this.#filter.setSort(sort)),
      onTag: (tag) => this.#change(() => this.#filter.setTag(tag)),
      onReset: () => this.#change(() => this.#filter.reset()),
    });
    this.#render();
  }

  #change(action) {
    action();
    this.#render();
  }

  #render() {
    const all = this.#collection.getAll();
    this.#view.render({
      projects: this.#filter.apply(all),
      total: all.length,
      tags: this.#collection.getTags(),
      selectedTag: this.#filter.tag,
      sort: this.#filter.sort,
    });
  }
}
