function page1Animation(){
    let tl = gsap.timeline();

tl.from("nav h2, nav ul li, .nav-btn",{
    y:-100,
    opacity:0,
    duration:0.4,
    stagger:0.1,
    })

tl.from(".hero-left h1 , .hero-left p , .hero-left .hero-left-btn",{
    x:-100,
    opacity:0,
    stagger:0.1,
    duration:0.3
})

tl.from(".hero-right img",{
    x:100,
    opacity:0,
    duration:0.3
},"-=0.8")

tl.from(".brands ",{
    opacity:0,
    y:30,
    stagger:0.15,
    duration:0.4
})

}


page1Animation();

var tl2 = gsap.timeline({
    scrollTrigger: {
        trigger: ".services",
        start:"top 80%",
        end:"top 40%",
        scrub: 1,
        markers:true
    }
})

tl2.from(".heading h2",{
    y:30,
    opacity:0,
    duration:0.5
})

tl2.from(".heading p",{
    y:30,
    opacity:0,
    duration:0.5
})
tl2.from(".card.white",{
    x:40,
    opacity:0,
})