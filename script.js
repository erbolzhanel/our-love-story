// ОСЫ ЖЕРГЕ ӨЗДЕРІҢ ҮШІН МАҢЫЗДЫ КҮНДІ ЕНГІЗІҢДЕР: ЖЫЛ-АЙ-КҮН
const importantDate = ""; // Мысалы: "2026-05-14"

const counter = document.getElementById("counter");
if (importantDate) {
  const start = new Date(importantDate + "T00:00:00");
  const today = new Date();
  const days = Math.floor((today - start) / 86400000);
  counter.textContent = days >= 0 ? `${days} күн бірге` : "Бұл күн әлі келген жоқ";
} else {
  counter.textContent = "Біздің ерекше күніміз";
}
