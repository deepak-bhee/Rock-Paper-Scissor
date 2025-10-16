let  userScore=0;
let compScore=0;
let gameEnded = false;

const choices=document.querySelectorAll("i");
const Para=document.querySelector("#para");
const outline=document.querySelector(".outline");

const uScore=document.querySelector(".user-score");
const cScore=document.querySelector(".comp-score");

choices.forEach((i) => {
   
    i.addEventListener("click" , () =>{
        const userChoice=i.getAttribute("id");
        //   console.log("choice was clicked", userChoice);
          playGame(userChoice);
    });
});
 
const compChoice= () =>{
    const options=["rock","paper","scissors"];
    optionIndex=Math.floor(Math.random()*3);
    CompChoice=options[optionIndex];
    console.log("Comp choice=",CompChoice);
}

function setGameButtonsDisabled(disable) {
            choices.forEach((i) =>{
               i.style.pointerEvents = "none";
            });
           
}


const playGame = (userChoice) =>{
    console.log("User choice= ",userChoice );
   //generate computer choice
    compChoice();

    if(userChoice === CompChoice){
        console.log("Draw!");
    Para.innerText="Draw!";
      Para.style.backgroundColor="white";
      Para.style.boxShadow= "0 0 10px black";
    }
    else if(( userChoice =='rock' && CompChoice=='scissors' || userChoice =='paper' && CompChoice=='rock' || userChoice =='scissors' && CompChoice=='paper' )==true ) {
         console.log("userchoice win"); 
        Para.innerText=`${userChoice} Win against ${CompChoice}`;
          Para.style.backgroundColor="green";
          Para.style.boxShadow= "0 0 20px green";
        userScore++;
        uScore.innerText=userScore;
      

    }
   else if(( userChoice =='rock' && CompChoice=='paper' || userChoice =='paper' && CompChoice=='scissors' || userChoice =='scissors' && CompChoice=='rock' )==true ) {
        console.log("CompChoice win");
           Para.innerText=`${CompChoice} Win against ${userChoice} `;
             Para.style.backgroundColor="red";
             Para.style.boxShadow= "0 0 20px red";
            compScore++;
            cScore.innerText=compScore;
          }    


           if(userScore >= 5){
             Para.innerText="User Win🎉🎊";
             outline.style.backgroundColor="green";
             gameEnded = true;
               setGameButtonsDisabled(true);
              
           }
           else if(compScore >= 5){
              Para.innerText="Comp Win 😭";
               outline.style.backgroundColor="red";
              gameEnded = true;
                setGameButtonsDisabled(true);
           }

}



        