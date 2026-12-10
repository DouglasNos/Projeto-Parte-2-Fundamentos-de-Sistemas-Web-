function rolarPara(id) {
    const elemento = document.querySelector(id);
    elemento.scrollIntoView({ behavior: 'smooth' }); // O 'smooth' faz o efeito de rolagem suave
}

let count = 1;
document.getElementById("radio1".checked = true);

setInterval (function(){
    nextImage();
}, 2000)

function nextImage(){
    count++;
    if (count>3){
        count = 1;
    }
    document.getElementById("radio"+count).checked = true;
}
