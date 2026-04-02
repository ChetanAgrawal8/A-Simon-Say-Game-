let gameSeq=[];
let userSeq=[];
let level=0;
let started=false;
let checker =0;
let h3=document.querySelector("h3");
let body=document.querySelector("body");
let h2=document.querySelector("h2");
let flash=document.querySelectorAll(".content");
let tagline = document.querySelector(".tagline");


document.addEventListener("keydown",function(){
    if(started==false){
        console.log("Game has been started");
        tagline.classList.add("badge");
        tagline.classList.remove("remove");
        setTimeout(() => {
            tagline.classList.remove("badge");
            tagline.classList.add("remove");
        }, 2000);
        started=true;
        levelUp();
    }
   
});
function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`Level ${level}`;
    let rdm=Math.floor(Math.random()*4);
    btnFlash(rdm);
}
function btnFlash(rdm){
    flash[rdm].classList.add("flash");
    gameSeq.push(flash[rdm]);
    setTimeout(() => {
        flash[rdm].classList.remove("flash");
    }, 200);
}
function check(idx){
   if(userSeq[idx]==gameSeq[idx]){
       if(userSeq.length==gameSeq.length){
        levelUp();
       }
   }
    else {
        h2.innerText=`Game over , well played your score is ${level-1}.
        Please press any key to continue the game`;
         if(checker<level-1){
            checker = level-1;
         }
        h3.innerText=`The heighest score is :- ${checker}`;
        body.style.backgroundColor="red";
        reset();
    }
}

for(el of flash){
        el.addEventListener("click", function(event){
            event.target.classList.add("mera");
            userSeq.push(event.target);
            setTimeout(() => {
             event.target.classList.remove("mera");
            }, 200);
            check(userSeq.length-1);
        });
}

function reset(){
   setTimeout(()=>{body.style.backgroundColor="rgb(229, 237, 245)"},1000);
    level=0;
    gameSeq=[];
    userSeq=[];
    started = false;
}