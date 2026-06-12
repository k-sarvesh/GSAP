// gsap.to(".box1",{
//     x:1200,
//     durationL:2,
//     deplay:2,
//     rotate:360,
//     backgroundColor:"white",
//     borderRadius:"50%",

// })
// gsap.from(".box2",{
//     x:1200,
//     durationL:2,
//     deplay:2,
//     rotate:360,
//     backgroundColor:"crimson",
//     borderRadius:"50%",

// })

var tl = gsap.timeline();

tl.from(".Part1",{
    y:-30,
    opacity:0,
    duration:0.5,

});

tl.from("h4",{
    y:-30,
    opacity:0,
    duration:0.5,
    stagger:1,
})

tl.from("h1",{
    y:40,
    duration:0.5,
    opacity:0
})