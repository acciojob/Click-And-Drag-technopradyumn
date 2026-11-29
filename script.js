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

        // Current offsets (cube uses position: relative with left/top)
        startLeft = parseFloat(cube.style.left) || 0;
        startTop = parseFloat(cube.style.top) || 0;

        // Cube's on-screen rectangle at the moment of the click
        startRect = cube.getBoundingClientRect();

        cube.style.zIndex = "1000";
        cube.style.cursor = "grabbing";
        container.classList.add("active");
    });
});

document.addEventListener("mousemove", (e) => {
    if (!selectedItem) return;

    // Container's rectangle, read fresh on every move (inside its border)
    const box = container.getBoundingClientRect();
    const boxLeft = box.left + container.clientLeft;
    const boxTop = box.top + container.clientTop;
    const boxRight = boxLeft + container.clientWidth;
    const boxBottom = boxTop + container.clientHeight;

    // Where the cube's top-left corner would be on screen
    let screenLeft = startRect.left + (e.clientX - startMouseX);
    let screenTop = startRect.top + (e.clientY - startMouseY);

    // Clamp so all four edges stay inside the container
    screenLeft = Math.max(boxLeft, Math.min(screenLeft, boxRight - startRect.width));
    screenTop = Math.max(boxTop, Math.min(screenTop, boxBottom - startRect.height));

    // Convert the clamped screen position back to left/top offsets
    selectedItem.style.left = `${startLeft + (screenLeft - startRect.left)}px`;
    selectedItem.style.top = `${startTop + (screenTop - startRect.top)}px`;
});

document.addEventListener("mouseup", () => {
    if (!selectedItem) return;

    selectedItem.style.zIndex = "";
    selectedItem.style.cursor = "grab";

    selectedItem = null;
    startRect = null;
    container.classList.remove("active");
});