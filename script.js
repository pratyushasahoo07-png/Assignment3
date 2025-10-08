const buttons = document.querySelectorAll('button');
const head=document.querySelector('h3');
const input=document.querySelector('input');
const greetBtn=document.querySelector('#greet-btn');
buttons.forEach(button => {
  button.addEventListener('click', function() {
    this.style.backgroundColor = this.id;
  });
});
greetBtn.addEventListener('click',function(){
const name=input.value.trim();
if(name){
    head.innerText=`Hello, ${name}!`;
}
else{
    head.innerText='Hello!';
}
});