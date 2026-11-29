// ========================================
// СОСТОЯНИЕ ИВЕНТА
// меняется вручную перед каждым этапом
// ========================================

const EVENT_STATE = "before-day-3";

/*
Варианты:

date-tba
before-day-1
day-1-live
before-day-2
day-2-live
before-day-3
day-3-live
finished

*/


// ========================================
// ДАТЫ ЭТАПОВ
// ========================================

// Время этапов указано по Москве (UTC+3).
const EVENT_DATES = {

  day1: new Date("2026-11-27T17:30:00+03:00"),

  day2: new Date("2026-11-28T17:00:00+03:00"),

  day3: new Date("2026-11-29T17:30:00+03:00")

};


// Сколько часов длится стрим
const STAGE_DURATION_HOURS = 6;

const $ = (id) => document.getElementById(id);

function pad(value) {

  if (value === "--") {
    return "--";
  }
  return String(value).padStart(2, "0");
}

const countdownFields = ["days", "hours", "minutes"].map($);
let countdownTimer = null;
let countdownVisibilityHandler = null;

function setTime(days, hours, minutes) {
  [days, hours, minutes].forEach((value, index) => {
    const field = countdownFields[index];
    const next = pad(value);
    if (field.textContent !== next) field.textContent = next;
  });
}

function setPlaceButton(text, link = "https://www.twitch.tv/krusheri") {
  const button = document.querySelector(".place-button");

  if (!button) return;

  button.textContent = text;
  button.href = link;
}


function showWaiting(title, status, targetDate, onComplete = null) {

  $("countdownTitle").textContent = title;

  $("countdownNote").textContent = "";

  $("countdownStatus").innerHTML = `
    <span class="status-dot"></span>
    ${status}
  `;


  startCountdown(targetDate, onComplete);
}

function startCountdown(targetDate, onComplete = null) {
  const minuteMs = 60_000;
  let completed = false;
  clearTimeout(countdownTimer);
  if (countdownVisibilityHandler) document.removeEventListener("visibilitychange", countdownVisibilityHandler);

  function tick() {
    clearTimeout(countdownTimer);
    const remaining = targetDate - Date.now();
    const totalMinutes = Math.max(0, Math.ceil(remaining / minuteMs));
    setTime(
      Math.floor(totalMinutes / 1440),
      Math.floor(totalMinutes / 60) % 24,
      totalMinutes % 60
    );
    if (remaining > 0) {
      countdownTimer = setTimeout(tick, remaining % minuteMs || minuteMs);
    } else if (!completed) {
      completed = true;
      document.removeEventListener("visibilitychange", countdownVisibilityHandler);
      countdownVisibilityHandler = null;
      if (typeof onComplete === "function") onComplete();
    }
  }

  countdownVisibilityHandler = () => { if (!document.hidden) tick(); };
  document.addEventListener("visibilitychange", countdownVisibilityHandler);
  tick();
}

function showActiveStage(stage) {
  setTime(stage.day, EVENT_DAYS.length, 0);

  $("countdownTitle").textContent =
    `ДЕНЬ ${pad(stage.day)} / ${pad(EVENT_DAYS.length)}`;

  $("countdownNote").textContent = stage.title;

  $("countdownStatus").innerHTML = `
    <span class="status-dot"></span>
    ЭТАП ${pad(stage.day)} АКТИВЕН
  `;
}

function showFinished() {
  setTime(0, 0, 0);

  $("countdownTitle").textContent = "ЭКСПЕРИМЕНТ ЗАВЕРШЁН";

  $("countdownNote").textContent =
    "Финальный протокол сформирован";

  $("countdownStatus").innerHTML = `
    <span class="status-dot"></span>
    ОБРАБОТКА РЕЗУЛЬТАТОВ ЗАВЕРШЕНА
  `;
}

function initializeCountdown() {


  switch(EVENT_STATE) {

    case "date-tba":
  
      setTime("--", "--", "--");
    
      $("countdownTitle").textContent =
        "ДАТА НЕ ОПРЕДЕЛЕНА";
    
    
      $("countdownNote").textContent =
        "Следите за обновлениями";
    
    
      $("countdownStatus").innerHTML = `
        <span class="status-dot"></span>
        ДАТА ЭКСПЕРИМЕНТА УТОЧНЯЕТСЯ
      `;
    
    
      setPlaceButton(
        "ПЕРЕЙТИ НА КАНАЛ →"
      );
    
    
      break;
      
    case "before-day-1":

      showWaiting(
        "ДО НАЧАЛА ЭКСПЕРИМЕНТА",
        "СИСТЕМА В РЕЖИМЕ ОЖИДАНИЯ",
        EVENT_DATES.day1
      );

      setPlaceButton(
        "ПЕРЕЙТИ НА КАНАЛ →"
      );

      break;



    case "day-1-live":

      setTime(0,0,0);

      $("countdownTitle").textContent =
        "ПЕРВЫЙ ЭТАП / LIVE";


      $("countdownNote").textContent =
        "Эксперимент начался";


      $("countdownStatus").innerHTML = `
        <span class="status-dot"></span>
        ЭТАП 01 ИДЁТ
      `;


      setPlaceButton(
        "СМОТРЕТЬ СТРИМ →"
      );

      break;



    case "before-day-2":

      showWaiting(
        "ДО ВТОРОГО ЭТАПА",
        "ОЖИДАНИЕ СЛЕДУЮЩЕГО ЭТАПА",
        EVENT_DATES.day2
      );

      setPlaceButton(
        "ПЕРЕЙТИ НА КАНАЛ →"
      );

      break;



    case "day-2-live":

      setTime(0,0,0);

      $("countdownTitle").textContent =
        "ВТОРОЙ ЭТАП / LIVE";


      $("countdownNote").textContent =
        "Новое испытание началось";


      $("countdownStatus").innerHTML = `
        <span class="status-dot"></span>
        ЭТАП 02 ИДЁТ
      `;

      setPlaceButton(
        "СМОТРЕТЬ СТРИМ →"
      );

      break;



    case "before-day-3":

      showWaiting(
        "ДО ФИНАЛЬНОГО ЭТАПА",
        "ОЖИДАНИЕ ФИНАЛА",
        EVENT_DATES.day3,
        () => playFinalFireworks(EVENT_DATES.day3)
      );

      setPlaceButton(
        "ПЕРЕЙТИ НА КАНАЛ →"
      );

      break;



    case "day-3-live":

      setTime(0,0,0);

      $("countdownTitle").textContent =
        "ФИНАЛ / LIVE";


      $("countdownNote").textContent =
        "Последний этап эксперимента";


      $("countdownStatus").innerHTML = `
        <span class="status-dot"></span>
        ФИНАЛЬНЫЙ ЭТАП ИДЁТ
      `;


      setPlaceButton(
        "СМОТРЕТЬ ФИНАЛ →"
      );

      break;



    case "finished":

      setTime(0,0,0);


      $("countdownTitle").textContent =
        "ЭКСПЕРИМЕНТ ЗАВЕРШЁН";


      $("countdownNote").textContent =
        "Финальный протокол сформирован";


      $("countdownStatus").innerHTML = `
        <span class="status-dot"></span>
        РЕЗУЛЬТАТЫ ОПУБЛИКОВАНЫ
      `;


      setPlaceButton(
        "ПОСМОТРЕТЬ РЕЗУЛЬТАТЫ →",
        "results.html"
      );

      break;

  }

}

// Один короткий фейерверк на старте финального дня.
let finalFireworksStarted = false;
let finalFireworksPending = false;

function playFinalFireworks(targetDate = EVENT_DATES.day3) {
  const deadline = Number(targetDate);
  const elapsed = Date.now() - deadline;
  const celebrationWindow = 90_000;
  if (!Number.isFinite(deadline) || elapsed < 0 || elapsed > celebrationWindow) return;
  if (finalFireworksStarted || finalFireworksPending) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const storageKey = `idealbro-final-fireworks:${deadline}`;
  try {
    if (sessionStorage.getItem(storageKey) === "played") return;
  } catch (_) {
    // Если сохранение недоступно, достаточно защиты в пределах страницы.
  }

  if (document.hidden) {
    finalFireworksPending = true;
    const expire = setTimeout(clearPending, Math.max(0, celebrationWindow - elapsed));
    function clearPending() {
      clearTimeout(expire);
      document.removeEventListener("visibilitychange", resume);
      finalFireworksPending = false;
    }
    function resume() {
      if (document.hidden) return;
      clearPending();
      playFinalFireworks(targetDate);
    }
    document.addEventListener("visibilitychange", resume);
    return;
  }

  const canvas = document.createElement("canvas");
  canvas.className = "final-fireworks";
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, {
    position: "fixed", inset: "0", width: "100%", height: "100%",
    pointerEvents: "none", zIndex: "9999"
  });
  const context = canvas.getContext("2d");
  if (!context) return;
  finalFireworksStarted = true;
  try { sessionStorage.setItem(storageKey, "played"); } catch (_) {}
  document.body.appendChild(canvas);

  const colors = ["#ffc160", "#f6ead0", "#dc995e", "#afc494", "#dfa096"];
  const launches = [0, 420, 950, 1500, 2100, 2800, 3450];
  let width = 0, height = 0, stopped = false, frame = 0;
  let started = null, previous = null, nextLaunch = 0;
  const rockets = [], sparks = [];

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    // Ограничение разрешения и количества частиц для больших экранов.
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(3_000_000 / Math.max(1, width * height)));
    canvas.width = Math.max(1, Math.round(width * ratio));
    canvas.height = Math.max(1, Math.round(height * ratio));
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function launch() {
    const x = width * (0.12 + Math.random() * 0.76);
    rockets.push({
      x, startX: x + (Math.random() - 0.5) * width * 0.12,
      startY: height + 12, endY: height * (0.14 + Math.random() * 0.4),
      age: 0, duration: 0.65 + Math.random() * 0.35,
      color: colors[nextLaunch % colors.length], trail: []
    });
  }

  function burst(rocket) {
    const count = width < 600 ? 28 : 42;
    const speed = Math.min(width, height) * 0.3;
    for (let index = 0; index < count; index++) {
      const angle = Math.PI * 2 * index / count + Math.random() * 0.07;
      const velocity = speed * (0.45 + Math.random() * 0.55);
      sparks.push({
        x: rocket.x, y: rocket.endY,
        vx: Math.cos(angle) * velocity, vy: Math.sin(angle) * velocity,
        age: 0, life: 1.1 + Math.random() * 0.9,
        radius: 1 + Math.random() * 1.1,
        color: Math.random() < 0.25 ? "#f6ead0" : rocket.color, trail: []
      });
    }
  }

  function drawTrail(points, color, alpha, lineWidth) {
    if (points.length < 2) return;
    context.globalAlpha = alpha;
    context.strokeStyle = color;
    context.lineWidth = lineWidth;
    context.beginPath();
    context.moveTo(points[0].x, points[0].y);
    for (let index = 1; index < points.length; index++) context.lineTo(points[index].x, points[index].y);
    context.stroke();
  }

  function cleanup() {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(frame);
    clearTimeout(cleanupTimer);
    window.removeEventListener("resize", resize);
    document.removeEventListener("visibilitychange", stopWhenHidden);
    canvas.remove();
    rockets.length = 0;
    sparks.length = 0;
  }

  function stopWhenHidden() { if (document.hidden) cleanup(); }

  function animate(now) {
    if (stopped) return;
    if (started === null) started = previous = now;
    const elapsed = now - started;
    const delta = Math.min((now - previous) / 1000, 0.05);
    previous = now;
    context.clearRect(0, 0, width, height);
    context.globalCompositeOperation = "lighter";
    context.lineCap = "round";

    if (nextLaunch < launches.length && elapsed >= launches[nextLaunch]) {
      launch();
      nextLaunch++;
    }

    for (let index = rockets.length - 1; index >= 0; index--) {
      const rocket = rockets[index];
      rocket.age += delta;
      const progress = Math.min(1, rocket.age / rocket.duration);
      const eased = 1 - Math.pow(1 - progress, 1.7);
      const x = rocket.startX + (rocket.x - rocket.startX) * progress;
      const y = rocket.startY + (rocket.endY - rocket.startY) * eased;
      rocket.trail.push({ x, y });
      if (rocket.trail.length > 7) rocket.trail.shift();
      drawTrail(rocket.trail, rocket.color, 0.65, 1.5);
      context.globalAlpha = 0.9;
      context.fillStyle = "#f6ead0";
      context.beginPath(); context.arc(x, y, 2, 0, Math.PI * 2); context.fill();
      if (progress === 1) { burst(rocket); rockets.splice(index, 1); }
    }

    for (let index = sparks.length - 1; index >= 0; index--) {
      const spark = sparks[index];
      spark.age += delta;
      if (spark.age >= spark.life) { sparks.splice(index, 1); continue; }
      const drag = Math.pow(0.32, delta);
      spark.vx *= drag;
      spark.vy = spark.vy * drag + 90 * delta;
      spark.x += spark.vx * delta;
      spark.y += spark.vy * delta;
      spark.trail.push({ x: spark.x, y: spark.y });
      if (spark.trail.length > 5) spark.trail.shift();
      const alpha = Math.pow(1 - spark.age / spark.life, 1.3);
      drawTrail(spark.trail, spark.color, alpha * 0.45, spark.radius * 0.8);
      context.globalAlpha = alpha;
      context.fillStyle = spark.color;
      context.beginPath(); context.arc(spark.x, spark.y, spark.radius, 0, Math.PI * 2); context.fill();
    }
    context.globalAlpha = 1;
    context.globalCompositeOperation = "source-over";
    if (nextLaunch === launches.length && !rockets.length && !sparks.length) cleanup();
    else frame = requestAnimationFrame(animate);
  }

  resize();
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", stopWhenHidden);
  const cleanupTimer = setTimeout(cleanup, 8000);
  frame = requestAnimationFrame(animate);
}

initializeCountdown();
