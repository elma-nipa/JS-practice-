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

console.log(analyzeText("Programming is fun"));