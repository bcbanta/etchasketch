
// generate grid using js 
// row container -> fill with squares 
// container -> fill with rows 

// row_parent -> item divs 
// container_parent -> row_parents 

// define non-created element (grid); everything else will be created 
let grid = document.querySelector(".grid");
// let rows = document.querySelector("rows"); 


// let item = document.createElement("div");
// item.classList.add("items");

for (y=0; y<16;y++){
    let row = document.createElement("div");
    grid.appendChild(row);
    row.classList.add("rows");
    for (i=0;i<16;i++){
        let item = document.createElement("div");
        row.appendChild(item)
        console.log("Item added to row" + [i]);
        item.classList.add("items");
        }
    };




