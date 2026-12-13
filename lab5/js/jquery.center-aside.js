/* ============================================================
   ТРВП. Лабораторная работа №5.
   Собственный плагин jQuery: centerAside.
   Перемещает блок <aside> в центр экрана с анимированным
   увеличением размера шрифта. Повторное нажатие возвращает
   блок на прежнее место.
   ============================================================ */

(function ($) {
    'use strict';

    $.fn.centerAside = function (options) {

        // Настройки по умолчанию
        var settings = $.extend({
            duration: 600,      // длительность анимации, мс
            fontSize: 22,       // размер шрифта в центре экрана, px
            zIndex: 1050        // блок отображается поверх шапки страницы
        }, options);

        return this.each(function () {

            var $aside = $(this);

            // Заглушка занимает место блока в разметке, пока он показан по центру
            var $placeholder = $('<div class="aside-placeholder"></div>')
                .css({
                    height: $aside.outerHeight(),
                    marginTop: $aside.css('margin-top')
                })
                .insertBefore($aside)
                .hide();

            // Исходные стили блока
            var originalStyles = null;

            $aside.on('click', function () {
                if ($aside.data('centered') === true) {
                    returnToPlace();
                } else {
                    moveToCenter();
                }
            });

            // Перемещение блока в центр экрана
            function moveToCenter() {
                var rect = $aside[0].getBoundingClientRect();

                originalStyles = {
                    position: $aside.css('position'),
                    left: $aside.css('left'),
                    top: $aside.css('top'),
                    width: $aside.css('width'),
                    margin: $aside.css('margin'),
                    fontSize: $aside.css('font-size'),
                    zIndex: $aside.css('z-index')
                };

                $placeholder.show();

                // Класс оформления всплывающего блока
                $aside.addClass('aside-centered');

                // Блок переносится в body: внутри карточки с CSS-анимацией
                // фиксированное позиционирование отсчитывается не от окна
                $('body').append($aside);

                // Блок остаётся на прежнем месте, чтобы движение началось от него
                $aside.css({
                    position: 'fixed',
                    left: rect.left,
                    top: rect.top,
                    width: rect.width,
                    margin: 0,
                    zIndex: settings.zIndex
                });

                var targetWidth = Math.min(520, $(window).width() - 40);
                var targetLeft = ($(window).width() - targetWidth) / 2;
                var targetTop = Math.max(20,
                    ($(window).height() - $aside.outerHeight()) / 2);

                // Анимация перемещения и увеличения шрифта
                $aside.animate({
                    left: targetLeft,
                    top: targetTop,
                    width: targetWidth,
                    fontSize: settings.fontSize
                }, settings.duration);

                $aside.data('centered', true);
            }

            // Возврат блока на прежнее место
            function returnToPlace() {
                var place = $placeholder[0].getBoundingClientRect();

                $aside.animate({
                    left: place.left,
                    top: place.top,
                    width: place.width,
                    fontSize: originalStyles
                        ? originalStyles.fontSize
                        : $aside.css('font-size')
                }, settings.duration, function () {
                    // Блок возвращается в разметку, стили восстанавливаются
                    $aside.insertBefore($placeholder);
                    $aside.css(originalStyles);
                    $aside.removeClass('aside-centered');
                    $placeholder.hide();
                    $aside.data('centered', false);
                });
            }
        });
    };

})(jQuery);
