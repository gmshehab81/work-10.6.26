// Scroll To Top

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

if(window.scrollY > 300){
topBtn.style.display="block";
}else{
topBtn.style.display="none";
}

});

topBtn.addEventListener("click", ()=>{

window.scrollTo({
top:0,
behavior:"smooth"
});

});

// Testimonial Slider

const reviews = [

{
name:"John Smith",
text:"Amazing experience and excellent service."
},

{
name:"Emily Johnson",
text:"The rooms were luxurious and clean."
},

{
name:"Michael Brown",
text:"Best family vacation ever."
}

];

let index=0;

setInterval(()=>{

index++;

if(index>=reviews.length){
index=0;
}

document.getElementById("review-name").innerText =
reviews[index].name;

document.getElementById("review-text").innerText =
reviews[index].text;

},3000);