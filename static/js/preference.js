// Multi-select for days
const dayButtons = document.querySelectorAll(".day-box");
const hiddenDays = document.getElementById("selectedDays");

let selectedDays = [];

// Pre-fill if backend sent selected days
if (hiddenDays.value.length > 0) {
    selectedDays = hiddenDays.value.split(",");

    dayButtons.forEach(btn => {
        if (selectedDays.includes(btn.dataset.value)) {
            btn.classList.add("active");
        }
    });
}

// Toggle selection
dayButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const val = btn.dataset.value;

        btn.classList.toggle("active");

        if (btn.classList.contains("active")) {
            if (!selectedDays.includes(val)) selectedDays.push(val);
        } else {
            selectedDays = selectedDays.filter(d => d !== val);
        }

        hiddenDays.value = selectedDays.join(",");
    });
});
