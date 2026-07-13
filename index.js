const tools = document.querySelectorAll(".tool");
const menuItems = document.querySelectorAll(".sidebar ul li");

function showTool(id){

    tools.forEach(function(tool){

        tool.classList.remove("active-tool");

    });

    document.getElementById(id).classList.add("active-tool");

    menuItems.forEach(function(item){

        item.classList.remove("active");

        if(item.getAttribute("onclick").includes(id)){

            item.classList.add("active");

        }

    });

}

function calculateBMI(){

    let weight = Number(document.getElementById("weight").value);

    let height = Number(document.getElementById("height").value);

    let result = document.getElementById("bmiResult");

    if(weight==="" || height===""){

        result.innerHTML="Enter all values";
        return;

    }

    let bmi = weight/(height*height);

    bmi=bmi.toFixed(2);

    let status="";

    if(bmi<18.5){

        status="Underweight";

    }

    else if(bmi<25){

        status="Normal";

    }

    else if(bmi<30){

        status="Overweight";

    }

    else{

        status="Obese";

    }

    result.innerHTML="BMI : "+bmi+" ("+status+")";

}

function checkLeapYear(){

    let year=Number(document.getElementById("year").value);

    let result=document.getElementById("yearResult");

    if(year===""){

        result.innerHTML="Enter Year";
        return;

    }

    if((year%4===0 && year%100!==0) || year%400===0){

        result.innerHTML=year+" is Leap Year";

    }

    else{

        result.innerHTML=year+" is Not Leap Year";

    }

}

function largestNumber(){

    let num1=Number(document.getElementById("num1").value);

    let num2=Number(document.getElementById("num2").value);

    let result=document.getElementById("largestResult");

    if(num1>num2){

        result.innerHTML="Largest Number : "+num1;

    }

    else if(num2>num1){

        result.innerHTML="Largest Number : "+num2;

    }

    else{

        result.innerHTML="Both Numbers are Equal";

    }

}

function calculatePercentage(){

    let m1 = Number(document.getElementById("m1").value);
    let m2 = Number(document.getElementById("m2").value);
    let m3 = Number(document.getElementById("m3").value);
    let m4 = Number(document.getElementById("m4").value);
    let m5 = Number(document.getElementById("m5").value);

    let result = document.getElementById("percentageResult");

    if(
        document.getElementById("m1").value=="" ||
        document.getElementById("m2").value=="" ||
        document.getElementById("m3").value=="" ||
        document.getElementById("m4").value=="" ||
        document.getElementById("m5").value==""
    ){
        result.innerHTML="Please enter all 5 subject marks";
        return;
    }

    let total = m1 + m2 + m3 + m4 + m5;

    let percentage = (total / 500) * 100;

    result.innerHTML =
        "Total Marks : " + total +
        "<br>Percentage : " + percentage.toFixed(2) + "%";
}

function rollDice(){

    let random1=Math.floor(Math.random()*6)+1;

    let random2=Math.floor(Math.random()*6)+1;

    let dice1=document.getElementById("dice1");

    let dice2=document.getElementById("dice2");

    let result=document.getElementById("diceResult");

    dice1.src="images/dice"+random1+".png";

    dice2.src="images/dice"+random2+".png";

    if(random1>random2){

        result.innerHTML="🏆 Player 1 Wins";

    }

    else if(random2>random1){

        result.innerHTML="🏆 Player 2 Wins";

    }

    else{

        result.innerHTML="🤝 Draw";

    }

}

function playSound(key){

    switch(key){

        case "w":
            new Audio("sounds/tom-1.mp3").play();
            break;

        case "a":
            new Audio("sounds/tom-2.mp3").play();
            break;

        case "s":
            new Audio("sounds/tom-3.mp3").play();
            break;

        case "d":
            new Audio("sounds/tom-4.mp3").play();
            break;

        case "j":
            new Audio("sounds/snare.mp3").play();
            break;

        case "k":
            new Audio("sounds/crash.mp3").play();
            break;

        case "l":
            new Audio("sounds/kick-bass.mp3").play();
            break;

        default:
            return;

    }

}

let drums=document.querySelectorAll(".drum");

drums.forEach(function(btn){

    btn.addEventListener("click",function(){

        let key=this.dataset.key;

        playSound(key);

        this.style.transform="scale(.9)";

        setTimeout(()=>{

            this.style.transform="scale(1)";

        },100);

    });

});

document.addEventListener("keydown",function(event){

    playSound(event.key);

});

function changeTheme(){

    document.body.classList.toggle("dark");

}