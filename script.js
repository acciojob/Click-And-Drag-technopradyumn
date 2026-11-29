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

        // Content area of the container (inside border + padding), in viewport coords
        const areaLeft   = containerRect.left   + container.clientLeft + parseFloat(cs.paddingLeft);
        const areaTop    = containerRect.top    + container.clientTop  + parseFloat(cs.paddingTop);
        const areaRight  = containerRect.right  - (containerRect.width  - container.clientWidth  - container.clientLeft) - parseFloat(cs.paddingRight);
        const areaBottom = containerRect.bottom - (containerRect.height - container.clientHeight - container.clientTop)  - parseFloat(cs.paddingBottom);

        startMouseX = e.clientX;
        startMouseY = e.clientY;

        startLeft = parseFloat(cube.style.left) || 0;
        startTop = parseFloat(cube.style.top) || 0;

        // How far the cube may move from where it is right now
        minLeft = startLeft + (areaLeft - itemRect.left);
        maxLeft = startLeft + (areaRight - itemRect.right);
        minTop  = startTop  + (areaTop - itemRect.top);
        maxTop  = startTop  + (areaBottom - itemRect.bottom);

        cube.style.zIndex = "1000";
        cube.style.cursor = "grabbing";
        container.classList.add("active");
    });
});