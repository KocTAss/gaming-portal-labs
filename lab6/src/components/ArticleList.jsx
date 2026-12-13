// Список новых статей. Данные приходят из компонента App через свойства.
function ArticleList({ articles }) {
  return (
    <>
      <h2>Новые статьи</h2>
      <ul>
        {articles.map((article) => (
          <li key={article.id}>
            {article.title} <span className="muted">— {article.category}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

export default ArticleList;
