function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function createLog(el) {
  return {
    clear() {
      el.replaceChildren();
    },
    line(text, kind) {
      const div = document.createElement("div");
      div.className = "log-line" + (kind ? " " + kind : "");
      const time = document.createElement("span");
      time.className = "log-time";
      const now = new Date();
      time.textContent = [now.getHours(), now.getMinutes(), now.getSeconds()]
        .map((n) => String(n).padStart(2, "0"))
        .join(":");
      const msg = document.createElement("span");
      msg.textContent = text;
      div.append(time, msg);
      el.append(div);
      el.scrollTop = el.scrollHeight;
    },
  };
}

function flash(el) {
  if (!el) return;
  el.classList.remove("flash");
  void el.offsetWidth;
  el.classList.add("flash");
}

const DONE_KEY = "frontend-skill-done";

function loadDone() {
  try {
    const raw = JSON.parse(localStorage.getItem(DONE_KEY) || "[]");
    return new Set(Array.isArray(raw) ? raw : []);
  } catch {
    return new Set();
  }
}

function saveDone(set) {
  try {
    localStorage.setItem(DONE_KEY, JSON.stringify([...set]));
  } catch {
    /* ブラウザが保存を拒否しても、本文は読める */
  }
}

function mountProgress() {
  const bar = document.querySelector(".done-bar");
  if (!bar) return;
  const id = bar.dataset.chapter;
  const btn = bar.querySelector("button");
  const state = bar.querySelector(".done-state");
  const done = loadDone();
  const paint = () => {
    const on = done.has(id);
    btn.textContent = on ? "理解した印を外す" : "この章を理解したとして印をつける";
    state.textContent = on ? "印をつけました。ホームのカードに出ます。" : "";
  };
  paint();
  btn.addEventListener("click", () => {
    if (done.has(id)) done.delete(id);
    else done.add(id);
    saveDone(done);
    paint();
  });
}

function renderHomeProgress() {
  const done = loadDone();
  document.querySelectorAll("[data-progress]").forEach((el) => {
    el.hidden = !done.has(el.dataset.progress);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  mountProgress();
  renderHomeProgress();
});
