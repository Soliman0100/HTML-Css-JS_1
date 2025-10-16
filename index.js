let allH2 = document.getElementsByTagName("h2");
Array.from(allH2).forEach((el)=>{
    el.onclick = function(){
        el.nextElementSibling.classList.toggle("block");
        let img = el.querySelector("img");
        img.src.includes("icon-plus.svg")? img.src = "icon-minus.svg":img.src = "icon-plus.svg"
    }
});