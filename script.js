const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const backTop = document.getElementById("backTop");
const quickExit = document.getElementById("quickExit");
const heroDate = document.getElementById("heroDate");
const heroTime = document.getElementById("heroTime");
const heroTherapist = document.getElementById("heroTherapist");
const heroContact = document.getElementById("heroContact");
const copyToForm = document.getElementById("copyToForm");

const formTherapist = document.getElementById("formTherapist");
const formDate = document.getElementById("formDate");
const formTime = document.getElementById("formTime");
const formContact = document.getElementById("formContact");
const appointmentForm = document.getElementById("appointmentForm");

const calendarDays = document.getElementById("calendarDays");
const calendarTitle = document.getElementById("calendarTitle");
const prevMonth = document.getElementById("prevMonth");
const nextMonth = document.getElementById("nextMonth");
const selectedDateTitle = document.getElementById("selectedDateTitle");
const slotHint = document.getElementById("slotHint");
const timeSlots = document.getElementById("timeSlots");

const articleModal = document.getElementById("articleModal");
const modalClose = document.getElementById("modalClose");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const toast = document.getElementById("toast");

const monthNames = ["1 月", "2 月", "3 月", "4 月", "5 月", "6 月", "7 月", "8 月", "9 月", "10 月", "11 月", "12 月"];
let currentMonth = new Date(2026, 5, 1);
let selectedDate = "";

const schedule = {
  1: ["13:00", "14:00", "15:00", "19:00", "20:00"],
  2: ["14:00", "15:00", "16:00"],
  3: ["13:00", "14:00", "15:00", "19:00", "20:00"],
  4: ["14:00", "15:00", "16:00"],
  5: ["13:00", "14:00", "15:00", "19:00", "20:00"],
  6: ["10:00", "11:00", "14:00", "15:00", "16:00"],
  0: []
};

function pad(n) {
  return String(n).padStart(2, "0");
}

function toDateValue(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function getStatus(date) {
  const day = date.getDay();
  const n = date.getDate();

  if (day === 0) return "rest";
  if ([5, 12, 19, 26].includes(n)) return "full";
  if ([3, 10, 17, 24].includes(n)) return "few";
  return "open";
}

function getStatusText(status) {
  if (status === "rest") return "休診";
  if (status === "full") return "額滿";
  if (status === "few") return "剩 1 位";
  return "可約";
}

function availableSlots(dateValue) {
  const date = new Date(dateValue + "T00:00:00");
  const status = getStatus(date);

  if (status === "rest" || status === "full") return [];

  let slots = [...schedule[date.getDay()]];

  if (status === "few") return slots.slice(0, 1);

  if ([8, 15, 22, 29].includes(date.getDate())) {
    return slots.filter(t => t !== "14:00");
  }

  return slots;
}

function updateHeroTimes() {
  const dateValue = heroDate.value;
  heroTime.innerHTML = "";

  if (!dateValue) {
    heroTime.innerHTML = "<option>請先選擇日期</option>";
    return;
  }

  const slots = availableSlots(dateValue);

  if (slots.length === 0) {
    heroTime.innerHTML = "<option>此日暫無可約時段</option>";
    return;
  }

  slots.forEach(slot => {
    const option = document.createElement("option");
    option.textContent = slot;
    heroTime.appendChild(option);
  });
}

function renderCalendar() {
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const first = new Date(year, month, 1);
  const startDay = first.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  calendarTitle.textContent = `${year} 年 ${monthNames[month]}`;
  calendarDays.innerHTML = "";

  for (let i = 0; i < startDay; i++) {
    const empty = document.createElement("div");
    empty.className = "day empty";
    calendarDays.appendChild(empty);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const value = toDateValue(date);
    const status = getStatus(date);

    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = `day ${status === "rest" || status === "full" ? "disabled" : ""}`;
    if (selectedDate === value) cell.classList.add("selected");

    cell.innerHTML = `
      <span class="day-num">${day}</span>
      <span class="badge ${status}">${getStatusText(status)}</span>
    `;

    cell.addEventListener("click", () => {
      if (status === "rest" || status === "full") {
        showToast("此日期暫不可預約", status === "rest" ? "當日為休診日。" : "當日預約已額滿。");
        return;
      }

      selectedDate = value;
      heroDate.value = value;
      formDate.value = value;
      updateHeroTimes();
      renderCalendar();
      renderSlots(value);
    });

    calendarDays.appendChild(cell);
  }
}

function renderSlots(dateValue) {
  const slots = availableSlots(dateValue);
  const date = new Date(dateValue + "T00:00:00");
  selectedDateTitle.textContent = `${date.getFullYear()} / ${date.getMonth() + 1} / ${date.getDate()} 可預約時段`;
  slotHint.textContent = slots.length ? "點選時段後，會自動帶入正式預約表單。" : "此日暫無可約時段。";
  timeSlots.innerHTML = "";

  slots.forEach(slot => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "slot";
    btn.textContent = slot;
    btn.addEventListener("click", () => {
      document.querySelectorAll(".slot").forEach(s => s.classList.remove("active"));
      btn.classList.add("active");
      heroDate.value = dateValue;
      formDate.value = dateValue;
      updateHeroTimes();
      heroTime.value = slot;
      formTime.value = slot;
      showToast("已選擇時段", `${dateValue} ${slot} 已帶入預約表單。`);
      document.getElementById("appointment").scrollIntoView({ behavior: "smooth" });
    });
    timeSlots.appendChild(btn);
  });

  if (!slots.length) {
    timeSlots.innerHTML = '<button class="slot locked" type="button">暫無可約</button>';
  }
}

function showToast(title, message) {
  toast.querySelector("strong").textContent = title;
  toast.querySelector("span").textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3800);
}

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  document.body.classList.toggle("menu-open");
});

navLinks.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    document.body.classList.remove("menu-open");
  });
});

window.addEventListener("scroll", () => {
  backTop.classList.toggle("show", window.scrollY > 520);
});

backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

quickExit.addEventListener("click", () => {
  appointmentForm.reset();
  window.location.replace("https://www.google.com");
});

heroDate.addEventListener("change", updateHeroTimes);

copyToForm.addEventListener("click", () => {
  formTherapist.value = heroTherapist.value;
  formDate.value = heroDate.value;
  formTime.value = heroTime.value;
  formContact.value = heroContact.value;

  if (!heroDate.value || heroTime.value.includes("請先") || heroTime.value.includes("暫無")) {
    showToast("請先選擇日期與時段", "選好後可以一鍵帶入正式表單。");
    return;
  }

  document.getElementById("appointment").scrollIntoView({ behavior: "smooth" });
  showToast("已帶入正式表單", "請補上稱呼與聯絡資訊後送出。");
});

appointmentForm.addEventListener("submit", e => {
  e.preventDefault();
  const name = appointmentForm.elements.name.value.trim();
  if (!name) {
    showToast("請填寫稱呼", "可使用匿名化名，不需要填寫真名。");
    return;
  }

  showToast("預約申請已送出", "我們會依照你的隱私設定，在一個工作日內低調與你聯繫。");
  appointmentForm.reset();
});

prevMonth.addEventListener("click", () => {
  currentMonth.setMonth(currentMonth.getMonth() - 1);
  renderCalendar();
});

nextMonth.addEventListener("click", () => {
  currentMonth.setMonth(currentMonth.getMonth() + 1);
  renderCalendar();
});

const articles = {
  freeze: {
    tag: "創傷復原與生理機制",
    title: "理解創傷後的「凍結與抽離」反應",
    body: `面對侵害事件，許多人會自責：「當時為什麼無法反抗？」

但在極端恐懼下，身體可能會自動啟動凍結反應。這不是懦弱，也不是你做錯了什麼，而是神經系統在過度威脅中試圖保護自己的方式。

復原不是逼自己忘記，而是慢慢重新感覺：現在的我，是安全的。`
  },
  boundary: {
    tag: "安心界線與主權",
    title: "如何對不舒服的觸碰說不？",
    body: `身體主權的意思是：你的身體屬於你，你有權決定什麼時候靠近、什麼時候暫停，以及什麼樣的互動讓你感到安全。

你可以從很小的句子開始練習，例如：「我現在需要慢一點」、「這樣我不太舒服」、「可以先停一下嗎？」`
  },
  self: {
    tag: "自我陪伴",
    title: "如何陪伴受傷的自己",
    body: `創傷復原最需要的，往往不是更嚴厲的自我檢討，而是一點點溫柔的理解。

你可以先從一句話開始：「我已經很努力活到現在了。」

這不是逃避，而是重新把自己從責備裡接回來。`
  }
};

document.querySelectorAll("[data-article]").forEach(btn => {
  btn.addEventListener("click", () => {
    const article = articles[btn.dataset.article];
    modalTag.textContent = article.tag;
    modalTitle.textContent = article.title;
    modalBody.textContent = article.body;
    articleModal.classList.add("show");
  });
});

modalClose.addEventListener("click", () => articleModal.classList.remove("show"));
articleModal.addEventListener("click", e => {
  if (e.target === articleModal) articleModal.classList.remove("show");
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") articleModal.classList.remove("show");
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

(function init() {
  const today = new Date();
  const defaultDate = new Date(2026, 5, 12);
  heroDate.value = toDateValue(defaultDate);
  formDate.value = toDateValue(defaultDate);
  updateHeroTimes();
  renderCalendar();
})();
