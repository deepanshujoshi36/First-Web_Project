console.log("hello world");
const navbar = document.querySelector(".navbar");
let theme = document.querySelector(".theme-change");
let themeChanger = document.querySelector(".dark-light-dot");
let themeFlag = 0;
let root = document.querySelector(":root");
const menu = document.querySelector(".drawer");
const openMenu = document.querySelector(".open-menu");
const closeMenu = document.querySelector(".close-menu");
let menuFlag = 0;
// let dark = getComputedStyle(root).getPropertyValue("--dark");
// let light = getComputedStyle(root).getPropertyValue("--light");
// console.log(dark);
// console.log(light);

theme.addEventListener("click",()=>{
    if(themeFlag == 0){
        themeChanger.setAttribute("style","left:56%;background:#fff");
        theme.setAttribute("style","background:#000");
        theme.title = "Light Mode"
        root.style.setProperty("--light","Black")
        root.style.setProperty("--dark","white")
        themeFlag = 1;
    }
    else{
        themeChanger.setAttribute("style","left:3px");
        theme.setAttribute("style","background:#fff;");
        theme.title = "Dark Mode"
        root.style.setProperty("--light","white")
        root.style.setProperty("--dark","black")
        themeFlag = 0;

    }

})


menu.addEventListener("click",()=>{
    if(menuFlag == 0){
        navbar.setAttribute("style","left:0");
        openMenu.setAttribute("style","top:-100%");
        closeMenu.setAttribute("style","top:0%");
        menu.setAttribute("style","top:40px")
        menuFlag = 1;
    }
    else{
        navbar.setAttribute("style","left:-100%");
        openMenu.setAttribute("style","top:0%");
        closeMenu.setAttribute("style","top:100%");
        menu.setAttribute("style","top:20px")
        
        menuFlag = 0;
    }
})
