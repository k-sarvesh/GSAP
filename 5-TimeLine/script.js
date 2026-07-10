const menuBtn = document.querySelector(".menuBtn");
const close = document.querySelector(".closeBtn");


let tl = gsap.timeline();

tl.to(".menu",{
    right:0

})
tl.from(".menu ul li",{
    x:40,
    stagger:0.2 ,   
    opacity:0,
    duration:0.2,
})
tl.from(".close", {
    opacity:0,
    duration:0.3
})
tl.from(".content h1",{
    y:20,
    opacity:0,
    duration:1,
    stagger:0.2
})
tl.from(".content p",{
    y:20,
    opacity:0,
    duration:1,
    delay:0.5
})
tl.pause()

menuBtn.addEventListener("click",()=>{
    tl.play()
})
close.addEventListener("click",()=>{
    tl.reverse()
})

