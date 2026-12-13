// Простейшая функция со сценарием из ЛР №2:
// выводит предупреждение о том, что раздел сайта недоступен.
// Вместо многоточия подставляется значение параметра функции.
function showUnavailable(sectionName) {
  alert('Раздел "' + sectionName + '" недоступен!');
}

// Пункты навигации в шапке
const NAV_ITEMS = ['Категории', 'Регистрация', 'Вход'];

// Обработчик выбора пункта навигации.
// Отменяет переход по ссылке и показывает предупреждение.
function handleNavClick(event, sectionName) {
  event.preventDefault();
  showUnavailable(sectionName);
}

// Шапка страницы: логотип, название и навигация
function Header() {
  return (
    <header className="header">
      <div className="logo">CW</div>
      <div className="site-name">Cyberpunk Wiki</div>

      <nav className="nav">
        <a href="#" className="nav-link"
           onClick={(event) => handleNavClick(event, NAV_ITEMS[0])}>
          {NAV_ITEMS[0]}
        </a>

        <span className="spacer"></span>

        <a href="#" className="nav-link"
           onClick={(event) => handleNavClick(event, NAV_ITEMS[1])}>
          {NAV_ITEMS[1]}
        </a>

        <a href="#" className="nav-link"
           onClick={(event) => handleNavClick(event, NAV_ITEMS[2])}>
          {NAV_ITEMS[2]}
        </a>
      </nav>
    </header>
  );
}

export default Header;
