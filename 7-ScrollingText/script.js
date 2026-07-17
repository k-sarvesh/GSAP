window.addEventListener("wheel" , (dets)=>{
    if(dets.deltaY > 0){
        gsap.to(".marque" , {
            x:"-200%",
            ease: "none",
            duration: 3,
            repeat: -1,
        })
        gsap.to(".marque img",{
            rotate:180
        })
    }
    else{
        gsap.to(".marque",{
            x:"0%",
            ease:"none",
            repeat:-1,
            duration: 3
        })
        gsap.to(".marque img",{
            rotate:0
        })
    }

})