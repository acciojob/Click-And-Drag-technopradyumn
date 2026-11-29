const container = document.querySelector(".items");
const cubes = document.querySelectorAll(".cube");

let selectedItem = null;
let startMouseX = 0;
let startMouseY = 0;
let startLeft = 0;
let startTop = 0;
let startRect = null;

function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

cubes.forEach((cube) => {
    cube.addEventListener("mousedown", (e) => {
        e.preventDefault();

        selectedItem = cube;

        startMouseX = e.clientX;
        startMouseY = e.clientY;

        // Current offsets from the cube's grid slot
        startLeft = parseFloat(cube.style.left) || 0;
        startTop = parseFloat(cube.style.top) || 0;

        // Cube's on-screen rectangle when the drag starts
        startRect = cube.getBoundingClientRect();

        cube.style.zIndex = "1000";
        cube.style.cursor = "grabbing";
        container.classList.add("active");
    });
});

document.addEventListener("mousemove", (e) => {
    if (!selectedItem) return;

    // Defined area: the container's rectangle
    const area = container.getBoundingClientRect();

    // Mouse movement since the drag started
    const dx = e.clientX - startMouseX;
    const dy = e.clientY - startMouseY;

    // Boundary conditions: the cube's four edges must stay inside the area
    const minDx = area.left - startRect.left;
    const maxDx = area.right - startRect.right;
    const minDy = area.top - startRect.top;
    const maxDy = area.bottom - startRect.bottom;

    selectedItem.style.left = `${startLeft + clamp(dx, minDx, maxDx)}px`;
    selectedItem.style.top = `${startTop + clamp(dy, minDy, maxDy)}px`;
});

document.addEventListener("mouseup", () => {
    if (!selectedItem) return;

    // The cube stays where it was dropped
    selectedItem.style.zIndex = "";
    selectedItem.style.cursor = "grab";

    selectedItem = null;
    startRect = null;
    container.classList.remove("active");
});