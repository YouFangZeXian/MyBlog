$(document).ready(function () {
    const menu_button = $('#menu-button');
    if (menu_button.length !== 0) {
    }

    $.fn.menumaker = function (options) {
        const cssmenu = $(this), settings = $.extend({
            title: "Menu",
            format: "dropdown",
            sticky: false
        }, options);
        return this.each(function () {
            cssmenu.prepend('<div id="menu-button"><span></span><span></span><span></span>' + settings.title + '</div>');
            $(this).find("#menu-button").on('click', function () {
                $(this).toggleClass('menu-opened');
                const mainmenu = $(this).next('ul');
                if (mainmenu.hasClass('open')) {
                    mainmenu.slideUp().removeClass('open');
                }
                else {
                    mainmenu.slideDown().addClass('open');
                    if (settings.format === "dropdown") {
                        mainmenu.find('ul').slideDown();
                    }
                }
            });
            cssmenu.find('li ul').parent().addClass('has-sub');
            multiTg = function () {
                cssmenu.find(".has-sub").prepend('<span class="submenu-button"></span>');
                cssmenu.find('.submenu-button').on('click', function () {
                    $(this).toggleClass('submenu-opened');
                    if ($(this).siblings('ul').hasClass('open')) {
                        $(this).siblings('ul').removeClass('open').slideUp();
                    }
                    else {
                        $(this).siblings('ul').addClass('open').slideDown();
                    }
                });
            };
            if (settings.format === 'multitoggle') multiTg();
            else cssmenu.addClass('dropdown');
        });
    };

    $(".navy").menumaker({
        title: "Navigation",
        format: "multitoggle"
    });

    menu_button.click(function () {
        $(this).toggleClass('open');
    });

    function isTouchDevice() {
        return ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    }

    function updatePageStyles(doc) {
        var newStyles = doc.querySelectorAll('style');
        if (newStyles.length > 0) {
            var existingPageStyles = document.querySelectorAll('body > style');
            existingPageStyles.forEach(function(style) {
                if (style.parentNode) {
                    style.parentNode.removeChild(style);
                }
            });
            newStyles.forEach(function(style) {
                if (style.parentNode && style.parentNode.tagName === 'HEAD') {
                    var clone = style.cloneNode(true);
                    document.body.appendChild(clone);
                } else if (!style.parentNode) {
                    document.body.appendChild(style.cloneNode(true));
                }
            });
        }
    }

    function handleNavigationClick(e) {
        e.preventDefault();
        var target = $(this).attr('href');

        if (!target || target.startsWith('#') || target.startsWith('http') || target.startsWith('mailto:')) {
            window.location.href = target;
            return;
        }

        const menuBtn = $('#menu-button');
        if (menuBtn.hasClass('menu-opened')) {
            menuBtn.removeClass('menu-opened');
            menuBtn.next('ul').slideUp().removeClass('open');
        }

        menuBtn.find('span').addClass('reverse');

        $('#main-content').addClass('fade-out');

        setTimeout(function() {
            $.ajax({
                url: target,
                method: 'GET',
                success: function(response) {
                    var parser = new DOMParser();
                    var doc = parser.parseFromString(response, 'text/html');

                    var newMainContent = doc.querySelector('#main-content');
                    if (newMainContent) {
                        $('#main-content').html(newMainContent.innerHTML);
                    } else {
                        var newMain = doc.querySelector('main');
                        if (newMain) {
                            $('#main-content').html(newMain.outerHTML);
                        }
                    }

                    var newTitle = doc.querySelector('title');
                    if (newTitle) {
                        document.title = newTitle.textContent;
                    }

                    updatePageStyles(doc);

                    updateNavButtons(target);

                    updateNavActive(target);

                    $('#main-content').removeClass('fade-out');

                    var gridElement = document.getElementById('grid');
                    if (gridElement) {
                        new AnimOnScroll(gridElement, {
                            minDuration: 0.4,
                            maxDuration: 0.7,
                            viewportFactor: 0.2
                        });
                    }

                    setTimeout(function() {
                        menuBtn.find('span').removeClass('reverse');
                    }, 100);

                    history.pushState({}, '', target);

                },
                error: function() {
                    window.location.href = target;
                }
            });
        }, 400);
    }

    function updateNavButtons(currentPath) {
        var navBtnLeft = $('#nav-btn-left');
        var navBtnRight = $('#nav-btn-right');

        if (currentPath === '/' || currentPath === '') {
            navBtnLeft.hide();
            navBtnRight.show();
            navBtnRight.attr('href', '/about');
        } else if (currentPath === '/about') {
            navBtnLeft.show();
            navBtnLeft.attr('href', '/');
            navBtnRight.show();
            navBtnRight.attr('href', '/blog/index');
        } else if (currentPath === '/blog/index') {
            navBtnLeft.show();
            navBtnLeft.attr('href', '/about');
            navBtnRight.show();
            navBtnRight.attr('href', '/works');
        } else if (currentPath === '/works') {
            navBtnLeft.show();
            navBtnLeft.attr('href', '/blog/index');
            navBtnRight.hide();
        } else {
            navBtnLeft.hide();
            navBtnRight.hide();
        }
    }

    function updateNavActive(currentPath) {
        $('nav.navy ul li').removeClass('nav-active');
        
        if (currentPath === '/' || currentPath === '') {
            $('nav.navy ul li a[href="/"]').parent().addClass('nav-active');
        } else if (currentPath === '/about') {
            $('nav.navy ul li a[href="/about"]').parent().addClass('nav-active');
        } else if (currentPath === '/blog/index') {
            $('nav.navy ul li a[href="/blog/index"]').parent().addClass('nav-active');
        } else if (currentPath === '/works') {
            $('nav.navy ul li a[href="/works"]').parent().addClass('nav-active');
        }
    }

    var currentPath = window.location.pathname;
    updateNavButtons(currentPath);
    updateNavActive(currentPath);

    $('nav.navy a').on('click', handleNavigationClick);

    $(document).on('click', '.nav-btn', handleNavigationClick);

    if (isTouchDevice()) {
        $(document).on('touchstart touchend', '.nav-btn', function(e) {
            var btn = $(this);
            if (e.type === 'touchstart') {
                btn.addClass('nav-btn-active');
            } else if (e.type === 'touchend') {
                setTimeout(function() {
                    btn.removeClass('nav-btn-active');
                }, 150);
            }
        });

        $(document).on('touchstart touchend', 'nav.navy a', function(e) {
            var link = $(this);
            if (e.type === 'touchstart') {
                link.addClass('nav-link-active');
            } else if (e.type === 'touchend') {
                setTimeout(function() {
                    link.removeClass('nav-link-active');
                }, 150);
            }
        });

        $(document).on('touchstart touchend', '.tab-item', function(e) {
            var tab = $(this);
            if (e.type === 'touchstart') {
                tab.addClass('tab-item-active');
            } else if (e.type === 'touchend') {
                setTimeout(function() {
                    tab.removeClass('tab-item-active');
                }, 150);
            }
        });

        $(document).on('touchstart touchend', '#menu-button', function(e) {
            var btn = $(this);
            if (e.type === 'touchstart') {
                btn.addClass('menu-btn-active');
            } else if (e.type === 'touchend') {
                setTimeout(function() {
                    btn.removeClass('menu-btn-active');
                }, 150);
            }
        });
    }

    window.addEventListener('popstate', function(e) {
        var path = window.location.pathname;
        handlePageChange(path, false);
    });

    function handlePageChange(path, pushState) {
        $('#main-content').addClass('fade-out');

        setTimeout(function() {
            $.ajax({
                url: path,
                method: 'GET',
                success: function(response) {
                    var parser = new DOMParser();
                    var doc = parser.parseFromString(response, 'text/html');

                    var newMainContent = doc.querySelector('#main-content');
                    if (newMainContent) {
                        $('#main-content').html(newMainContent.innerHTML);
                    } else {
                        var newMain = doc.querySelector('main');
                        if (newMain) {
                            $('#main-content').html(newMain.outerHTML);
                        }
                    }

                    var newTitle = doc.querySelector('title');
                    if (newTitle) {
                        document.title = newTitle.textContent;
                    }

                    updatePageStyles(doc);

                    updateNavButtons(path);

                    $('#main-content').removeClass('fade-out');

                    var gridElement = document.getElementById('grid');
                    if (gridElement) {
                        new AnimOnScroll(gridElement, {
                            minDuration: 0.4,
                            maxDuration: 0.7,
                            viewportFactor: 0.2
                        });
                    }

                    if (pushState) {
                        history.pushState({}, '', path);
                    }

                },
                error: function() {
                    window.location.href = path;
                }
            });
        }, 400);
    }

    var gridElement = document.getElementById('grid');
    if (gridElement) {
        new AnimOnScroll(gridElement, {
            minDuration: 0.4,
            maxDuration: 0.7,
            viewportFactor: 0.2
        });
    }
});