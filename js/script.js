var image = document.querySelectorAll(".items img")
image[0].style.display = "block"

var index = 0 
function next(){
    image[index].style.display = "none"
    if(index < image.length-1){
        index++
    }else{
        index = 0
    }
    image[index].style.display = "block"
}

var time = setInterval(next,3000)

function playpause(option){
    if(option ==='pause'){
        clearInterval(time)
    }else{
        time.setInterval(next,3000)
    }
}
function previous(){
     image[index].style.display = "none"
     if(index > 0){
        index--
     }else{
        index = image.length -1
     }
     image[index].style.display = "block"
}