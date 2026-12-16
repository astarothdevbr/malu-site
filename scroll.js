/* =====================================
   MALU BANHO E TOSA — PALCO DE ROLAGEM
   Padrão Scrolltide: um único loop de requestAnimationFrame,
   o palco lê o próprio progresso e escreve estilos direto no DOM.
===================================== */

(function () {
    'use strict';

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- matemática do scroll ---------- */

    function clamp(v, min, max) {
        if (min === undefined) min = 0;
        if (max === undefined) max = 1;
        return Math.min(max, Math.max(min, v));
    }

    function range(v, a, b) {
        return clamp((v - a) / (b - a));
    }

    function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }

    function pinProgress(el) {
        var rect = el.getBoundingClientRect();
        var vh = window.innerHeight;
        return { p: clamp(-rect.top / Math.max(1, rect.height - vh)), rect: rect, vh: vh };
    }

    var subscribers = new Set();

    function onFrame(fn) {
        subscribers.add(fn);
        return function () { subscribers.delete(fn); };
    }

    function drive(section, render) {
        var last = -1;
        return onFrame(function () {
            var o = pinProgress(section);
            if (o.rect.bottom < 0 || o.rect.top > o.vh) return;
            if (Math.abs(o.p - last) < 0.00005) return;
            last = o.p;
            render(o.p, o.rect, o.vh);
        });
    }

    function loop() {
        subscribers.forEach(function (fn) { fn(); });
        requestAnimationFrame(loop);
    }

    requestAnimationFrame(loop);

    /* ---------- reveals ---------- */

    function watchReveals(root) {
        var items = root.querySelectorAll('[data-reveal]');
        if (!('IntersectionObserver' in window)) {
            items.forEach(function (el) { el.classList.add('is-in'); });
            return;
        }
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (!e.isIntersecting) return;
                e.target.classList.add('is-in');
                io.unobserve(e.target);
            });
        }, { rootMargin: '0px 0px -10% 0px' });
        items.forEach(function (el) { io.observe(el); });

        /* segurança: se algo falhar, nada fica escondido para sempre */
        window.setTimeout(function () {
            items.forEach(function (el) { el.classList.add('is-in'); });
        }, 6000);
    }

    watchReveals(document);

    /* ---------- o passeio do cãozinho ---------- */

    var STEPS = [
        {
            titulo: 'Banho',
            texto: 'Higiene e carinho para deixar seu pet limpinho e confortável.',
            cta: 'Agendar banho',
            href: 'https://wa.me/5534992696754?text=Ol%C3%A1!%20Quero%20agendar%20um%20banho.'
        },
        {
            titulo: 'Tosa',
            texto: 'Tosa bebê e tosa geral e higiênica, com atenção ao conforto do seu pet.',
            cta: 'Falar sobre tosa',
            href: 'https://wa.me/5534992696754?text=Ol%C3%A1!%20Quero%20informa%C3%A7%C3%B5es%20sobre%20tosa.'
        },
        {
            titulo: 'Hidratação',
            texto: 'Um cuidado extra para a pelagem do seu companheiro.',
            cta: 'Falar sobre hidratação',
            href: 'https://wa.me/5534992696754?text=Ol%C3%A1!%20Quero%20informa%C3%A7%C3%B5es%20sobre%20hidrata%C3%A7%C3%A3o.'
        },
        {
            titulo: 'Hotelzinho e creche',
            texto: 'Ambiente familiar, com atenção e carinho durante a estadia.',
            cta: 'Consultar datas',
            href: 'https://wa.me/5534992696754?text=Ol%C3%A1!%20Quero%20informa%C3%A7%C3%B5es%20sobre%20o%20Hotelzinho%20Malu.'
        }
    ];

    /* janelas do progresso do palco (0 a 1) */
    var WINDOW_DRAW = [0.05, 0.80];   // a trilha se desenha e o cãozinho corre
    var WINDOW_APRON = [0.86, 1.00];  // o avental sobe e entrega a próxima seção

    var mqMobile = window.matchMedia('(max-width: 820px)');

    function setupStage() {
        var stage = document.querySelector('.palco');
        if (!stage) return;

        var panel = stage.querySelector('.rota-painel');
        var elNum = stage.querySelector('.rota-num');
        var elTitulo = stage.querySelector('.rota-titulo');
        var elTexto = stage.querySelector('.rota-texto');
        var elLink = stage.querySelector('.rota-link');
        var bars = stage.querySelectorAll('.rota-barras span');
        var apron = stage.querySelector('.palco-apron');
        var bound = null;
        var currentStep = -1;

        function bind() {
            var svg = stage.querySelector(mqMobile.matches ? '.rota-svg--mobile' : '.rota-svg--desktop');
            if (!svg) return null;
            return {
                svg: svg,
                paths: Array.prototype.slice.call(svg.querySelectorAll('.perna')),
                dog: svg.querySelector('.rota-cao'),
                tail: svg.querySelector('.cao-rabo'),
                t1: svg.querySelector('.cao-pata--t1'),
                t2: svg.querySelector('.cao-pata--t2'),
                f1: svg.querySelector('.cao-pata--f1'),
                f2: svg.querySelector('.cao-pata--f2'),
                scale: mqMobile.matches ? 0.95 : 1.2
            };
        }

        bound = bind();

        function setStep(i) {
            if (i === currentStep) return;
            currentStep = i;
            var step = STEPS[i];
            elNum.textContent = ('0' + (i + 1)).slice(-2);
            elTitulo.textContent = step.titulo;
            elTexto.textContent = step.texto;
            elLink.textContent = step.cta + ' ↗';
            elLink.href = step.href;
            bars.forEach(function (b, n) { b.classList.toggle('ativo', n <= i); });
        }

        function rotate(el, angle, cx, cy) {
            if (!el) return;
            el.setAttribute('transform', 'rotate(' + angle.toFixed(2) + ' ' + cx + ' ' + cy + ')');
        }

        function render(p) {
            var apronT = easeOutCubic(range(p, WINDOW_APRON[0], WINDOW_APRON[1]));
            apron.style.transform = 'translateY(' + ((1 - apronT) * 100).toFixed(2) + '%)';

            if (!bound) return;

            var u = range(p, WINDOW_DRAW[0], WINDOW_DRAW[1]) * bound.paths.length;
            var active = Math.min(bound.paths.length - 1, Math.max(0, Math.floor(u)));

            var phase = u * 11;
            var swing = reduce ? 0 : Math.sin(phase) * 21;
            var wag = reduce ? 0 : Math.sin(phase * 2) * 15;
            var bob = reduce ? 0 : Math.abs(Math.sin(phase)) * 3;

            bound.paths.forEach(function (path, i) {
                var k = easeOutCubic(clamp(u - i));
                path.style.strokeDashoffset = String(1 - k);

                if (i === active && bound.dog) {
                    var len = path.getTotalLength();
                    var pt = path.getPointAtLength(len * Math.min(1, k));
                    bound.dog.setAttribute(
                        'transform',
                        'translate(' + pt.x.toFixed(2) + ' ' + (pt.y - bob).toFixed(2) + ') scale(' + bound.scale + ')'
                    );
                }
            });

            rotate(bound.t1, swing, -34, -40);
            rotate(bound.t2, -swing, -10, -40);
            rotate(bound.f1, -swing, 30, -40);
            rotate(bound.f2, swing, 52, -40);
            rotate(bound.tail, wag, -60, -74);

            setStep(active);
        }

        drive(stage, render);

        mqMobile.addEventListener('change', function () {
            bound = bind();
            currentStep = -1;
        });

        /* primeira pintura: garante o estado inicial mesmo sem rolagem */
        render(0);
    }

    setupStage();

})();
