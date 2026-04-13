function finalScore(omr){
    let score=0;
    if((omr.right + omr.wrong+ omr.skip)!== 100 || typeof omr !=="object")
    {
        return "Invalid";
    }
    score+=omr.right *1;
    score-= omr.wrong *0.5;
     let final_score =Math.round(score);
     return final_score;
}

console.log(finalScore(["Raj"]));


