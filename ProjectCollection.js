// 프로젝트 원본 목록을 책임지는 객체
class ProjectCollection {
  #projects = [];

  add(project) {
    if (!(project instanceof Project)) {
      throw new Error("Project 객체만 추가할 수 있습니다.");
    }
    // 규칙 4: 같은 제목의 프로젝트는 두 번 등록할 수 없다.
    if (this.#projects.some((item) => item.title === project.title)) {
      throw new Error(`이미 등록된 프로젝트입니다: ${project.title}`);
    }
    this.#projects.push(project);
  }

  // 원본 대신 복사본을 준다. 밖에서 정렬하거나 지워도 원본은 그대로다.
  getAll() {
    return [...this.#projects];
  }

  getTags() {
    const allTags = this.#projects.flatMap((project) => project.tags);
    return [...new Set(allTags)].sort();
  }
}
