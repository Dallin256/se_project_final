const NewsAPI = require("newsapi");
const Newsapi = new NewsAPI("6e89278e2214454e835b79a1cfc7f134");
Newsapi.v2.sources({ q: "", language: "en", county: "us" }).then((response) => {
  console.log(response);
});
