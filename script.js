const container = document.querySelector(".items");
const cubes = document.querySelectorAll(".cube");

let selectedItem = null;
let startMouseX = 0;
let startMouseY = 0;
let startLeft = 0;
let startTop = 0;
let startRect = null;

cubes.forEach((cube) => {
    cube.addEventListener("mousedown", (e) => {
        e.preventDefault();

        selectedItem = cube;

        startMouseX = e.clientX;
        startMouseY = e.clientY;

        startLeft = parseFloat(cube.style.left) || 0;
        startTop = parseFloat(cube.style.top) || 0;

        // Cube's position on screen when the drag starts
        startRect = cube.getBoundingClientRect();

        cube.style.zIndex = "1000";
        cube.style.cursor = "grabbing";
        container.classList.add("active");
    });
});

document.addEventListener("mousemove", (e) => {
    if (!selectedItem) return;

    // The defined area: the container's bounding rectangle
    const area = container.getBoundingClientRect();

    // How far the mouse has moved since the drag started
    let dx = e.clientX - startMouseX;
    let dy = e.clientY - startMouseY;

    // Limit the movement so each edge of the cube stays inside the area
    const minDx = area.left - startRect.left;
    const maxDx = area.right - startRect.right;
    const minDy = area.top - startRect.top;
    const maxDy = area.bottom - startRect.bottom;

    dx = Math.max(minDx, Math.min(dx, maxDx));
    dy = Math.max(minDy, Math.min(dy, maxDy));

    selectedItem.style.left = `${startLeft + dx}px`;
    selectedItem.style.top = `${startTop + dy}px`;
});

document.addEventListener("mouseup", () => {
    if (!selectedItem) return;

    selectedItem.style.zIndex = "";
    selectedItem.style.cursor = "grab";

    selectedItem = null;
    startRect = null;
    container.classList.remove("active");
});