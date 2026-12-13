/* ============================================================
   ТРВП. Лабораторная работа №4
   Независимые и пользовательские объекты в JavaScript/ECMAScript.
   Страница «Записная книжка — органайзер».
   ============================================================ */

/* ------------------------------------------------------------
   1. Расширение стандартных объектов новыми свойствами и методами.
   ------------------------------------------------------------ */

var MONTH_NAMES = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
                   'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];

// Дата в виде строки ГГГГ-ММ-ДД. Используется как ключ ассоциативного массива.
Date.prototype.toKey = function () {
    var month = String(this.getMonth() + 1).padStart(2, '0');
    var day = String(this.getDate()).padStart(2, '0');
    return this.getFullYear() + '-' + month + '-' + day;
};

// Название месяца в именительном падеже.
Date.prototype.getMonthName = function () {
    return MONTH_NAMES[this.getMonth()];
};

// Строка без лишних пробелов — для текста вводимого дела.
String.prototype.trimSpaces = function () {
    return this.replace(/\s+/g, ' ').trim();
};

/* ------------------------------------------------------------
   2. Собственные типы объектов.
   ------------------------------------------------------------ */

// Дело в записной книжке.
function Task(text, dateKey, created) {
    this.text = text;              // текст дела
    this.dateKey = dateKey;        // дата, к которой относится дело
    this.created = created || new Date();
}

// Время создания дела в формате ЧЧ:ММ.
Task.prototype.getCreatedTime = function () {
    var hours = String(this.created.getHours()).padStart(2, '0');
    var minutes = String(this.created.getMinutes()).padStart(2, '0');
    return hours + ':' + minutes;
};

// Записная книжка. Дела хранятся в ассоциативном массиве Map:
// ключ — дата в формате ГГГГ-ММ-ДД, значение — массив дел этой даты.
function Notebook() {
    this.tasks = new Map();
}

Notebook.prototype.addTask = function (text, date) {
    var key = date.toKey();

    if (!this.tasks.has(key)) {
        this.tasks.set(key, []);
    }

    var task = new Task(text, key);
    this.tasks.get(key).push(task);

    return task;
};

Notebook.prototype.getTasks = function (date) {
    return this.tasks.get(date.toKey()) || [];
};

Notebook.prototype.hasTasks = function (date) {
    var list = this.tasks.get(date.toKey());
    return Boolean(list && list.length > 0);
};

Notebook.prototype.getTotalCount = function () {
    var total = 0;

    this.tasks.forEach(function (list) {
        total += list.length;
    });

    return total;
};

// Статический метод: выходной ли день недели.
Notebook.isWeekend = function (date) {
    var day = date.getDay();
    return day === 0 || day === 6;
};

// Статическое свойство: версия формата записной книжки.
Notebook.VERSION = '1.0';

/* ------------------------------------------------------------
   3. Данные и элементы страницы.
   ------------------------------------------------------------ */

var notebook = new Notebook();
var today = new Date();

var currentYear = today.getFullYear();
var currentMonth = today.getMonth();

var selectedDate = null;        // выбранная дата
var selectedCell = null;        // ячейка выбранной даты
var selectedBackground = '';    // фон ячейки до выделения

var monthTitle = document.getElementById('monthTitle');
var calendarBody = document.getElementById('calendarBody');
var tasksTitle = document.getElementById('tasksTitle');
var tasksEmpty = document.getElementById('tasksEmpty');
var tasksList = document.getElementById('tasksList');
var taskForm = document.getElementById('taskForm');
var taskInput = document.getElementById('taskInput');
var taskHint = document.getElementById('taskHint');
var totalCount = document.getElementById('totalCount');

/* ------------------------------------------------------------
   4. Вспомогательные функции.
   ------------------------------------------------------------ */

// Совпадают ли даты (без учёта времени).
function isSameDay(first, second) {
    return first.getFullYear() === second.getFullYear() &&
           first.getMonth() === second.getMonth() &&
           first.getDate() === second.getDate();
}

// Дата в виде ДД.ММ.ГГГГ.
function formatDate(date) {
    var parts = date.toKey().split('-');
    return parts[2] + '.' + parts[1] + '.' + parts[0];
}

/* ------------------------------------------------------------
   5. Построение календаря месяца.
   ------------------------------------------------------------ */

function renderCalendar() {
    var firstDay = new Date(currentYear, currentMonth, 1);

    monthTitle.textContent = firstDay.getMonthName() + ' ' + currentYear;
    calendarBody.innerHTML = '';

    // Смещение первого дня месяца относительно понедельника.
    var offset = (firstDay.getDay() + 6) % 7;

    // Количество дней в месяце: нулевой день следующего месяца.
    var daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    var cellsCount = Math.ceil((offset + daysInMonth) / 7) * 7;
    var row = null;

    for (var i = 0; i < cellsCount; i++) {
        if (i % 7 === 0) {
            row = document.createElement('tr');
            calendarBody.appendChild(row);
        }

        var cell = document.createElement('td');
        var dayNumber = i - offset + 1;

        if (dayNumber >= 1 && dayNumber <= daysInMonth) {
            var date = new Date(currentYear, currentMonth, dayNumber);

            cell.textContent = dayNumber;
            cell.classList.add('day');
            cell.dataset.key = date.toKey();

            if (isSameDay(date, today)) {
                cell.classList.add('today');
            }

            if (Notebook.isWeekend(date)) {
                cell.classList.add('weekend');
            }

            // Даты, для которых есть дела, обводим синей рамкой.
            if (notebook.hasTasks(date)) {
                cell.classList.add('has-tasks');
            }

            cell.addEventListener('click', onDayClick);
        } else {
            cell.className = 'empty-cell';
        }

        row.appendChild(cell);
    }
}

/* ------------------------------------------------------------
   6. Работа с выбранной датой.
   ------------------------------------------------------------ */

// Выделение выбранной даты. Исходный фон ячейки читается через
// getComputedStyle, чтобы вернуть его при снятии выделения.
function selectDate(cell) {
    if (selectedCell === cell) {
        return;
    }

    if (selectedCell) {
        selectedCell.classList.remove('selected');
        selectedCell.style.backgroundColor = selectedBackground;
    }

    selectedBackground = window.getComputedStyle(cell).backgroundColor;

    cell.style.backgroundColor = '';
    cell.classList.add('selected');
    selectedCell = cell;
}

function onDayClick(event) {
    var cell = event.currentTarget;
    var dayNumber = parseInt(cell.textContent, 10);

    selectedDate = new Date(currentYear, currentMonth, dayNumber);

    selectDate(cell);
    showTasks(selectedDate);
}

// Вывод списка дел на выбранную дату.
function showTasks(date) {
    var list = notebook.getTasks(date);

    tasksTitle.textContent = 'Дела на ' + formatDate(date);
    tasksList.innerHTML = '';

    if (list.length === 0) {
        tasksEmpty.textContent = 'Планов нет';
    } else {
        tasksEmpty.textContent = '';

        list.forEach(function (task) {
            var item = document.createElement('li');
            item.textContent = task.text;

            var time = document.createElement('span');
            time.className = 'task-time';
            time.textContent = 'добавлено в ' + task.getCreatedTime();

            item.appendChild(time);
            tasksList.appendChild(item);
        });
    }

    taskHint.textContent = '';
    taskInput.focus();
}

// Начальное состояние блока дел, когда дата ещё не выбрана.
function resetTasksPanel() {
    tasksTitle.textContent = 'Дела на дату';
    tasksEmpty.textContent = 'Выберите дату в календаре';
    tasksList.innerHTML = '';
    taskHint.textContent = '';
}

function updateTotal() {
    totalCount.textContent = notebook.getTotalCount();
}

/* ------------------------------------------------------------
   7. Переход между месяцами.
   ------------------------------------------------------------ */

function changeMonth(step) {
    currentMonth += step;

    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    } else if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }

    // При смене месяца выбор даты сбрасывается.
    selectedDate = null;
    selectedCell = null;
    selectedBackground = '';

    renderCalendar();
    resetTasksPanel();
}

document.getElementById('prevMonth').addEventListener('click', function () {
    changeMonth(-1);
});

document.getElementById('nextMonth').addEventListener('click', function () {
    changeMonth(1);
});

/* ------------------------------------------------------------
   8. Добавление дела.
   ------------------------------------------------------------ */

taskForm.addEventListener('submit', function (event) {
    // Отправка формы на сервер не выполняется
    event.preventDefault();

    if (!selectedDate) {
        taskHint.textContent = 'Сначала выберите дату в календаре.';
        return;
    }

    var text = taskInput.value.trimSpaces();

    if (text === '') {
        taskHint.textContent = 'Введите текст дела.';
        return;
    }

    notebook.addTask(text, selectedDate);
    taskInput.value = '';

    // У даты появилось дело — обводим её синей рамкой
    if (selectedCell) {
        selectedCell.classList.add('has-tasks');
    }

    showTasks(selectedDate);
    updateTotal();
});

/* ------------------------------------------------------------
   9. Начальная отрисовка страницы.
   ------------------------------------------------------------ */

renderCalendar();
resetTasksPanel();
updateTotal();
