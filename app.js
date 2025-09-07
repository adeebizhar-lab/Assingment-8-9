console.log("Javascript Connected");

// Assingment Number:08

// Q1:
// let user = prompt("Enter a Character :");
// let code = user.charCodeAt(0);

// if (code >= 65 && code <= 90) {
//     console.log("It's an Uppercase letter");
    
// } else if (code >= 97 && code  <= 122) {
//     console.log("It's a Lowercase letter");
    
// } else if (code >= 48 && code <= 57) {
//     console.log("It is a Number");
    
//  }else{
//     console.log("Other Character");
//  }


// Q2:
// let num1 = +prompt("Enter a First number :");
// let num2 = + prompt("Enter a second number :")

// if (num1 > num2 ) {
//     alert(num1 + " is greater than " + num2)
// } else if (num2 > num1) {
//     alert(num2 + " is greater than " + num1)
// } else {
//     alert("The Numbers are equal")
// }





// Q3:
// let num =+ prompt("Enter a Number");

// if (num > 0) {
//     console.log("The Number is Positive");
    
// } else if (num < 0) {
//     console.log("The Number is Negative");
    
//  }else if (num === 0) {
//     console.log("Zero");
    
//  }else{
//     console.log("Please enter the number");
    
// }

// Q4:
// let vowel1 = "a";
// let vowel2 ="e";
// let vowel3 = "i";
// let vowel4 = "o";
// let vowel5 = "u";

// let user = prompt("Enter a Singal character");

// if ((user === vowel1 || user === vowel2)  || ( user === vowel3 || user === vowel4) || user === vowel5 ) {
//     console.log(true);
    
// } else {
//     console.log(false);
    
// } 




// Q5:
// let password = 09834;
// let user =  prompt("Enter a Password");
// let password1 ;

//  if ( user === null ) {
//     alert("Please enter your password!");

// } else if ( user != password) {
//      alert("Incorrect password");
    
//  }else {
     
//      alert("Correct ! The password you enterd mathes the original password");
//  }

// Q6: Fix it!
// var greeting ;
// var hour = 13;
// if (hour < 18) {
//     greeting = "Good day";
// } else {
//     greeting = "Good eveninig";
// }
// console.log(greeting);
// It's working 


// Q7 :
//  let time = +prompt("Enter in 24-hour format (e.g., 1900 for 7pm)  ") ;

// if (time >= 0000 && time < 1200) {

//     alert("Good Morning!");

// } else if (time >= 1200 && time < 1700) {
    
//     alert("Good afternoon!");

// } else if (time >= 1700 && time < 2100) {
    
//     alert("Good evening!");
// } else if (time >= 2100 && time <= 2359) {
    
//     alert("Good night!");
// } else {
    
//     alert("Invalid time format");
// }





// Assingment Number :09

// Q1:
// var studentName = [];
// console.log(studentName);

// studentName[0] = "Ali";
// studentName[3] = "Musa";
// studentName[2] = "Raees";
// studentName[4] = "Ibraheem";
// studentName[1] = "Muhammad" ;

// Q2;
//  var collectData ={
//     studentName : []

//  };
// console.log(collectData.studentName);

// collectData.studentName.push( "Ali","Raees","Muhammad","Ibraheem","Musa");
// collectData.studentName.shift();


// Q3:
// var vegetables = [];

// console.log(vegetables);

// vegetables[1] = "potato"
// vegetables[0] = "Cucumber"
// vegetables[2] = "Tomato" ;
// console.log(vegetables);

//  Q4:
// var digits = [ ];

// console.log(digits);

// digits[0] = 59;
// digits[4] = 97;
// digits[3] = 43;
// digits[2] = 07;
// digits[1] = 734;

// console.log(digits);

//  Q5:
// var booleans = [true, false];
// console.log(booleans);

// Q6:
// var mixedArr = ["ADEEB", 2006, true, "Azan samee" , 2009, false];
// console.log(mixedArr);

// Q7:
// var pakEducation = ["SSC","HSC", "BCS","BS", "BCOM", "MS","M.Phil","PhD" ];


//  for (var i = 0; i < pakEducation.length; i++) {
//     console.log(pakEducation[i]);
     
//  }
// document.write ("<h1>Qualification</h1>" , pakEducation[0] + "<br>" + pakEducation[1] + "<br>"+ pakEducation[2] + "<br>" + pakEducation[3] + "<br>" +
// pakEducation[4] + "<br>"+ pakEducation[5] + "<br>"+ pakEducation[6] + "<br>" + pakEducation[7]);

// Q8:
// let studentName = ["Musa", "Ali ", "Jawwad"];
// let score = [320,230,480];
// let totalMarks = 500;
// let percentage = [score[0] * 100 / totalMarks + "%",score[1] * 100 / totalMarks + "%",score[2] * 100 / totalMarks + "%" ];
// console.log(percentage);
// document.write("<h2>Score of Michale is " + score[0]+ '.' + "Percentage :" + percentage[0]+"<br />",
// "Score of John is " + score[1]+ '.' + "Percentage :" + percentage[1]+"<br />",
// "Score of Tony is " + score[2]+ '.' + "Percentage :" + percentage[2] +"</h2>");

// Q9:
// a.
// var color = ["Red", "Green", "Blue"];
//  document.write(color + "<br>");
// var addStart = prompt("Which color do you want to add at the beginning?");
// color.unshift(addStart);
// document.write(color+ "<br>");

// b.
// var color = ["Red", "Green", "Blue"];
//  document.write(color + "<br>");
// var addEnd = prompt("Which color do you want to add at the end?");
// color.push(addEnd);
// document.write(color+ "<br>");

// c.
// var color = ["Red", "Green", "Blue"];
//  document.write(color + "<br>");
// color.unshift("Pink", "Gray");
// document.write(color+ "<br>");

// d.
// var color = ["Red", "Green", "Blue"];
//  document.write(color + "<br>");
// color.pop();
// document.write(color+ "<br>");

// e.
// var color = ["Red", "Green", "Blue"];
//  document.write(color + "<br>");
// color.shift();
// document.write(color+ "<br>");

// f.
// var color = ["Red", "Green", "Blue"];
//  document.write(color + "<br>");
// let indexaddColor = +prompt("Which index he/she want to add a color");
// let colorName = prompt("Which color Name he/she want to add");
// color.splice(indexaddColor,0, colorName);
// document.write(color + "<br>");

// g.
// var color = ["Red", "Green", "Blue"];
//  document.write(color + "<br>");
// let indexdeletColor = +prompt("Which index he/she want to delete a color");
// let deletcount = prompt("how many colors he/she want to delete");
// color.splice(indexdeletColor, deletcount);
// document.write(color + "<br>");


// Q10:
// let studentScore = [320,230, 480,120];
// console.log(studentScore);
// let copyscore = studentScore.sort();
// console.log(copyscore);


// Q11:
// let citieslist = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
// console.log(citieslist);
// let selectedCities = citieslist.slice(2,4);
// console.log(selectedCities);

// // //  Q12:
// let singleArr = ["This", "is", "my" , "cat"];
// console.log(singleArr);
// let concatArr = singleArr.join(" ");
// console.log(concatArr);



// Q13:
// let store =  ["Keyboard","mouse","Printer","monitor"];
// console.log(store);
// console.log(store[0]);
// console.log(store[1]);
// console.log(store[2]);
// console.log(store[3]);

// Q14:
// let store =  ["Keyboard","mouse","Printer","monitor"];
// console.log(store);
// console.log(store[3]);
// console.log(store[2]);
// console.log(store[1]);
// console.log(store[0]);

// Q15:
// let phoneModel = ["Apple","Samsung","Motorola","Nokia","Sony","Haier"];
// console.log(phoneModel);

// document.write("<select><option>"+ phoneModel[0] +"</option><option>"+ phoneModel[1] +"</option><option>"+ phoneModel[2] +"</option><option>"+ phoneModel[3] +"</option><option>"+ phoneModel[4] +"</option><option>"+ phoneModel[5] +"</option></select>");



















