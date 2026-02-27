
// generate grid using js 
// row container -> fill with squares 
// container -> fill with rows 

// row_parent -> item divs 
// container_parent -> row_parents 

// define non-created element (grid); everything else will be created 


function generateGrid(grid_size){
    for (y=0; y<grid_size;y++){
        let row = document.createElement("div");
        grid.appendChild(row);
        row.classList.add("rows");
        for (i=0;i<grid_size;i++){
            let item = document.createElement("div");
            row.appendChild(item)
            console.log("Item added to row" + [i]);
            // create an event listener for each square 
            item.addEventListener('mouseover', (event) => {
                event.target.style.backgroundColor="red";
            });
            item.addEventListener('mouseout', (event) => {
                event.target.style.backgroundColor="";
            });
            
            item.classList.add("items");
        };
    };
};

let grid_size = 16;
let grid = document.querySelector(".grid"); // need to use (.) to look for classes in div names 
generateGrid(grid_size);
// find button element 
let btn = document.querySelector("#grid-size")
// generate eventListener for button element 
let button = btn.addEventListener('click', (event)=>{
    grid_size = prompt("What size would you like grid?");
    while (grid_size > 40){
        if (grid_size > 40){
            grid_size = prompt("Please enter a number less than 40")
        } 
    }
    grid.innerHTML=""; // clear grid 
    generateGrid(grid_size)
})