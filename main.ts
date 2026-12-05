interface MapPoint {
  id: string;
  title: string;
  tag: string;
  x: number;
  y: number;
  description: string;
  photos: string[];
}

interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  summary: string;
  details: string[];
  images: { src: string; caption: string }[];
  video?: string;
}

interface HeroCard {
  id: string;
  name: string;
  role: string;
  story: string;
  photo: string;
  document: { src: string; caption: string };
}

const mapPoints: MapPoint[] = [
  {
    id: "mayakovskaya",
    title: "Станция метро «Маяковская»",
    tag: "Подземный командный пункт",
    x: 215,
    y: 190,
    description:
      "Одна из самых глубоких станций столичного метро стала подземным командным пунктом ПВО, местом работы госпиталя и укрытием для горожан. 6 ноября 1941 года здесь прошло торжественное заседание Моссовета, посвящённое годовщине Октября: оно транслировалось по радио на всю страну.",
    photos: ["metro.jpg", "metro1.jpg", "metro2.jpg"]
  },
  {
    id: "kremlin",
    title: "Московский Кремль",
    tag: "Операция «Маскировка»",
    x: 300,
    y: 270,
    description:
      "Главная крепость страны исчезала с вражеских карт. Стены Кремля раскрасили под кровли и фасады жилых домов, купола соборов закрасили, золото скрыли чехлами, а рубиновые звёзды закрыли брезентом. Перед парадом 7 ноября звёзды расчехлили и вновь зажгли.",
    photos: ["kreml.webp"]
  },
  {
    id: "factories",
    title: "Оборонные заводы (ЗИС и др.)",
    tag: "Тыл как арсенал",
    x: 400,
    y: 400,
    description:
      "Осенью 1941 года часть оборудования эвакуировали на восток, а в оставшихся цехах не прекращали выпуск продукции: делали автоматы ППШ, снаряды и мины, ремонтировали технику. Станки обслуживали рабочие и подростки, смены порой не заканчивались сутками.",
    photos: ["images.jpg"]
  },
  {
    id: "streets",
    title: "Улицы и рубежи обороны",
    tag: "Город-крепость",
    x: 160,
    y: 330,
    description:
      "На площадях и заставах выросли баррикады, на перекрёстках встали противотанковые ежи, а подступы к городу перекрыли рвы. Круглосуточно дежурили отряды рабочих дружин и бойцы истребительных батальонов, а москвичи выходили на строительство рубежей после смены.",
    photos: ["ethi.jpg"]
  }
];

const timelineEvents: TimelineEvent[] = [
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
      { src: "skan.jpg", caption: "Архивный документ осени 1941 года. Нажмите, чтобы увеличить." },
      { src: "ploshad.webp", caption: "Площадь прифронтовой столицы." }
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
    images: [{ src: "newspaper.jpg", caption: "Скан газеты. Нажмите, чтобы рассмотреть заголовки." }],
    video: "parad.mp4"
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
      { src: "newspaper1.jpg", caption: "Газетная полоса декабря 1941 года." },
      { src: "newspaper2.jpg", caption: "Газетные сообщения о разгроме врага под Москвой." }
    ]
  }
];

const heroCards: HeroCard[] = [
  {
    id: "p1",
    name: "Защитники московского неба",
    role: "Бойцы МПВО и ПВО",
    story:
      "Дежурили на крышах, гасили зажигательные бомбы, помогали пострадавшим. Сотни тысяч москвичей прошли через отряды самозащиты и обеспечили выживание города под бомбёжками.",
    photo: "persons.jpg",
    document: { src: "list.jpg", caption: "Наградной лист: медаль «За оборону Москвы»" }
  },
  {
    id: "p2",
    name: "Труженики заводов",
    role: "Рабочие оборонных предприятий",
    story:
      "У станков вставали женщины, старики и подростки. Они выпускали вооружение и боеприпасы, часто ночуя прямо в цехах, чтобы не потерять ни часа.",
    photo: "persons1.jpg",
    document: { src: "list2.jpg", caption: "Наградной лист: медаль «За оборону Москвы»" }
  },
  {
    id: "p3",
    name: "Строители рубежей",
    role: "Москвичи на оборонных работах",
    story:
      "Сотни тысяч горожан вручную рыли рвы и противотанковые заграждения под дождём и снегом. Эти укрепления помогли остановить врага на подступах к столице.",
    photo: "persons3.jpg",
    document: { src: "list3.jpg", caption: "Наградной лист: медаль «За оборону Москвы»" }
  }
];

const bulletinText: string =
  "СОВЕТСКОЕ ИНФОРМБЮРО\n" +
  "ВЕЧЕРНЕЕ СООБЩЕНИЕ 12 ДЕКАБРЯ 1941 Г.\n" +
  "------------------------------------\n" +
  "ПРОВАЛ НЕМЕЦКОГО ПЛАНА ОКРУЖЕНИЯ И ВЗЯТИЯ МОСКВЫ.\n\n" +
  "НА ПОДСТУПАХ К СТОЛИЦЕ НЕМЕЦКИЕ ВОЙСКА ПОТЕРПЕЛИ ПОРАЖЕНИЕ. " +
  "ПРОТИВНИК, ПОНЁСШИЙ БОЛЬШИЕ ПОТЕРИ, ОТХОДИТ, БРОСАЯ ТЕХНИКУ И ВООРУЖЕНИЕ. " +
  "КРАСНАЯ АРМИЯ ОСВОБОЖДАЕТ ГОРОДА И СЕЛА МОСКОВСКОЙ ОБЛАСТИ.\n\n" +
  "[СВОДКА ПЕРЕДАНА В ПЕРЕСКАЗЕ. ПОЛНЫЙ ТЕКСТ — В АРХИВАХ СОВИНФОРМБЮРО]\n" +
  "------------------------------------\n" +
  "КОНЕЦ ПЕРЕДАЧИ.";

function qs<T extends HTMLElement>(selector: string, root: ParentNode = document): T | null {
  return root.querySelector<T>(selector);
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function initReveal(): void {
  const items = document.querySelectorAll<HTMLElement>(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((i) => i.classList.add("in"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((item, idx) => {
    item.style.transitionDelay = `${(idx % 4) * 80}ms`;
    observer.observe(item);
  });
}

function observeNewReveals(root: ParentNode): void {
  root.querySelectorAll<HTMLElement>(".reveal").forEach((n) => n.classList.add("in"));
}

function animateCounter(node: HTMLElement): void {
  const target = Number(node.dataset.count ?? "0");
  const prefix = node.dataset.prefix ?? "";
  const suffix = node.dataset.suffix ?? "";
  const duration = 2000;
  const start = performance.now();
  const fmt = new Intl.NumberFormat("ru-RU");
  const step = (now: number): void => {
    const progress = clamp((now - start) / duration, 0, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    node.textContent = `${prefix}${fmt.format(Math.round(target * eased))}${suffix}`;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function initCounters(): void {
  const counters = document.querySelectorAll<HTMLElement>("[data-count]");
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.target instanceof HTMLElement) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach((c) => observer.observe(c));
}

function initParallax(): void {
  const giant = qs<HTMLElement>("#giantYear");
  const section = qs<HTMLElement>("#scale");
  if (!giant || !section) return;
  let ticking = false;
  const update = (): void => {
    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight;
    if (rect.bottom > 0 && rect.top < vh) {
      const progress = (vh / 2 - (rect.top + rect.height / 2)) / vh;
      giant.style.transform = `translate(-50%, calc(-50% + ${progress * 160}px)) scale(${1 + Math.abs(progress) * 0.06})`;
    }
    ticking = false;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
  update();
}

function initNavHighlight(): void {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".nav a"));
  const sections = links
    .map((l) => document.getElementById((l.getAttribute("href") ?? "").replace("#", "")))
    .filter((s): s is HTMLElement => s !== null);
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((l) =>
            l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`)
          );
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => observer.observe(s));
}

function initSmoothButtons(): void {
  document.querySelectorAll<HTMLAnchorElement>("[data-scroll]").forEach((a) => {
    a.addEventListener("click", (e: MouseEvent) => {
      const id = (a.getAttribute("href") ?? "").replace("#", "");
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

function initAudio(): void {
  const btn = qs<HTMLButtonElement>("#audioBtn");
  const audio = qs<HTMLAudioElement>("#bgAudio");
  if (!btn || !audio) return;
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
    } else {
      audio.pause();
      btn.classList.remove("playing");
      btn.setAttribute("aria-pressed", "false");
    }
  });
  audio.addEventListener("ended", () => btn.classList.remove("playing"));

  const others = document.querySelectorAll<HTMLMediaElement>("[data-exclusive], video");
  others.forEach((m) => {
    m.addEventListener("play", () => {
      if (!audio.paused) {
        audio.pause();
        btn.classList.remove("playing");
        btn.setAttribute("aria-pressed", "false");
      }
      others.forEach((o) => {
        if (o !== m && !o.paused) o.pause();
      });
    });
  });
}

function initTeletype(): void {
  const btn = qs<HTMLButtonElement>("#ttBtn");
  const body = qs<HTMLElement>("#ttBody");
  const led = qs<HTMLElement>("#ttLed");
  if (!btn || !body || !led) return;
  let timer = 0;
  btn.addEventListener("click", () => {
    window.clearTimeout(timer);
    body.textContent = "";
    body.classList.add("typing");
    led.classList.add("on");
    btn.disabled = true;
    let i = 0;
    const tick = (): void => {
      if (i < bulletinText.length) {
        body.textContent = (body.textContent ?? "") + bulletinText.charAt(i);
        i += 1;
        const ch = bulletinText.charAt(i - 1);
        const delay = ch === "\n" ? 260 : 22 + Math.random() * 40;
        timer = window.setTimeout(tick, delay);
      } else {
        body.classList.remove("typing");
        led.classList.remove("on");
        btn.disabled = false;
        btn.textContent = "Принять снова";
      }
    };
    tick();
  });
}

function openLightbox(src: string, caption: string): void {
  const box = qs<HTMLElement>("#lightbox");
  const img = qs<HTMLImageElement>("#lbImg");
  const cap = qs<HTMLElement>("#lbCap");
  if (!box || !img || !cap) return;
  img.src = src;
  img.alt = caption;
  cap.textContent = caption;
  box.hidden = false;
  requestAnimationFrame(() => box.classList.add("open"));
  document.body.style.overflow = "hidden";
  qs<HTMLButtonElement>("#lbClose")?.focus();
}

function closeLightbox(): void {
  const box = qs<HTMLElement>("#lightbox");
  if (!box || box.hidden) return;
  box.classList.remove("open");
  window.setTimeout(() => {
    box.hidden = true;
  }, 300);
  document.body.style.overflow = "";
}

function initLightbox(): void {
  document.addEventListener("click", (e: MouseEvent) => {
    const target = e.target;
    if (!(target instanceof HTMLElement)) return;
    const holder = target.closest<HTMLElement>("[data-lightbox]");
    if (holder) {
      const src = holder instanceof HTMLImageElement ? holder.currentSrc || holder.src : holder.dataset.src ?? "";
      if (src) openLightbox(src, holder.dataset.lightbox ?? "");
      return;
    }
    if (target.id === "lightbox") closeLightbox();
  });
  qs<HTMLButtonElement>("#lbClose")?.addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (e: KeyboardEvent) => {
    if (e.key === "Escape") closeLightbox();
  });
}

function initTimeline(): void {
  const tabs = qs<HTMLElement>("#tabs");
  const panel = qs<HTMLElement>("#tabPanel");
  if (!tabs || !panel) return;

  const render = (ev: TimelineEvent): void => {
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
        const bg = qs<HTMLAudioElement>("#bgAudio");
        const btn = qs<HTMLButtonElement>("#audioBtn");
        if (bg && !bg.paused) {
          bg.pause();
          btn?.classList.remove("playing");
          btn?.setAttribute("aria-pressed", "false");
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

  const buttons: HTMLButtonElement[] = [];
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
  if (first) render(first);
}

function initMap(): void {
  const layer = document.getElementById("pointsLayer");
  const dossier = qs<HTMLElement>("#dossier");
  if (!layer || !dossier) return;
  const ns = "http://www.w3.org/2000/svg";
  const groups: SVGGElement[] = [];

  const show = (p: MapPoint): void => {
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
    const activate = (): void => {
      groups.forEach((x) => x.classList.toggle("active", x === g));
      show(p);
    };
    g.addEventListener("click", activate);
    g.addEventListener("keydown", (e: KeyboardEvent) => {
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
    groups[0]?.classList.add("active");
    show(initial);
  }
}

function initCompare(): void {
  const box = qs<HTMLElement>("#compareBox");
  const top = qs<HTMLElement>("#cmpTop");
  const handle = qs<HTMLElement>("#cmpHandle");
  if (!box || !top || !handle) return;
  let dragging = false;

  const setPos = (clientX: number): void => {
    const rect = box.getBoundingClientRect();
    const pct = clamp(((clientX - rect.left) / rect.width) * 100, 0, 100);
    top.style.clipPath = `inset(0 0 0 ${pct}%)`;
    handle.style.left = `${pct}%`;
    handle.setAttribute("aria-valuenow", String(Math.round(pct)));
  };

  box.addEventListener("mousedown", (e: MouseEvent) => {
    dragging = true;
    setPos(e.clientX);
    e.preventDefault();
  });
  window.addEventListener("mousemove", (e: MouseEvent) => {
    if (dragging) setPos(e.clientX);
  });
  window.addEventListener("mouseup", () => {
    dragging = false;
  });

  box.addEventListener(
    "touchstart",
    (e: TouchEvent) => {
      dragging = true;
      const t = e.touches[0];
      if (t) setPos(t.clientX);
    },
    { passive: true }
  );
  box.addEventListener(
    "touchmove",
    (e: TouchEvent) => {
      const t = e.touches[0];
      if (dragging && t) setPos(t.clientX);
    },
    { passive: true }
  );
  box.addEventListener("touchend", () => {
    dragging = false;
  });

  handle.addEventListener("keydown", (e: KeyboardEvent) => {
    const current = Number(handle.getAttribute("aria-valuenow") ?? "50");
    let next = current;
    if (e.key === "ArrowLeft") next = current - 5;
    if (e.key === "ArrowRight") next = current + 5;
    if (next !== current) {
      const rect = box.getBoundingClientRect();
      setPos(rect.left + (clamp(next, 0, 100) / 100) * rect.width);
      e.preventDefault();
    }
  });
}

function initFaces(): void {
  const grid = qs<HTMLElement>("#facesGrid");
  if (!grid) return;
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

function init(): void {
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
} else {
  init();
}
