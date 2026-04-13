// prb1
function  newPrice(currentPrice, discount){
  if(typeof currentPrice !=="number" || discount<0 || discount>100 || typeof discount!=="number")
  {
    return "Invalid";
  }
  let total_discount=(currentPrice*discount)/100;
  let newPrice=currentPrice-total_discount;
  let result=newPrice.toFixed(3);
  return result;
}

// prb2
function  validOtp(string){
    if(string.length === 8 && string.startsWith("ph-",0) && typeof string ==="string")
    {
        return true;
    }

    else if( typeof string !=="string")
    {
        return "Invalid";
    }

   return false;
}

// prb3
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

// prb4
function gonoVote(array){
    if(Array.isArray(array)===false)
    {
        return "invalid";
    }

    let cnt_ha=0;
    let cnt_na=0;

    for(let i=0;i<array.length;i++)
    {
        if(array[i]==="ha")
        {
            cnt_ha++;
        }
        else
        {
            cnt_na++;
        } 
    }

    if(cnt_ha>cnt_na)
    {
        return true;
    }
    else if(cnt_ha === cnt_na)
    {
        return "equal";
    }
    else
    {
        return false;
    }
}


// prb5
function analyzeText(string){
    if(typeof string !=="string")
    {
        return "Invalid";
    }

    let words=string.split(" ");
    let longest="";

    for(let word of words)
    {
        if(word.length>longest.length)
        {
            longest=word;
        }
    }
    
    let cnt=0;
    for(let i=0;i<string.length;i++)
    {
        if(string[i]!==" ")
        {
            cnt++;
        }

    }
    if(cnt===0)
    {
        return "Invalid";
    }

    return {longwords:longest , token: cnt};

}
