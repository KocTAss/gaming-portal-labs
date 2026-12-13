/* ============================================================
   ТРВП. Лабораторная работа №3
   Динамическая работа с содержимым страницы средствами DOM.
   Страница-основа: ЛР №4 по дисциплине «Языки разметки
   и основы веб-дизайна» (сайт Umbrella Corporation).
   ============================================================ */

/* ------------------------------------------------------------
   1. Подсветка раздела при выборе пункта меню.
   Ссылки верхнего и бокового меню ведут на якоря разделов.
   При выборе пункта фон соответствующего раздела меняется,
   а фон ранее выбранного возвращается в исходное состояние.
   ------------------------------------------------------------ */

// Ссылки меню, ведущие на разделы страницы
var menuLinks = document.querySelectorAll(
    '.navbar-nav .nav-link[href^="#"], .sidebar-menu .sidebar-link[href^="#"]'
);

// Раздел, фон которого изменён в данный момент
var highlightedSection = null;

function clearHighlight() {
    if (highlightedSection !== null) {
        highlightedSection.classList.remove('section-selected');
        highlightedSection = null;
    }
}

for (var i = 0; i < menuLinks.length; i++) {
    menuLinks[i].addEventListener('click', function () {
        // Раздел, на который указывает выбранный пункт меню
        var target = document.querySelector(this.getAttribute('href'));
        if (!target) {
            return;
        }

        clearHighlight();                       // вернуть фон прошлого раздела
        target.classList.add('section-selected'); // выделить новый
        highlightedSection = target;
    });
}

/* ------------------------------------------------------------
   2. Тень на ячейках столбца при нажатии на его заголовок.
   Повторное нажатие на тот же заголовок или нажатие на другой
   заголовок снимает выделение.
   ------------------------------------------------------------ */

var table = document.querySelector('table.data-table');

// Ячейки столбца с включённой тенью и заголовок этого столбца
var shadedCells = [];
var shadedHeader = null;

function clearColumnShadow() {
    for (var k = 0; k < shadedCells.length; k++) {
        shadedCells[k].classList.remove('column-shadow');
    }
    shadedCells = [];
    shadedHeader = null;
}

if (table) {
    var headers = table.querySelectorAll('thead th');

    for (var h = 0; h < headers.length; h++) {
        headers[h].addEventListener('click', function () {
            var column = this.cellIndex;   // индекс столбца

            // Нажатие на уже выделенный столбец — снять выделение
            if (shadedHeader === this) {
                clearColumnShadow();
                return;
            }

            clearColumnShadow();

            // Выделяем ячейки столбца во всех строках тела таблицы
            var rows = table.querySelectorAll('tbody tr');
            for (var r = 0; r < rows.length; r++) {
                var cell = rows[r].cells[column];
                if (cell) {
                    cell.classList.add('column-shadow');
                    shadedCells.push(cell);
                }
            }

            shadedHeader = this;
        });
    }
}

/* ------------------------------------------------------------
   3. Всплывающее окно с содержимым блока <aside>.
   При нажатии на aside его содержимое открывается в отдельном
   окне браузера.
   ------------------------------------------------------------ */

var asides = document.querySelectorAll('aside');

for (var a = 0; a < asides.length; a++) {
    asides[a].addEventListener('click', function () {
        // Содержимое нажатого блока aside
        var content = this.innerHTML;

        var popup = window.open('', '_blank',
            'width=560,height=360,scrollbars=yes,resizable=yes');

        if (!popup) {
            alert('Браузер заблокировал всплывающее окно.');
            return;
        }

        popup.document.write(
            '<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8">' +
            '<title>Umbrella Corporation — дополнительная информация</title>' +
            '<style>body{font-family:Arial,sans-serif;padding:20px;' +
            'background:#f7f7f7;color:#1a1a1a;}' +
            'strong{color:#8b0000;}</style></head><body>' +
            content + '</body></html>'
        );
        popup.document.close();
        popup.focus();
    });
}

/* ------------------------------------------------------------
   4. Обработка кнопок сброса и отправки данных опросной формы.
   ------------------------------------------------------------ */

var form = document.querySelector('form[action="#"]');

if (form) {
    // Кнопки сброса и отправки
    var resetButton = form.querySelector('input[type="reset"]');
    var submitButton = form.querySelector('button[type="submit"], input[type="submit"]');

    // Все поля формы, кроме самих кнопок
    function getFields() {
        var all = form.querySelectorAll('input, textarea, select');
        var fields = [];
        for (var f = 0; f < all.length; f++) {
            var type = all[f].getAttribute('type');
            if (type !== 'reset' && type !== 'submit' && type !== 'button') {
                fields.push(all[f]);
            }
        }
        return fields;
    }

    // Подсветка полей формы заданным цветом на заданное время
    function flashFields(className, duration) {
        var fields = getFields();

        for (var f = 0; f < fields.length; f++) {
            fields[f].classList.add(className);
        }

        setTimeout(function () {
            for (var f = 0; f < fields.length; f++) {
                fields[f].classList.remove(className);
            }
        }, duration);
    }

    // Нажатие кнопки сброса данных
    if (resetButton) {
        resetButton.addEventListener('click', function (event) {
            if (confirm('Очистить все поля анкеты?')) {
                // Пользователь подтвердил: поля сбрасываются и на 1 с становятся красными
                flashFields('field-flash-red', 1000);
            } else {
                // Отказ: сброс отменяется, поля на 1 с становятся зелёными
                event.preventDefault();
                flashFields('field-flash-green', 1000);
            }
        });
    }

    // Нажатие кнопки отправки данных
    if (submitButton) {
        form.addEventListener('submit', function (event) {
            // Реальная отправка данных формы не выполняется
            event.preventDefault();

            // Поля на 1 с становятся синими
            flashFields('field-flash-blue', 1000);

            // Затем выводится сообщение об отправке
            setTimeout(function () {
                alert('Данные анкеты отправлены.');
            }, 1000);
        });
    }
}
