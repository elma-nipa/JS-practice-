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

console.log(validOtp("123ph-123"));