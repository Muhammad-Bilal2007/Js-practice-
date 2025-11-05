var getUserValue = prompt ("What would you Like to Drink:")

if (getUserValue === "Fizup"){ 
    var amount = 220
alert (`The Price of Fizup is ${amount}`)
}else if (getUserValue === "Pakola"){ 
    var amount = 120
alert (`The Price of Pakola is ${amount}`)
}else if (getUserValue === "Colanext"){ 
    var amount = 280
alert (`The Price of Cola-Next is ${amount}`) 
}else{
    alert("This Drink is Not Available Yet..")  
}

