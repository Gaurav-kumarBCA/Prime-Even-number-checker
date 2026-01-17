function primeCalculate(){
    let pnumber=parseInt(document.getElementById("primeNoCheck").value);
    let primemsg=document.getElementById("prime");
    if(isNaN(pnumber)){
        primemsg.innerText = " Please enter a number";
        primemsg.style.color="red";
        return;
    }
    let isPrime=true;
    if(pnumber<=1){
        isPrime=false;
    }else{
        for(let i=2;i<pnumber;i++){
            if(pnumber % i=== 0){
                isPrime=false;
                break;
            }
        }
    }
    if(isPrime){
        document.getElementById("prime").innerText=pnumber + " is a Prime number";
        primemsg.style.color="white";

    }else{
         document.getElementById("prime").innerText=pnumber + " is a not Prime number";
        primemsg.style.color="white";

    }
}

function listPrime(){
    let start=parseInt(document.getElementById("primefirst").value);
    let end=parseInt(document.getElementById("primesecond").value);
    let bothprime=document.getElementById("listprime");
    if(isNaN(start)|| isNaN(end)){
        bothprime.innerText= " Please enter the both value";
        bothprime.style.color="red";
        return;
    }
    bothprime.innerText="";
    let count=0;
    for(let num=start;num<=end;num++){
        if(num<=1)continue;
        let isPrime=true;
        for(let i=2;i<num;i++){
            if(num % i ===0){
                isPrime=false;
                break;
            }
        }
        if(isPrime){
            count++;
            if(count<10){
                 document.getElementById("listprime").innerText += num + ",";
                 bothprime.style.color="white";

            }else{
                 document.getElementById("listprime").innerText += num ;
                 bothprime.style.color="white";

            }
            if(count===10){
                break
            }
        }
    }
}

function evenCalculate(){
     let enumber=parseInt(document.getElementById("evenNoCheck").value);
     let evenmsg=document.getElementById("even");
     if(isNaN(enumber)){
        evenmsg.innerText = " Please enter a number";
        evenmsg.style.color="red";
        return;
     }
    if(enumber % 2 === 0){
        document.getElementById("even").innerText=enumber + " is a Even number";
        evenmsg.style.color="white";
    }else{
         document.getElementById("even").innerText=enumber + " is a not Even number";
        evenmsg.style.color="white";
    }

}

function listeven(){
    let first=parseInt(document.getElementById("evenfirst").value);
    let end=parseInt(document.getElementById("evensecond").value);
    let botheven= document.getElementById("listeven");
    if(isNaN(first)||isNaN(end)){
        botheven.innerText="Please enter the both value";
        botheven.style.color="red";
        return;
    }
    botheven.innerText="";
    let count=0;
    for(let num=first;num<=end;num++){
        if(num % 2 ===0){
            count++;
            if(count>10){
                break;
            }
            if(count<10){
                document.getElementById("listeven").innerText += num + ",";
                botheven.style.color="white";
            }else{
                document.getElementById("listeven").innerText += num;
                botheven.style.color="white";
            }
        }
    }
}