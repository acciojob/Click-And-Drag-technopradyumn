const container = document.querySelector(".items");
const items = document.querySelectorAll(".item");

let selectedItem = null;
let startMouseX = 0;
let startMouseY = 0;
let startLeft = 0;
let startTop = 0;
let baseLeft = 0;
let baseTop = 0;

items.forEach((item) => {
    item.addEventListener("mousedown", (e) => {
        e.preventDefault();

        selectedItem = item;

        const itemRect = item.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();

        startMouseX = e.clientX;
        startMouseY = e.clientY;

        startLeft = parseFloat(item.style.left) || 0;
        startTop = parseFloat(item.style.top) || 0;

        baseLeft = itemRect.left - containerRect.left - container.clientLeft - startLeft;
        baseTop = itemRect.top - containerRect.top - container.clientTop - startTop;

        item.style.zIndex = "1000";
        item.style.cursor = "grabbing";
    });
});

document.addEventListener("mousemove", (e) => {
    if (!selectedItem) return;

    const containerWidth = container.clientWidth;
    const containerHeight = container.clientHeight;

    let newLeft = startLeft + e.clientX - startMouseX;
    let newTop = startTop + e.clientY - startMouseY;

    const minLeft = -baseLeft;
    const minTop = -baseTop;

    const maxLeft = containerWidth - selectedItem.offsetWidth - baseLeft;
    const maxTop = containerHeight - selectedItem.offsetHeight - baseTop;

    newLeft = Math.max(minLeft, Math.min(newLeft, maxLeft));
    newTop = Math.max(minTop, Math.min(newTop, maxTop));

    selectedItem.style.left = `${newLeft}px`;
    selectedItem.style.top = `${newTop}px`;
});

document.addEventListener("mouseup", () => {
    if (!selectedItem) return;

    selectedItem.style.left = `${parseFloat(selectedItem.style.left) || 0}px`;
    selectedItem.style.top = `${parseFloat(selectedItem.style.top) || 0}px`;
    selectedItem.style.zIndex = "";
    selectedItem.style.cursor = "grab";

    selectedItem = null;
});