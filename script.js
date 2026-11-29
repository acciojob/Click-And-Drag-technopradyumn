
const container = document.querySelector(".items");
const cubes = document.querySelectorAll(".cube");

let selectedItem = null;
let startMouseX = 0;
let startMouseY = 0;
let startLeft = 0;
let startTop = 0;
let baseLeft = 0;
let baseTop = 0;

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

        startMouseX = e.clientX;
        startMouseY = e.clientY;

        startLeft = parseFloat(cube.style.left) || 0;
        startTop = parseFloat(cube.style.top) || 0;

        const containerLeft = containerRect.left + container.clientLeft;
        const containerTop = containerRect.top + container.clientTop;

        baseLeft = itemRect.left - containerLeft - startLeft;
        baseTop = itemRect.top - containerTop - startTop;

        minLeft = -baseLeft;
        minTop = -baseTop;

        maxLeft = container.clientWidth - cube.offsetWidth - baseLeft;
        maxTop = container.clientHeight - cube.offsetHeight - baseTop;

        cube.style.zIndex = "1000";
        cube.style.cursor = "grabbing";

        container.classList.add("active");
    });
});

document.addEventListener("mousemove", (e) => {
    if (!selectedItem) return;

    let newLeft = startLeft + (e.clientX - startMouseX);
    let newTop = startTop + (e.clientY - startMouseY);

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
