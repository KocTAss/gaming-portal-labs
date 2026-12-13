import Header from './components/Header.jsx';
import SearchForm from './components/SearchForm.jsx';
import CategoryList from './components/CategoryList.jsx';
import ArticleList from './components/ArticleList.jsx';
import Footer from './components/Footer.jsx';

// Список новых статей передаётся в компонент через свойства (props)
const NEW_ARTICLES = [
  { id: 1, title: 'Джонни Сильверхенд', category: 'персонажи' },
  { id: 2, title: 'Арасака', category: 'фракции' },
  { id: 3, title: 'Догтаун', category: 'локации' }
];

// Главная страница вики-портала.
// Функционал полностью совпадает с ЛР №2: предупреждение о недоступности
// разделов и отмена отправки формы поиска.
function App() {
  return (
    <>
      <Header />

      <main className="main">
        <SearchForm />

        <section className="content">
          <h1>Главная страница</h1>
          <p>
            Неофициальная энциклопедия по игре Cyberpunk 2077 и дополнению
            Phantom Liberty.
          </p>

          <CategoryList />
          <ArticleList articles={NEW_ARTICLES} />
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;
