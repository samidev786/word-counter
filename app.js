var textarea = document.getElementById("textare");
var wordsH = document.getElementById("words");
textarea.value
var words = 0;
textarea.addEventListener("input",()=>{
    words = 0
if(textarea.value != ""){
var letters = ""
 letters = textarea.value 
for(var i=0;i<letters.length;i++){
    var ascii = letters.charCodeAt(i);
    if(ascii == 32){
     words++
    }
}
}
wordsH.innerText = words;

})