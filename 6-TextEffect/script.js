function split(){
    var h1 = document.querySelector("h1");
var h1Text = h1.textContent;

var splittedText = h1Text.split("");
var clutter = "";
var length = Math.floor(h1Text.length / 2);
console.log(length);

splittedText.forEach((val, idx)=>{
    if(idx < length){
        clutter += `<span class="firstHalf">${val}</span>`;
    }else{
        clutter += `<span class="secondHalf">${val}</span>`;
    }
})

h1.innerHTML = clutter;
}

split();

gsap.from("h1 span.firstHalf", {
    y : 100,
    delay:0.5,
    opacity : 0,
    duration : 0.7,
    stagger : 0.1
})
gsap.from("h1 span.secondHalf", {
    y : 100,
    delay:0.5,
    opacity : 0,
    duration : 0.7,
    stagger : -0.1
})
