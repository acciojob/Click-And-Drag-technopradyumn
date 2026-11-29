// Your code here.

const container = document.querySelector(".items");
const items = document.querySelectorAll(".item");

let selectedItem = null;
let offsetX = 0;
let offsetY = 0;

items.forEach((item) => {
    item.addEventListener("mousedown", (e) => {
        selectedItem = item;

        const rect = item.getBoundingClientRect();

        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;

        item.style.position = "absolute";
        item.style.zIndex = 1000;

        const containerRect = container.getBoundingClientRect();

        item.style.left = rect.left - containerRect.left + container.scrollLeft + "px";
        item.style.top = rect.top - containerRect.top + container.scrollTop + "px";

        container.classList.add("active");
    });
});

document.addEventListener("mousemove", (e) => {
    if (!selectedItem) return;

    const containerRect = container.getBoundingClientRect();

    let x = e.clientX - containerRect.left + container.scrollLeft - offsetX;
    let y = e.clientY - containerRect.top + container.scrollTop - offsetY;

    const maxX = container.scrollWidth - selectedItem.offsetWidth;
    const maxY = container.clientHeight - selectedItem.offsetHeight;

    x = Math.max(0, Math.min(x, maxX));
    y = Math.max(0, Math.min(y, maxY));

    selectedItem.style.left = x + "px";
    selectedItem.style.top = y + "px";
});

document.addEventListener("mouseup", () => {
    if (selectedItem) {
        selectedItem.style.zIndex = "";
        selectedItem = null;
        container.classList.remove("active");
    }
});
