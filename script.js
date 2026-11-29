
const container = document.querySelector(".items");
const items = document.querySelectorAll(".item");

let selectedItem = null;
let startMouseX = 0;
let startMouseY = 0;
let startLeft = 0;
let startTop = 0;
let minLeft = 0;
let maxLeft = 0;
let minTop = 0;
let maxTop = 0;

items.forEach((item) => {
    item.addEventListener("mousedown", (e) => {
        e.preventDefault();

        selectedItem = item;

        const itemRect = item.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();
        const containerStyle = getComputedStyle(container);

        startMouseX = e.clientX;
        startMouseY = e.clientY;

        startLeft = parseFloat(item.style.left) || 0;
        startTop = parseFloat(item.style.top) || 0;

        const baseLeft = itemRect.left - containerRect.left - container.clientLeft - startLeft;
        const baseTop = itemRect.top - containerRect.top - container.clientTop - startTop;

        const paddingLeft = parseFloat(containerStyle.paddingLeft) || 0;
        const paddingRight = parseFloat(containerStyle.paddingRight) || 0;
        const paddingTop = parseFloat(containerStyle.paddingTop) || 0;
        const paddingBottom = parseFloat(containerStyle.paddingBottom) || 0;

        minLeft = paddingLeft - baseLeft;
        minTop = paddingTop - baseTop;

        maxLeft = container.clientWidth - paddingRight - item.offsetWidth - baseLeft;
        maxTop = container.clientHeight - paddingBottom - item.offsetHeight - baseTop;

        item.style.zIndex = "1000";
        item.style.cursor = "grabbing";
        container.classList.add("active");
    });
});

document.addEventListener("mousemove", (e) => {
    if (!selectedItem) return;

    let newLeft = startLeft + e.clientX - startMouseX;
    let newTop = startTop + e.clientY - startMouseY;

    newLeft = Math.max(minLeft, Math.min(newLeft, maxLeft));
    newTop = Math.max(minTop, Math.min(newTop, maxTop));

    selectedItem.style.left = `${newLeft}px`;
    selectedItem.style.top = `${newTop}px`;
});

document.addEventListener("mouseup", () => {
    if (!selectedItem) return;

    selectedItem.style.zIndex = "";
    selectedItem.style.cursor = "grab";

    selectedItem = null;
    container.classList.remove("active");
});
