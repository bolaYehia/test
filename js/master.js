//*HTML elements
var model = document.querySelector(".my-model");
var allImages = Array.from(document.querySelectorAll("img"))
var closse = document.querySelector(".closse");
var left = document.querySelector(".left");
var right = document.querySelector(".right");
var indexImage;
//* App variables 
//* Functions
function showModel (){
    model.classList.remove("d-none")
}
function hideModel(){
    model.classList.add("d-none")
}
function imageSrc (e){
    var currentImage = e.target
 var scrImages = e.target.getAttribute("src");
 indexImage = allImages.indexOf(currentImage)
 console.log(indexImage);
 
 model.querySelector("img").setAttribute("src",scrImages)
    

}
function getNextSlide (){
    indexImage++; //هنا عاوزين نروح للصوره اللي بعجها ف بنزود الاندكس  1
    if(indexImage >= allImages.length){
        indexImage =0
    }
    var nextImage = allImages[indexImage].getAttribute("src")
    console.log(nextImage);
    model.querySelector("img").setAttribute("src",nextImage)
    

}
function getPreviousSlide (){
    indexImage--;
    if(indexImage < 0){
        indexImage =allImages.length - 1
    }
    var perviousImage = allImages[indexImage].getAttribute("src");
    model.querySelector("img").setAttribute("src",perviousImage)
    
}


//* Eveent 
for( i=0;i<allImages.length;i++){
    allImages[i].addEventListener("click",function(e){
        imageSrc(e)
        showModel()
        
    })
}


closse.addEventListener("click",hideModel);
right.addEventListener("click",getNextSlide);
left.addEventListener("click",getPreviousSlide);


document.addEventListener("keydown",function(e){
    console.log(e.code);
    switch(e.code){
        case "ArrowRight":
            getNextSlide()
            break;
            case "ArrowLeft" :
                getPreviousSlide()
                break;
                case "Escape" :
                    hideModel()
                    break;
    }
    
})
model.addEventListener("click",function(e){
    if(e.target === model) {hideModel()}
    

})