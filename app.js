
var date =new Date() //current
var userInput = new Date(prompt("Enter Your Birth date(yyy-mm-ddd)"))
var difference = date-userInput
// document.write(date)
var milliSecond = Math.floor(difference/(1000));
document.write("Milli Second : " + milliSecond + "</br>")
var second = Math.floor(difference/(1000*60));
document.write("Second : " + second + "</br>")
var minute = Math.floor(difference/(1000*60*60));
document.write("Minute : " + minute + "</br>")
var hour = Math.floor(difference/(1000*60*60*24));
document.write("Hour : " + hour + "</br>")
var mounth = Math.floor(difference/(1000*60*60*24*30));
document.write("Mounth : " + mounth + "</br>")
var year = Math.floor(difference/(1000*60*60*24*30*12));
document.write("Year : " + year)



