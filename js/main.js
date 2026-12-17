/* ============================================================
 * 蛋宝宝 eggbabe 官网 · 交互逻辑
 * 轮播 / 导航 / 滚动显现 / 模拟破壳 / FAQ
 * ============================================================ */
(function () {
  "use strict";

  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 顶部导航：滚动隐藏 / 显现 + 当前段落高亮 ---------- */
  var header = document.getElementById("siteHeader");
  var hero = document.getElementById("hero");
  var ticking = false;

  function onScroll() {
    var y = window.scrollY;
    /* 滑出主视觉后，透明导航浮现白色底色；导航始终常驻顶部 */
    var heroBottom = hero.offsetTop + hero.offsetHeight;
    header.classList.toggle("is-solid", y > heroBottom - 140);
    ticking = false;
  }
  onScroll();
  window.addEventListener("scroll", function () {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });

  /* 当前段落高亮 */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".site-nav .nav-link"));
  var sectionMap = navLinks.map(function (a) {
    return { link: a, target: document.querySelector(a.getAttribute("href")) };
  }).filter(function (x) { return x.target; });

  if ("IntersectionObserver" in window && sectionMap.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          navLinks.forEach(function (a) { a.classList.remove("is-active"); });
          var hit = sectionMap.find(function (x) { return x.target === en.target; });
          if (hit) hit.link.classList.add("is-active");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sectionMap.forEach(function (x) { navObserver.observe(x.target); });
  }

  /* 移动端菜单 */
  var navToggle = document.getElementById("navToggle");
  var siteNav = document.getElementById("siteNav");
  navToggle.addEventListener("click", function () {
    var open = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
  });
  siteNav.addEventListener("click", function (e) {
    if (e.target.closest("a")) {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  /* 锚点平滑滚动（带头部高度偏移） */
  function bindAnchor(a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id.length < 2) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: REDUCED ? "auto" : "smooth" });
        return;
      }
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      var top = el.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: top, behavior: REDUCED ? "auto" : "smooth" });
    });
  }
  document.querySelectorAll('a[href^="#"]').forEach(bindAnchor);

  /* ---------- 主视觉轮播 ---------- */
  var slides = Array.prototype.slice.call(document.querySelectorAll(".hero-slide"));
  var dotsBox = document.getElementById("heroDots");
  var current = 0;
  var timer = null;

  slides.forEach(function (_, i) {
    var dot = document.createElement("button");
    dot.className = "hero-dot" + (i === 0 ? " is-active" : "");
    dot.setAttribute("aria-label", "切换到第 " + (i + 1) + " 张主视觉");
    dot.addEventListener("click", function () { goTo(i); restart(); });
    dotsBox.appendChild(dot);
  });
  var dots = Array.prototype.slice.call(dotsBox.children);

  function goTo(n) {
    var prev = current;
    current = (n + slides.length) % slides.length;
    if (prev === current) return;
    slides[prev].classList.remove("is-active");
    slides[prev].classList.add("is-exit");
    setTimeout(function () { slides[prev].classList.remove("is-exit"); }, 850);
    slides[current].classList.add("is-active");
    dots.forEach(function (d, i) { d.classList.toggle("is-active", i === current); });
  }
  function restart() {
    if (timer) clearInterval(timer);
    if (!REDUCED) timer = setInterval(function () { goTo(current + 1); }, 5000);
  }
  document.getElementById("heroPrev").addEventListener("click", function () { goTo(current - 1); restart(); });
  document.getElementById("heroNext").addEventListener("click", function () { goTo(current + 1); restart(); });
  restart();

  /* ---------- 滚动显现 ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && !REDUCED) {
    /* 同组元素错峰显现 */
    var groups = {};
    reveals.forEach(function (el) {
      var key = el.parentElement;
      groups[key] = groups[key] || 0;
      el.style.setProperty("--d", (groups[key]++ % 4) * 0.12 + "s");
    });
    var revObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.remove("is-pending");
          revObserver.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    reveals.forEach(function (el) {
      revObserver.observe(el);
      el.classList.add("is-pending");
    });
  }

  /* ---------- FAQ 手风琴 ---------- */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var btn = item.querySelector(".faq-q");
    var answer = item.querySelector(".faq-a");
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "false";
      item.classList.add("is-animated");
      btn.setAttribute("aria-expanded", String(open));
      answer.inert = !open;
    });
    btn.setAttribute("aria-expanded", "false");
    answer.inert = true;
    btn.disabled = false;
  });

  /* ---------- 模拟破壳 ---------- */
  var hatchBtn = document.getElementById("hatchBtn");
  var hatchAgain = document.getElementById("hatchAgain");
  var hatchResult = document.getElementById("hatchResult");
  var eggSvg = document.getElementById("eggSvg");
  var hatchHint = document.getElementById("hatchHint");
  var preference = document.getElementById("preference");
  var dialogue = document.getElementById("dialogue");
  var sealLine = document.getElementById("sealLine");
  var hatching = false;

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function animateDims() {
    var dims = document.querySelectorAll("#dims .dim");
    dims.forEach(function (dim, i) {
      var val = Math.floor(Math.random() * 101); /* 0–100 */
      var bar = dim.querySelector(".dim-bar");
      var num = dim.querySelector(".dim-val");
      bar.style.width = "0%";
      num.textContent = "0";
      setTimeout(function () {
        bar.style.width = val + "%";
        var t0 = null;
        var DUR = REDUCED ? 1 : 900;
        function step(ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / DUR, 1);
          num.textContent = String(Math.round(val * p));
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      }, REDUCED ? 0 : i * 120);
    });
  }

  function doHatch() {
    if (hatching) return;
    hatching = true;
    hatchBtn.disabled = hatchAgain.disabled = true;
    preference.classList.remove("is-shown");
    dialogue.classList.remove("is-shown");
    sealLine.classList.remove("is-shown");
    sealLine.textContent = "";

    /* 蛋壳摇晃 -> 沿锯齿裂纹破开，上半弹开，下半淡出，彩色小点迸出 */
    eggSvg.classList.remove("is-wobbling", "is-hatched");
    void eggSvg.offsetWidth;
    eggSvg.classList.add("is-wobbling");
    hatchHint.textContent = "破壳中……";

    setTimeout(function () {
      eggSvg.classList.remove("is-wobbling");
      eggSvg.classList.add("is-hatched");
    }, REDUCED ? 50 : 950);

    var delay = REDUCED ? 50 : 1500;
    setTimeout(function () {
      hatchResult.hidden = false;
      animateDims();

      /* 偏好：饮品 · 香味 · 物品 随机组合 */
      preference.innerHTML =
        "<span>" + pick(window.EGG_DRINKS) + "</span><span class=\"pref-sep\">·</span>" +
        "<span>" + pick(window.EGG_SCENTS) + "</span><span class=\"pref-sep\">·</span>" +
        "<span>" + pick(window.EGG_ITEMS) + "</span>";

      document.getElementById("dialogueName").textContent = pick(window.EGG_NAMES);
      document.getElementById("dialogueText").textContent = pick(window.EGG_QUOTES);

      setTimeout(function () { preference.classList.add("is-shown"); }, REDUCED ? 0 : 900);
      setTimeout(function () { dialogue.classList.add("is-shown"); }, REDUCED ? 0 : 1400);

      setTimeout(function () {
        sealLine.innerHTML = '模拟结果仅供体验。<a class="text-link" href="#adoption">查看价格与购买方式</a>';
        bindAnchor(sealLine.querySelector("a"));
        sealLine.classList.add("is-shown");
        hatchHint.textContent = "模拟破壳完成。";
        setTimeout(function () {
          eggSvg.classList.remove("is-hatched");
          hatching = false;
          hatchBtn.disabled = hatchAgain.disabled = false;
        }, REDUCED ? 0 : 1200);
      }, REDUCED ? 0 : 1800);
      hatchResult.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "nearest" });
    }, delay);
  }

  hatchBtn.addEventListener("click", doHatch);
  hatchAgain.addEventListener("click", doHatch);

})();
