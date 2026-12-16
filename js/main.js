/* =====================================
   MALU BANHO E TOSA — MOVIMENTO E INTERAÇÃO
   Um único loop de requestAnimationFrame dirige tudo:
   rolagem suave (Lenis), o passeio do cãozinho,
   a faixa, a paralaxe e o cabeçalho.
===================================== */

(function () {
    'use strict';

    var root = document.documentElement;
    var mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    var reduce = mqReduce.matches;

    /* ---------- utilidades ---------- */

    function clamp(v, min, max) {
        return Math.min(max === undefined ? 1 : max, Math.max(min === undefined ? 0 : min, v));
    }

    function range(v, a, b) {
        return clamp((v - a) / (b - a));
    }

    function lerp(a, b, t) {
        return a + (b - a) * t;
    }

    function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }

    function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    /* ---------- rolagem suave ---------- */

    var lenis = null;

    if (!reduce && typeof window.Lenis === 'function') {
        lenis = new window.Lenis({
            duration: 1.15,
            easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
            smoothWheel: true
        });
    }

    /* âncoras internas: deslizam com a mesma curva */
    document.addEventListener('click', function (e) {
        var a = e.target.closest('a[href^="#"]');
        if (!a) return;
        var id = a.getAttribute('href');
        if (id.length < 2) return;
        var alvo = document.querySelector(id);
        if (!alvo) return;
        e.preventDefault();

        var menu = a.closest('details');
        if (menu) menu.open = false;

        if (lenis) {
            lenis.scrollTo(alvo, { offset: -(header ? header.offsetHeight : 0) - 16 });
        } else {
            alvo.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
        }
        history.replaceState(null, '', id);

        if (id === '#conteudo') {
            alvo.setAttribute('tabindex', '-1');
            alvo.focus({ preventScroll: true });
        }
    });

    /* ---------- loop único ---------- */

    var tarefas = [];

    function aCadaQuadro(fn) {
        tarefas.push(fn);
    }

    function loop(t) {
        if (lenis) lenis.raf(t);
        for (var i = 0; i < tarefas.length; i++) tarefas[i](t);
        requestAnimationFrame(loop);
    }

    requestAnimationFrame(loop);

    /* ---------- entrada da primeira dobra ---------- */

    function pronto() {
        document.body.classList.add('is-pronto');
        document.querySelectorAll('.palco [data-linhas], .pagina-topo [data-linhas], .erro-pagina [data-linhas]').forEach(function (el) {
            el.classList.add('is-in');
        });
    }

    if (document.fonts && document.fonts.ready) {
        Promise.race([
            document.fonts.ready,
            new Promise(function (r) { setTimeout(r, 900); })
        ]).then(function () { requestAnimationFrame(pronto); });
    } else {
        pronto();
    }

    /* ---------- revelações ---------- */

    (function revelacoes() {
        var itens = document.querySelectorAll('[data-revela], [data-linhas], [data-mascara]');

        /* irmãos em lista entram em cascata curta (máx. 0,3s) */
        document.querySelectorAll('.servicos-lista, .avaliacoes-lista').forEach(function (lista) {
            Array.prototype.forEach.call(lista.querySelectorAll('[data-revela]'), function (el, i) {
                el.style.setProperty('--atraso', Math.min(i * 0.06, 0.3) + 's');
            });
        });

        if (!('IntersectionObserver' in window)) {
            itens.forEach(function (el) { el.classList.add('is-in'); });
            return;
        }

        var io = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (e) {
                if (!e.isIntersecting) return;
                e.target.classList.add('is-in');
                io.unobserve(e.target);
            });
        }, { rootMargin: '0px 0px -12% 0px' });

        itens.forEach(function (el) { io.observe(el); });

        /* segurança: nada fica escondido para sempre */
        setTimeout(function () {
            itens.forEach(function (el) { el.classList.add('is-in'); });
        }, 7000);
    })();

    /* ---------- cabeçalho: sólido ao rolar, some ao descer ---------- */

    var header = document.querySelector('[data-header]');
    var barra = document.querySelector('.barra-mobile');

    (function cabecalho() {
        if (!header) return;
        var ultimo = window.scrollY;
        var escondido = false;

        aCadaQuadro(function () {
            var y = window.scrollY;
            var delta = y - ultimo;
            header.classList.toggle('is-solido', y > 24);

            if (Math.abs(delta) > 6) {
                var esconder = delta > 0 && y > 320;
                if (header.querySelector('details[open]')) esconder = false;
                if (esconder !== escondido) {
                    escondido = esconder;
                    header.classList.toggle('is-escondido', esconder);
                }
                ultimo = y;
            }

            if (barra) barra.classList.toggle('is-visivel', y > window.innerHeight * 0.6);
        });

        /* fecha o menu ao tocar fora */
        document.addEventListener('click', function (e) {
            var menu = header.querySelector('details[open]');
            if (menu && !menu.contains(e.target)) menu.open = false;
        });

        document.addEventListener('keydown', function (e) {
            if (e.key !== 'Escape') return;
            var menu = header.querySelector('details[open]');
            if (!menu) return;
            menu.open = false;
            menu.querySelector('summary').focus();
        });
    })();

    /* ---------- faixa: corre sozinha e acelera com a rolagem ---------- */

    (function faixa() {
        var trilho = document.querySelector('[data-faixa]');
        if (!trilho || reduce) return;

        var x = 0;
        var visivel = false;
        var ultimoT = 0;
        var largura = trilho.scrollWidth / 2;

        new IntersectionObserver(function (e) {
            visivel = e[0].isIntersecting;
        }).observe(trilho);

        window.addEventListener('resize', function () {
            largura = trilho.scrollWidth / 2;
        });

        aCadaQuadro(function (t) {
            var dt = ultimoT ? Math.min(64, t - ultimoT) : 16;
            ultimoT = t;
            if (!visivel) return;
            var vel = lenis ? Math.abs(lenis.velocity) : 0;
            x -= (0.035 + Math.min(vel, 60) * 0.012) * dt;
            if (x <= -largura) x += largura;
            trilho.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
        });
    })();

    /* ---------- paralaxe da foto ---------- */

    (function paralaxe() {
        if (reduce) return;
        var el = document.querySelector('[data-paralaxe]');
        if (!el) return;
        var img = el.querySelector('img');

        aCadaQuadro(function () {
            var r = el.getBoundingClientRect();
            var vh = window.innerHeight;
            if (r.bottom < 0 || r.top > vh) return;
            var p = clamp((vh - r.top) / (vh + r.height));
            img.style.setProperty('--paralaxe', lerp(-12, 0, p).toFixed(2) + '%');
        });
    })();

    /* ---------- o passeio do cãozinho ---------- */

    var PASSOS = [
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
    var JANELA_TRILHA = [0.04, 0.82];

    (function palco() {
        var palco = document.querySelector('.palco');
        if (!palco) return;

        var mqMobile = window.matchMedia('(max-width: 820px)');
        var conteudo = palco.querySelector('.rota-conteudo');
        var elNum = palco.querySelector('.rota-num');
        var elTitulo = palco.querySelector('.rota-titulo');
        var elTexto = palco.querySelector('.rota-texto');
        var elLink = palco.querySelector('.rota-link');
        var elCta = palco.querySelector('.rota-cta');
        var barras = palco.querySelectorAll('.rota-barras i');
                var copia = palco.querySelector('.palco-copia');

        var cena = null;
        var passoAtual = 0;
        var animacao = null;
        var suave = 0;

        function montar() {
            var svg = palco.querySelector(mqMobile.matches ? '.rota-svg--mobile' : '.rota-svg--desktop');
            if (!svg) return null;
            var pernas = Array.prototype.slice.call(svg.querySelectorAll('.perna'));
            return {
                pernas: pernas,
                compr: pernas.map(function (p) { return p.getTotalLength(); }),
                paradas: svg.querySelectorAll('.rota-paradas circle'),
                cao: svg.querySelector('.rota-cao'),
                escala: mqMobile.matches ? 0.9 : 1.3
            };
        }

        cena = montar();

        function trocarPasso(i) {
            if (i === passoAtual) return;
            var desce = i > passoAtual;
            passoAtual = i;
            var passo = PASSOS[i];

            function aplicar() {
                elNum.textContent = ('0' + (i + 1)).slice(-2);
                elTitulo.textContent = passo.titulo;
                elTexto.textContent = passo.texto;
                elCta.textContent = passo.cta;
                elLink.href = passo.href;
            }

            if (reduce || !conteudo.animate) {
                aplicar();
                return;
            }

            if (animacao) animacao.cancel();
            var sai = desce ? '-60%' : '60%';
            var entra = desce ? '60%' : '-60%';

            animacao = conteudo.animate(
                [{ transform: 'translateY(0)', opacity: 1, filter: 'blur(0)' },
                 { transform: 'translateY(' + sai + ')', opacity: 0, filter: 'blur(4px)' }],
                { duration: 220, easing: 'cubic-bezier(0.7, 0, 0.84, 0)', fill: 'forwards' }
            );
            animacao.onfinish = function () {
                aplicar();
                animacao = conteudo.animate(
                    [{ transform: 'translateY(' + entra + ')', opacity: 0, filter: 'blur(4px)' },
                     { transform: 'translateY(0)', opacity: 1, filter: 'blur(0)' }],
                    { duration: 620, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards' }
                );
            };
        }

        function progresso() {
            var r = palco.getBoundingClientRect();
            var vh = window.innerHeight;
            return {
                p: clamp(-r.top / Math.max(1, r.height - vh)),
                visivel: r.bottom > 0 && r.top < vh
            };
        }

        function desenhar(p) {
            /* a cópia recua de leve enquanto o cão corre */
            if (!reduce && copia) {
                var rec = range(p, 0.02, 0.5);
                copia.style.transform = 'translate3d(0,' + (-rec * 24).toFixed(2) + 'px,0)';
            }

            if (!cena) return;

            var n = cena.pernas.length;
            var u = range(p, JANELA_TRILHA[0], JANELA_TRILHA[1]) * n;
            var ativo = Math.min(n - 1, Math.max(0, Math.floor(u)));

            var fase = u * 12;
            var pulo = reduce ? 0 : Math.abs(Math.sin(fase)) * 6;
            var giro = reduce ? 0 : Math.sin(fase) * 3;

            for (var i = 0; i < n; i++) {
                var k = easeInOutCubic(clamp(u - i));
                cena.pernas[i].style.strokeDashoffset = String(1 - k);
                if (barras[i]) barras[i].style.setProperty('--p', clamp(u - i).toFixed(3));
                if (cena.paradas[i]) cena.paradas[i].classList.toggle('ativo', k >= 0.999);

                if (i === ativo && cena.cao) {
                    var pt = cena.pernas[i].getPointAtLength(cena.compr[i] * Math.min(1, k));
                    cena.cao.setAttribute(
                        'transform',
                        'translate(' + pt.x.toFixed(2) + ' ' + (pt.y - pulo).toFixed(2) + ') rotate(' + giro.toFixed(2) + ') scale(' + cena.escala + ')'
                    );
                }
            }

            trocarPasso(ativo);
        }

        var ultimo = -1;

        aCadaQuadro(function () {
            var o = progresso();
            if (!o.visivel) return;
            /* amortece o progresso: o cão nunca salta, mesmo com rolagem nativa */
            suave = reduce ? o.p : lerp(suave, o.p, 0.14);
            if (Math.abs(suave - o.p) < 0.0004) suave = o.p;
            if (Math.abs(suave - ultimo) < 0.00005) return;
            ultimo = suave;
            desenhar(suave);
        });

        mqMobile.addEventListener('change', function () {
            cena = montar();
            ultimo = -1;
        });

        suave = progresso().p;
        desenhar(suave);
    })();

    /* ---------- formulário: monta a mensagem do WhatsApp ---------- */

    (function formulario() {
        var form = document.getElementById('form-agendar');
        if (!form) return;

        var WA = 'https://wa.me/5534992696754';
        var erro = document.getElementById('form-erro');
        var avisoTexto = document.getElementById('aviso-texto');
        var link = document.getElementById('link-direto');
        var nomeEl = document.getElementById('nome');
        var petEl = document.getElementById('pet');

        /* limpa o texto digitado: sem quebras de linha e no tamanho certo */
        function limpo(valor, max) {
            return String(valor || '').replace(/[\u0000-\u001F\u007F]+/g, ' ').trim().slice(0, max);
        }

        function marcar(campo, ok) {
            if (ok) campo.removeAttribute('aria-invalid');
            else campo.setAttribute('aria-invalid', 'true');
        }

        [nomeEl, petEl].forEach(function (campo) {
            campo.addEventListener('input', function () {
                if (campo.value.trim()) campo.removeAttribute('aria-invalid');
            });
        });

        form.addEventListener('submit', function (event) {
            event.preventDefault();

            var dados = new FormData(form);
            var nome = limpo(dados.get('nome'), 60);
            var pet = limpo(dados.get('pet'), 40);
            var faltando = [];

            marcar(nomeEl, nome);
            marcar(petEl, pet);
            if (!nome) faltando.push(nomeEl);
            if (!pet) faltando.push(petEl);

            if (faltando.length > 0) {
                erro.hidden = false;
                erro.textContent = 'Falta preencher ' +
                    (faltando.length === 2 ? 'seu nome e o nome do pet' : (faltando[0] === nomeEl ? 'seu nome' : 'o nome do pet')) +
                    '. Assim a mensagem sai completa.';
                faltando[0].focus();
                return;
            }

            erro.hidden = true;

            var servicos = ['Banho', 'Tosa bebê', 'Tosa geral e higiênica', 'Hidratação', 'Hotelzinho e creche', 'Não sei ainda'];
            var periodos = ['Manhã', 'Tarde', 'Indiferente'];
            var servico = limpo(dados.get('servico'), 40);
            var periodo = limpo(dados.get('periodo'), 20);
            if (servicos.indexOf(servico) === -1) servico = 'Não sei ainda';
            if (periodos.indexOf(periodo) === -1) periodo = 'Indiferente';

            var dia = limpo(dados.get('dia'), 40);
            var obs = limpo(dados.get('obs'), 120);
            var mensagem = 'Olá! Quero agendar na Malu Banho e Tosa.\n'
                + 'Nome: ' + nome + '\n'
                + 'Pet: ' + pet + '\n'
                + 'Serviço: ' + servico + '\n'
                + 'Quando: ' + (dia || 'a combinar') + ' · ' + periodo
                + (obs ? '\nObservação: ' + obs : '');

            var url = WA + '?text=' + encodeURIComponent(mensagem);

            /* sem 'noopener' na lista: com ele o navegador devolve null
               e não dá para saber se abriu. Cortamos o opener à mão. */
            var janela = window.open(url, '_blank');
            if (janela) {
                try { janela.opener = null; } catch (e) { /* ignora */ }
            }

            link.href = url;
            avisoTexto.textContent = janela
                ? 'Abrimos o WhatsApp com a sua mensagem. Se não abriu, '
                : 'O navegador bloqueou a janela. Toque para continuar: ';
            link.textContent = 'abrir o WhatsApp';
        });
    })();

})();
