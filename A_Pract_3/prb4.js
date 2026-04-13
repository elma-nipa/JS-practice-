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

console.log(gonoVote(12345));