"use strict";
const mapPoints = [
    {
        id: "mayakovskaya",
        title: "Станция метро «Маяковская»",
        tag: "Подземный командный пункт",
        x: 215,
        y: 190,
        description: "Одна из самых глубоких станций столичного метро стала подземным командным пунктом ПВО, местом работы госпиталя и укрытием для горожан. 6 ноября 1941 года здесь прошло торжественное заседание Моссовета, посвящённое годовщине Октября: оно транслировалось по радио на всю страну.",
        photos: ["assets/metro.jpg", "assets/metro1.jpg", "assets/metro2.jpg"]
    },
    {
        id: "kremlin",
        title: "Московский Кремль",
        tag: "Операция «Маскировка»",
        x: 300,
        y: 270,
        description: "Главная крепость страны исчезала с вражеских карт. Стены Кремля раскрасили под кровли и фасады жилых домов, купола соборов закрасили, золото скрыли чехлами, а рубиновые звёзды закрыли брезентом. Перед парадом 7 ноября звёзды расчехлили и вновь зажгли.",
        photos: ["assets/krel-mask.jpg"]
    },
    {
        id: "factories",
        title: "Оборонные заводы (ЗИС и др.)",
        tag: "Тыл как арсенал",
        x: 400,
        y: 400,
        description: "Осенью 1941 года часть оборудования эвакуировали на восток, а в оставшихся цехах не прекращали выпуск продукции: делали автоматы ППШ, снаряды и мины, ремонтировали технику. Станки обслуживали рабочие и подростки, смены порой не заканчивались сутками.",
        photos: ["assets/zis.jpg"]
    },
    {
        id: "streets",
        title: "Улицы и рубежи обороны",
        tag: "Город-крепость",
        x: 160,
        y: 330,
        description: "На площадях и заставах выросли баррикады, на перекрёстках встали противотанковые ежи, а подступы к городу перекрыли рвы. Круглосуточно дежурили отряды рабочих дружин и бойцы истребительных батальонов, а москвичи выходили на строительство рубежей после смены.",
        photos: ["assets/ethi.jpg"]
    }
];
const timelineEvents = [
    {
        id: "oct19",
        date: "19 октября 1941",
        title: "Осадное положение",
        summary: "Москва объявлена на осадном положении.",
        details: [
            "19 октября 1941 года Государственный Комитет Обороны принял постановление о введении в Москве и прилегающих районах осадного положения. Оно устанавливало жёсткий порядок: комендантский час, усиленную охрану объектов, строгие меры против паники и диверсантов.",
            "Решение стало ответом на критический момент битвы, когда враг вышел на ближние подступы к столице. Постановление поддержало решимость обороняться до конца: город оставался прифронтовым, но продолжал жить и работать."
        ],
        images: [
            { src: "assets/skan.jpg", caption: "Архивный документ осени 1941 года. Нажмите, чтобы увеличить." },
            { src: "assets/ploshad.webp", caption: "Площадь прифронтовой столицы." }
        ]
    },
    {
        id: "nov7",
        date: "7 ноября 1941",
        title: "Парад на Красной площади",
        summary: "Войска идут с парада прямо на фронт.",
        details: [
            "7 ноября 1941 года на Красной площади состоялся военный парад в честь годовщины Октября. Он проходил в сложнейших условиях: линия фронта находилась в десятках километров от столицы, а погода была снежной и нелётной для вражеской авиации.",
            "Значение парада выходило далеко за рамки церемонии: это был сигнал стране и миру, что Москва держится и будет защищаться. Многие части уходили с площади прямо на передовую. Кинохроника парада облетела мир."
        ],
        images: [{ src: "assets/newspaper.jpg", caption: "Скан газеты. Нажмите, чтобы рассмотреть заголовки." }],
        video: "assets/parad.mp4"
    },
    {
        id: "dec5",
        date: "5 декабря 1941",
        title: "Начало контрнаступления",
        summary: "Перелом в битве за Москву.",
        details: [
            "5–6 декабря 1941 года войска Калининского и Западного фронтов перешли в контрнаступление. Немецкие войска, измотанные в предшествующих боях, были отброшены от столицы на 100–250 километров.",
            "Победа под Москвой развеяла миф о непобедимости вермахта и сорвала планы быстрой войны. Для москвичей это был момент, ради которого выдержали бессонные ночи, холод и тревоги осени."
        ],
        images: [
            { src: "assets/newspaper1.jpg", caption: "Газетная полоса декабря 1941 года." },
            { src: "assets/newspaper2.jpg", caption: "Газетные сообщения о разгроме врага под Москвой." }
        ]
    }
];
const heroCards = [
    {
        id: "p1",
        name: "Защитники московского неба",
        role: "Бойцы МПВО и ПВО",
        story: "Дежурили на крышах, гасили зажигательные бомбы, помогали пострадавшим. Сотни тысяч москвичей прошли через отряды самозащиты и обеспечили выживание города под бомбёжками.",
        photo: "assets/persons1.jpg",
        document: { src: "assets/list.jpg", caption: "Наградной лист: орден «Красная Звезда»" }
    },
    {
        id: "p2",
        name: "Труженики заводов",
        role: "Рабочие оборонных предприятий",
        story: "У станков вставали женщины, старики и подростки. Они выпускали вооружение и боеприпасы, часто ночуя прямо в цехах, чтобы не потерять ни часа.",
        photo: "assets/zavod.jpg",
        document: { src: "assets/list2.jpg", caption: "Наградной лист: медаль «За отвагу»" }
    },
    {
        id: "p3",
        name: "Врачи и медсёстры госпиталей",
        role: "Медики прифронтовой Москвы",
        story: "Московские больницы и школы превратились в эвакогоспитали. Хирурги и медсёстры сутками не отходили от операционных столов, возвращая в строй тысячи раненых защитников столицы.",
        photo: "assets/persons3.jpg",
        document: { src: "assets/list3.jpg", caption: "Наградной лист: медаль «За оборону Москвы»" }
    }
];
const bulletinText = "СОВЕТСКОЕ ИНФОРМБЮРО\n" +
    "ВЕЧЕРНЕЕ СООБЩЕНИЕ 12 ДЕКАБРЯ 1941 Г.\n" +
    "------------------------------------\n" +
    "ПРОВАЛ НЕМЕЦКОГО ПЛАНА ОКРУЖЕНИЯ И ВЗЯТИЯ МОСКВЫ.\n\n" +
    "НА ПОДСТУПАХ К СТОЛИЦЕ НЕМЕЦКИЕ ВОЙСКА ПОТЕРПЕЛИ ПОРАЖЕНИЕ. " +
    "ПРОТИВНИК, ПОНЁСШИЙ БОЛЬШИЕ ПОТЕРИ, ОТХОДИТ, БРОСАЯ ТЕХНИКУ И ВООРУЖЕНИЕ. " +
    "КРАСНАЯ АРМИЯ ОСВОБОЖДАЕТ ГОРОДА И СЕЛА МОСКОВСКОЙ ОБЛАСТИ.\n\n" +
    "[СВОДКА ПЕРЕДАНА В ПЕРЕСКАЗЕ. ПОЛНЫЙ ТЕКСТ — В АРХИВАХ СОВИНФОРМБЮРО]\n" +
    "------------------------------------\n" +
    "КОНЕЦ ПЕРЕДАЧИ.";
function qs(selector, root = document) {
    return root.querySelector(selector);
}
function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
}
function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className)
        node.className = className;
    if (text !== undefined)
        node.textContent = text;
    return node;
}
function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
        items.forEach((i) => i.classList.add("in"));
        return;
    }
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in");
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    items.forEach((item, idx) => {
        item.style.transitionDelay = `${(idx % 4) * 80}ms`;
        observer.observe(item);
    });
}
function observeNewReveals(root) {
    root.querySelectorAll(".reveal").forEach((n) => n.classList.add("in"));
}
function animateCounter(node) {
    var _a, _b, _c;
    const target = Number((_a = node.dataset.count) !== null && _a !== void 0 ? _a : "0");
    const prefix = (_b = node.dataset.prefix) !== null && _b !== void 0 ? _b : "";
    const suffix = (_c = node.dataset.suffix) !== null && _c !== void 0 ? _c : "";
    const duration = 2000;
    const start = performance.now();
    const fmt = new Intl.NumberFormat("ru-RU");
    const step = (now) => {
        const progress = clamp((now - start) / duration, 0, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        node.textContent = `${prefix}${fmt.format(Math.round(target * eased))}${suffix}`;
        if (progress < 1)
            requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
}
function initCounters() {
    const counters = document.querySelectorAll("[data-count]");
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && entry.target instanceof HTMLElement) {
                animateCounter(entry.target);
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.6 });
    counters.forEach((c) => observer.observe(c));
}
function initParallax() {
    const giant = qs("#giantYear");
    const section = qs("#scale");
    if (!giant || !section)
        return;
    let ticking = false;
    const update = () => {
        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight;
        if (rect.bottom > 0 && rect.top < vh) {
            const progress = (vh / 2 - (rect.top + rect.height / 2)) / vh;
            giant.style.transform = `translate(-50%, calc(-50% + ${progress * 160}px)) scale(${1 + Math.abs(progress) * 0.06})`;
        }
        ticking = false;
    };
    window.addEventListener("scroll", () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
        }
    }, { passive: true });
    update();
}
function initNavHighlight() {
    const links = Array.from(document.querySelectorAll(".nav a"));
    const sections = links
        .map((l) => { var _a; return document.getElementById(((_a = l.getAttribute("href")) !== null && _a !== void 0 ? _a : "").replace("#", "")); })
        .filter((s) => s !== null);
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`));
            }
        });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => observer.observe(s));
}
function initSmoothButtons() {
    document.querySelectorAll("[data-scroll]").forEach((a) => {
        a.addEventListener("click", (e) => {
            var _a;
            const id = ((_a = a.getAttribute("href")) !== null && _a !== void 0 ? _a : "").replace("#", "");
            const target = document.getElementById(id);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });
}
function initAudio() {
    const btn = qs("#audioBtn");
    const audio = qs("#bgAudio");
    if (!btn || !audio)
        return;
    audio.volume = 0.6;
    btn.addEventListener("click", () => {
        if (audio.paused) {
            audio.play().then(() => {
                btn.classList.add("playing");
                btn.setAttribute("aria-pressed", "true");
            }).catch(() => {
                btn.classList.remove("playing");
                btn.setAttribute("aria-pressed", "false");
            });
        }
        else {
            audio.pause();
            btn.classList.remove("playing");
            btn.setAttribute("aria-pressed", "false");
        }
    });
    audio.addEventListener("ended", () => btn.classList.remove("playing"));
    const others = document.querySelectorAll("[data-exclusive], video");
    others.forEach((m) => {
        m.addEventListener("play", () => {
            if (!audio.paused) {
                audio.pause();
                btn.classList.remove("playing");
                btn.setAttribute("aria-pressed", "false");
            }
            others.forEach((o) => {
                if (o !== m && !o.paused)
                    o.pause();
            });
        });
    });
}
function initTeletype() {
    const btn = qs("#ttBtn");
    const body = qs("#ttBody");
    const led = qs("#ttLed");
    if (!btn || !body || !led)
        return;
    let timer = 0;
    btn.addEventListener("click", () => {
        window.clearTimeout(timer);
        body.textContent = "";
        body.classList.add("typing");
        led.classList.add("on");
        btn.disabled = true;
        let i = 0;
        const tick = () => {
            var _a;
            if (i < bulletinText.length) {
                body.textContent = ((_a = body.textContent) !== null && _a !== void 0 ? _a : "") + bulletinText.charAt(i);
                i += 1;
                const ch = bulletinText.charAt(i - 1);
                const delay = ch === "\n" ? 260 : 22 + Math.random() * 40;
                timer = window.setTimeout(tick, delay);
            }
            else {
                body.classList.remove("typing");
                led.classList.remove("on");
                btn.disabled = false;
                btn.textContent = "Принять снова";
            }
        };
        tick();
    });
}
function openLightbox(src, caption) {
    var _a;
    const box = qs("#lightbox");
    const img = qs("#lbImg");
    const cap = qs("#lbCap");
    if (!box || !img || !cap)
        return;
    img.src = src;
    img.alt = caption;
    cap.textContent = caption;
    box.hidden = false;
    requestAnimationFrame(() => box.classList.add("open"));
    document.body.style.overflow = "hidden";
    (_a = qs("#lbClose")) === null || _a === void 0 ? void 0 : _a.focus();
}
function closeLightbox() {
    const box = qs("#lightbox");
    if (!box || box.hidden)
        return;
    box.classList.remove("open");
    window.setTimeout(() => {
        box.hidden = true;
    }, 300);
    document.body.style.overflow = "";
}
function initLightbox() {
    var _a;
    document.addEventListener("click", (e) => {
        var _a, _b;
        const target = e.target;
        if (!(target instanceof HTMLElement))
            return;
        const holder = target.closest("[data-lightbox]");
        if (holder) {
            const src = holder instanceof HTMLImageElement ? holder.currentSrc || holder.src : (_a = holder.dataset.src) !== null && _a !== void 0 ? _a : "";
            if (src)
                openLightbox(src, (_b = holder.dataset.lightbox) !== null && _b !== void 0 ? _b : "");
            return;
        }
        if (target.id === "lightbox")
            closeLightbox();
    });
    (_a = qs("#lbClose")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", closeLightbox);
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape")
            closeLightbox();
    });
}
function initTimeline() {
    const tabs = qs("#tabs");
    const panel = qs("#tabPanel");
    if (!tabs || !panel)
        return;
    const render = (ev) => {
        panel.replaceChildren();
        panel.style.animation = "none";
        void panel.offsetWidth;
        panel.style.animation = "";
        const text = el("div");
        text.appendChild(el("p", "meta", ev.date));
        text.appendChild(el("h3", undefined, ev.title));
        const lead = el("p");
        const strong = el("strong", undefined, ev.summary);
        strong.style.color = "#B81D24";
        lead.appendChild(strong);
        text.appendChild(lead);
        ev.details.forEach((d) => text.appendChild(el("p", undefined, d)));
        const media = el("div", "tab-media");
        if (ev.video) {
            const vf = el("div", "video-frame");
            const video = document.createElement("video");
            video.controls = true;
            video.preload = "metadata";
            video.src = ev.video;
            video.setAttribute("data-exclusive", "");
            vf.appendChild(video);
            vf.appendChild(el("span", undefined, "Кинохроника • Парад 7 ноября 1941"));
            media.appendChild(vf);
            video.addEventListener("play", () => {
                const bg = qs("#bgAudio");
                const btn = qs("#audioBtn");
                if (bg && !bg.paused) {
                    bg.pause();
                    btn === null || btn === void 0 ? void 0 : btn.classList.remove("playing");
                    btn === null || btn === void 0 ? void 0 : btn.setAttribute("aria-pressed", "false");
                }
            });
        }
        ev.images.forEach((im) => {
            const fig = el("figure", "scan-wrap");
            const img = document.createElement("img");
            img.src = im.src;
            img.alt = im.caption;
            img.loading = "lazy";
            img.dataset.lightbox = im.caption;
            fig.appendChild(img);
            fig.appendChild(el("span", "lens", "🔍 ЛУПА"));
            fig.appendChild(el("figcaption", undefined, im.caption));
            media.appendChild(fig);
        });
        panel.appendChild(text);
        panel.appendChild(media);
    };
    const buttons = [];
    timelineEvents.forEach((ev, index) => {
        const b = el("button", "tab", ev.date);
        b.type = "button";
        b.id = `tab-${ev.id}`;
        b.setAttribute("role", "tab");
        b.setAttribute("aria-selected", index === 0 ? "true" : "false");
        b.addEventListener("click", () => {
            buttons.forEach((x) => x.setAttribute("aria-selected", x === b ? "true" : "false"));
            render(ev);
        });
        buttons.push(b);
        tabs.appendChild(b);
    });
    const first = timelineEvents[0];
    if (first)
        render(first);
}
function initMap() {
    var _a;
    const layer = document.getElementById("pointsLayer");
    const dossier = qs("#dossier");
    if (!layer || !dossier)
        return;
    const ns = "http://www.w3.org/2000/svg";
    const groups = [];
    const show = (p) => {
        dossier.replaceChildren();
        dossier.classList.remove("swap");
        void dossier.offsetWidth;
        dossier.classList.add("swap");
        dossier.appendChild(el("span", "tag", p.tag));
        dossier.appendChild(el("h3", undefined, p.title));
        dossier.appendChild(el("p", undefined, p.description));
        const photos = el("div", "photos");
        p.photos.forEach((src) => {
            const img = document.createElement("img");
            img.src = src;
            img.alt = p.title;
            img.loading = "lazy";
            img.dataset.lightbox = p.title;
            photos.appendChild(img);
        });
        dossier.appendChild(photos);
    };
    mapPoints.forEach((p, i) => {
        const g = document.createElementNS(ns, "g");
        g.setAttribute("class", "pt");
        g.setAttribute("tabindex", "0");
        g.setAttribute("role", "button");
        g.setAttribute("aria-label", p.title);
        g.setAttribute("transform", `translate(${p.x} ${p.y})`);
        const pulse1 = document.createElementNS(ns, "circle");
        pulse1.setAttribute("class", "pulse");
        pulse1.setAttribute("r", "10");
        const pulse2 = document.createElementNS(ns, "circle");
        pulse2.setAttribute("class", "pulse d");
        pulse2.setAttribute("r", "10");
        const core = document.createElementNS(ns, "circle");
        core.setAttribute("class", "core");
        core.setAttribute("r", "10");
        const label = document.createElementNS(ns, "text");
        label.setAttribute("y", "-20");
        label.textContent = String(i + 1);
        g.append(pulse1, pulse2, core, label);
        const activate = () => {
            groups.forEach((x) => x.classList.toggle("active", x === g));
            show(p);
        };
        g.addEventListener("click", activate);
        g.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                activate();
            }
        });
        groups.push(g);
        layer.appendChild(g);
    });
    const initial = mapPoints[0];
    if (initial) {
        (_a = groups[0]) === null || _a === void 0 ? void 0 : _a.classList.add("active");
        show(initial);
    }
}
function initCompare() {
    const box = qs("#compareBox");
    const top = qs("#cmpTop");
    const handle = qs("#cmpHandle");
    if (!box || !top || !handle)
        return;
    let dragging = false;
    const setPos = (clientX) => {
        const rect = box.getBoundingClientRect();
        const pct = clamp(((clientX - rect.left) / rect.width) * 100, 0, 100);
        top.style.clipPath = `inset(0 0 0 ${pct}%)`;
        handle.style.left = `${pct}%`;
        handle.setAttribute("aria-valuenow", String(Math.round(pct)));
    };
    box.addEventListener("mousedown", (e) => {
        dragging = true;
        setPos(e.clientX);
        e.preventDefault();
    });
    window.addEventListener("mousemove", (e) => {
        if (dragging)
            setPos(e.clientX);
    });
    window.addEventListener("mouseup", () => {
        dragging = false;
    });
    box.addEventListener("touchstart", (e) => {
        dragging = true;
        const t = e.touches[0];
        if (t)
            setPos(t.clientX);
    }, { passive: true });
    box.addEventListener("touchmove", (e) => {
        const t = e.touches[0];
        if (dragging && t)
            setPos(t.clientX);
    }, { passive: true });
    box.addEventListener("touchend", () => {
        dragging = false;
    });
    handle.addEventListener("keydown", (e) => {
        var _a;
        const current = Number((_a = handle.getAttribute("aria-valuenow")) !== null && _a !== void 0 ? _a : "50");
        let next = current;
        if (e.key === "ArrowLeft")
            next = current - 5;
        if (e.key === "ArrowRight")
            next = current + 5;
        if (next !== current) {
            const rect = box.getBoundingClientRect();
            setPos(rect.left + (clamp(next, 0, 100) / 100) * rect.width);
            e.preventDefault();
        }
    });
}
function initFaces() {
    const grid = qs("#facesGrid");
    if (!grid)
        return;
    heroCards.forEach((h) => {
        const card = el("article", "face reveal");
        const portrait = el("div", "portrait");
        const img = document.createElement("img");
        img.src = h.photo;
        img.alt = h.name;
        img.loading = "lazy";
        img.dataset.lightbox = `${h.name} — ${h.role}`;
        portrait.appendChild(img);
        const body = el("div", "body");
        body.appendChild(el("span", "role", h.role));
        body.appendChild(el("h4", undefined, h.name));
        body.appendChild(el("p", undefined, h.story));
        const doc = el("button", "doc-btn");
        doc.type = "button";
        doc.dataset.lightbox = h.document.caption;
        doc.dataset.src = h.document.src;
        const thumb = document.createElement("img");
        thumb.src = h.document.src;
        thumb.alt = "";
        thumb.loading = "lazy";
        thumb.style.pointerEvents = "none";
        doc.appendChild(thumb);
        doc.appendChild(el("span", undefined, `📄 ${h.document.caption}`));
        body.appendChild(doc);
        card.append(portrait, body);
        grid.appendChild(card);
    });
}
function init() {
    initFaces();
    initTimeline();
    initMap();
    initReveal();
    initCounters();
    initParallax();
    initNavHighlight();
    initSmoothButtons();
    initAudio();
    initTeletype();
    initLightbox();
    initCompare();
}
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
}
else {
    init();
}
