const main = document.querySelector(".main");
const cursor = document.querySelector(".cursor");
const imagediv = document.querySelector(".image");


main.addEventListener("mousemove", (dets)=>{
    gsap.to(cursor , {
        x : dets.x,
        y:dets.y,
        ease: "back.out(1.7)",
        duration : 0.7,
    })
})

imagediv.addEventListener("mouseenter",()=>{
    cursor.innerHTML = "View More"
    gsap.to(cursor,{
        scale : 4,
    })
})
imagediv.addEventListener("mouseleave",()=>{
    cursor.innerHTML = ""
    gsap.to(cursor,{
        scale : 1,
    })
})

