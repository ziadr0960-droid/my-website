const planet = document.getElementById("planet");
const dateDisplay = document.getElementById("dateDisplay");

const center = { x: 125, y: 125 };  // مركز الدايرة
const radius = 100;

let isDragging = false;

planet.style.left = (center.x + radius) + "px";
planet.style.top = center.y + "px";

planet.addEventListener("mousedown", () => isDragging = true);
document.addEventListener("mouseup", () => isDragging = false);

document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;

    const rect = document.querySelector(".orbit-container").getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const angle = Math.atan2(mouseY - center.y, mouseX - center.x);

    // تحديد مكان الكوكب على المدار
    const x = center.x + radius * Math.cos(angle);
    const y = center.y + radius * Math.sin(angle);

    planet.style.left = x + "px";
    planet.style.top = y + "px";

    // تحويل الزاوية لتاريخ
    let degrees = (angle * 180 / Math.PI + 360) % 360;

    let day = Math.floor(degrees / 360 * 30) + 1;
    let month = Math.floor(degrees / 360 * 12) + 1;
    let year = 2025 - Math.floor(degrees / 360 * 20);

    dateDisplay.textContent = `${day}/${month}/${year}`;
});