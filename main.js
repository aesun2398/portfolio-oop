// 객체를 만들고 서로 연결해서 실행하는 시작점
const app = new PortfolioApp(
  new ProjectCollection(),
  new ProjectFilter(),
  new ProjectView(document.querySelector("#pf-projects"))
);
app.load(projectData);
app.start();
