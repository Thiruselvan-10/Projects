let score= JSON.parse(localStorage.getItem('score'))||{
    

      Win:0,
      Lose:0,
      Draw:0
  };
    /*const savedscore=JSON.parse(localStorage.getItem('score'))
    if(savedscore){
      savedscore=score;
    }*/
    
    function move(){
      let computerMove=Math.random();
      if(computerMove>0 && computerMove<=1/3){
        computerMove='Rock';
      }else if(computerMove>1/3 && computerMove<=2/3) {
        computerMove='Paper';
      }else if(computerMove>2/3 && computerMove<=1){
        computerMove='Scissors';
      }
      return computerMove;
    }




    function gamePlay(ourmove){
        let cmove=move();
        if(ourmove===cmove){
         
          document.querySelector('.resultboard')
          .innerHTML=`Tie.<br><br>
          you <img src="${ourmove}-emoji.png" class="moveicon"> 
          <img src="${cmove}-emoji.png" class="moveicon">Computer`;
          score.Draw+=1;
        }else if(ourmove==='Rock' && cmove==='Scissors'||
          ourmove==='Scissors' && cmove==='Paper' ||
          ourmove==='Paper' && cmove==='Rock'
        ){
           
           document.querySelector('.resultboard')
          .innerHTML=`You Win.<br><br>
          you <img src="${ourmove}-emoji.png" class="moveicon"> 
          <img src="${cmove}-emoji.png" class="moveicon">Computer`;
          score.Win +=1;
        }else{
           
           document.querySelector('.resultboard')
          .innerHTML=`You Lose.<br><br>
          you <img src="${ourmove}-emoji.png" class="moveicon"> 
          <img src="${cmove}-emoji.png" class="moveicon">Computer`
          score.Lose+=1;
        }
        document.querySelector('.scoreboard')
        .innerHTML=`Wins:${score.Win}, Losses:${score.Lose}, Tie:${score.Draw}`;
       
        localStorage.setItem('score',JSON.stringify(score));
    }
      function resetButton(){
        score.Lose=0;
        score.Win=0;
        score.Draw=0;
         document.querySelector('.scoreboard').innerHTML =
    `Wins:${score.Win}, Losses:${score.Lose}, Tie:${score.Draw}`;
        localStorage.removeItem('score');
        };

      












    
   /* function scoretemp(){
      let results=gamePlay();
      if(results==='Draw'){
       score.Draw+=1;
     
       document.querySelector('.scoreboard')
       .innerHtml=`${score}`;

      }else if(results==='You Win'){
      score.Win+=1;
       document.querySelector('.scoreboard')
       .innerHtml=`${score}`;

      }else  if(results==='You Lose'){
      score.Lose+=1;
       document.querySelector('.scoreboard')
       .innerHtml=`${score}`;


      }*/

    
      
   