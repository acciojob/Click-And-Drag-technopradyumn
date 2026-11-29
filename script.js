const container = document.querySelector(".items");
const cubes = document.querySelectorAll(".cube");

let selectedItem = null;
let startMouseX = 0;
let startMouseY = 0;
let startLeft = 0;
let startTop = 0;

let minLeft = 0;
let maxLeft = 0;
let minTop = 0;
let maxTop = 0;

cubes.forEach((cube) => {
    cube.addEventListener("mousedown", (e) => {
        e.preventDefault();

        selectedItem = cube;

        const itemRect = cube.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();
        const cs = getComputedStyle(container);

        const padLeft = parseFloat(cs.paddingLeft);
        const padRight = parseFloat(cs.paddingRight);
        const padTop = parseFloat(cs.paddingTop);
        const padBottom = parseFloat(cs.paddingBottom);

        // Allowed area (container content box) in viewport coordinates
        const areaLeft = containerRect.left + container.clientLeft + padLeft;
        const areaTop = containerRect.top + container.clientTop + padTop;
        const areaRight = containerRect.left + container.clientLeft + container.clientWidth - padRight;
        const areaBottom = containerRect.top + container.clientTop + container.clientHeight - padBottom;

        startMouseX = e.clientX;
        startMouseY = e.clientY;

        startLeft = parseFloat(cube.style.left) || 0;
        startTop = parseFloat(cube.style.top) || 0;

        // Limits for the cube's left/top offsets
        minLeft = startLeft + (areaLeft - itemRect.left);
        maxLeft = startLeft + (areaRight - itemRect.right);
        minTop = startTop + (areaTop - itemRect.top);
        maxTop = startTop + (areaBottom - itemRect.bottom);

        cube.style.zIndex = "1000";
        cube.style.cursor = "grabbing";
        container.classList.add("active");
    });
});

document.addEventListener("mousemove", (e) => {
    if (!selectedItem) return;

    let newLeft = startLeft + (e.clientX - startMouseX);
    let newTop = startTop + (e.clientY - startMouseY);

    // Keep the cube inside the container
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