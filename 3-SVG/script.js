var Svg = document.querySelector(".container");

var initial = `M 10 100 Q 500 100 990 100`;

var final = `M 10 100 Q 500 100 990 100`;

Svg.addEventListener("mousemove",(data)=>{
    initial = `M 10 100 Q ${data.x} ${data.y} 990 100`;
    gsap.to("svg path" , {
        attr:{d:initial},
        duration:0.4,
        ease: "power4.out",
    })
    console.log(data.y);
})
Svg.addEventListener("mouseleave",()=>{
    gsap.to("svg path",{
        attr:{d:final},
        duration:0.6,
        ease: "elastic.out(1,0.3)",
    })
})


