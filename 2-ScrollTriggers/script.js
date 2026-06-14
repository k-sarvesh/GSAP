gsap.from(".page1 .box",{
    scale: 0,
    delay:1,
    rotate:360,
    scrollTrigger:{
        trigger:".page1 .box",
        scroller:"body",
        scrub:1,
        start:"top 50%",
        end:"top 30%",
    }

})
gsap.from(".page2 h1",{
    opacity:0,
    y:100,
    scale:0,
    scrollTrigger:{
        trigger:".page2 h1",
        scroller:"body",
        end:"top 50%",
        scrub:2,
    }

})
gsap.from(".page2 h2",{
    opacity:0,
    y:100,
    scale:0,
    scrollTrigger:{
        trigger:".page2 h2",
        scroller:"body",
        end:"top 30%",
        scrub:2,
    }

})

gsap.to(".page3 h1" , {
    transform:"translateX(-100%)",
    scrollTrigger:{
        trigger:".page3",
        scroller:"body",
        scrub:3,
        start:"top 0%",
        end:"top -100%",
        pin:true,

    }
})

gsap.to(".page4 h1",{
    opacity:0,
    y:100,
    scale:0,
    scrollTrigger:{
        trigger:".page4 h1",
        scroller:"body",
        end:"top 40%",
        scrub:2,
    }

})
gsap.to(".page4 h2",{
    opacity:0,
    y:100,
    scrollTrigger:{
        trigger:".page4 h2",
        scroller:"body",
        end:"top 40%",
        scrub:2,
    }

})