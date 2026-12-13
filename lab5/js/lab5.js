/* ============================================================
   ТРВП. Лабораторная работа №5.
   Использование jQuery и его расширений.
   Страница-основа: результат ЛР №3 (сайт Umbrella Corporation).
   ============================================================ */

// Код выполняется после полной загрузки страницы
$(function () {

    /* ------------------------------------------------------------
       1. Анимированное меню.
       Первый уровень — разделы <article>, второй уровень — разделы
       <section>. Список подразделов раскрывается анимацией.
       ------------------------------------------------------------ */

    $('.portal-menu .menu-link').on('click', function (event) {
        event.preventDefault();

        var $link = $(this);

        // Анимированное раскрытие/скрытие списка подразделов
        $link.next('.menu-sublist').stop(true, true).slideToggle(300);

        highlightSection($link.attr('href'));
    });

    $('.portal-menu .menu-sublist a').on('click', function (event) {
        event.preventDefault();
        highlightSection($(this).attr('href'));
    });

    // Первый раздел меню раскрыт по умолчанию
    $('.portal-menu .menu-sublist').first().show();

    // Пункты меню в шапке выделяют те же разделы
    $('.navbar-nav .nav-link').on('click', function (event) {
        event.preventDefault();
        highlightSection($(this).attr('href'));
    });

    /* ------------------------------------------------------------
       2. Подсветка выбранного раздела изменением фона.
       Фон ранее выделенного раздела возвращается в исходное
       состояние.
       ------------------------------------------------------------ */

    var $highlighted = null;

    function highlightSection(href) {
        var $target = $(href);

        if (!$target.length) {
            return;
        }

        // Возвращаем фон прошлого раздела
        if ($highlighted) {
            $highlighted.removeClass('section-selected');
        }

        $target.addClass('section-selected');
        $highlighted = $target;

        // Плавная прокрутка к разделу (шапка страницы зафиксирована)
        $('html, body').stop(true).animate({
            scrollTop: $target.offset().top - 80
        }, 400);
    }

    /* ------------------------------------------------------------
       3. Тень на ячейках столбца таблицы.
       Повторное нажатие на заголовок или нажатие на другой заголовок
       снимает выделение.
       ------------------------------------------------------------ */

    var $shadedHeader = null;

    function clearColumnShadow() {
        $('table.data-table .column-shadow').removeClass('column-shadow');
        $shadedHeader = null;
    }

    $('table.data-table thead th').on('click', function () {
        // Нажатие на уже выделенный столбец — снять выделение
        if ($shadedHeader && $shadedHeader[0] === this) {
            clearColumnShadow();
            return;
        }

        clearColumnShadow();

        var column = this.cellIndex;

        // Выделяем все ячейки столбца в теле таблицы
        $('table.data-table tbody tr').each(function () {
            $(this).children().eq(column).addClass('column-shadow');
        });

        $shadedHeader = $(this);
    });

    /* ------------------------------------------------------------
       4. Мигающий логотип.
       При наведении указателя прозрачность меняется от 0% до 50%,
       при отведении возвращается исходное значение.
       ------------------------------------------------------------ */

    var blinkTimer = null;

    $('.header-logo').on('mouseenter', function () {
        var $logo = $(this);

        blinkTimer = setInterval(function () {
            var current = parseFloat($logo.css('opacity'));
            var target = current < 0.25 ? 0.5 : 0;

            $logo.fadeTo(400, target);
        }, 400);
    }).on('mouseleave', function () {
        clearInterval(blinkTimer);
        blinkTimer = null;

        // Возврат исходной прозрачности
        $(this).fadeTo(200, 1);
    });

    /* ------------------------------------------------------------
       5. Всплывающие блоки <aside>.
       Используется собственный плагин jQuery centerAside
       (файл js/jquery.center-aside.js).
       ------------------------------------------------------------ */

    $('aside').centerAside({
        duration: 600,
        fontSize: 22
    });
});
