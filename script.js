const form = document.querySelector("#intake-form");
const status = document.querySelector("#submit-status");
const goalsError = document.querySelector("#goals-error");

form.addEventListener("change", (event) => {
  if (event.target.name === "goals") {
    goalsError.textContent = "";
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  status.textContent = "";

  if (!form.reportValidity()) return;

  const selectedGoals = form.querySelectorAll('input[name="goals"]:checked');
  if (selectedGoals.length === 0) {
    goalsError.textContent = "請至少選擇一項訓練目標。";
    form.querySelector('input[name="goals"]').focus();
    return;
  }

  const data = Object.fromEntries(new FormData(form).entries());
  data.goals = [...selectedGoals].map((input) => input.value);
  data.available_times = [...form.querySelectorAll('input[name="available_times"]:checked')]
    .map((input) => input.value);
  data.submitted_at = new Date().toISOString();

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const safeName = String(data.name).replace(/[^\p{L}\p{N}-]/gu, "_").slice(0, 40) || "student";
  link.href = url;
  link.download = `training-intake-${safeName}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);

  status.textContent = "資料檔已下載到你的裝置。請自行將檔案交給教練；此頁面不會傳送或儲存你的資料。";
});
