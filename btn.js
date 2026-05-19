const tracker = document.querySelector(".tracker");
const btn = document.querySelector(".btn");
window.addEventListener("mousemove",(e)=>{
    
    const run = () => {
        tracker.setAttribute("style",`transform:translateX(${e.clientX - btn.offsetLeft-125}px) translateY(${e.clientY - btn.offsetTop -125}px);`)
        console.log("running")
    }
    const setTop = () =>{
        tracker.setAttribute("style",`transform:translateX(${0}px) translateY(${-300}px);`)
        console.log("running")
    }
    const setBottom = () =>{
        tracker.setAttribute("style",`transform:translateX(${0}px) translateY(${300}px);`)
        console.log("running")
    }
    const setleft = () =>{
        tracker.setAttribute("style",`transform:translateX(${-300}px) translateY(${0}px);`)
        console.log("running")
    }
    const setRight = () =>{
        tracker.setAttribute("style",`transform:translateX(${300}px) translateY(${0}px);`)
        console.log("running")
    }
    if(e.clientX >= btn.offsetLeft && e.clientX <= (btn.offsetLeft + btn.offsetWidth) && e.clientY >= btn.offsetTop && e.clientY <= (btn.offsetTop + btn.offsetHeight)){
        run();
    }
    else if(e.clientY <= (btn.offsetTop + btn.offsetHeight)){
        setTop();
    }
    else if(e.clientY >= (btn.offsetTop + btn.offsetHeight)){
        setBottom();
    }
    // else if(e.clientX <= (btn.offsetLeft + btn.offsetWidth)){
    //     setLeft();
    // }
    // else if(e.clientX >= (btn.offsetLeft + btn.offsetWidth)){
    //     setRight();
    // }
    
})

f