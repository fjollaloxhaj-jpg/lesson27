//function showmessage(){
    //alert("This message is inside the function");
//}
//showmessage();

function sum(number1,number2){
    return number1 + number2;
}
console.log(sum(25,5));

function toCelsius(f){
return (5/9) * (f-32);
}
console.log(toCelsius(54));

//arrow function
var arrowfunction = () => alert("Hello World");
arrowfunction();

function dsFunction(){
    var localvar = "Digital School";
    alert(localvar);
}
dsFunction();

//dsFunction();
//alert(localvar);

function sekond(minutes){
    return minutes * 60;
}
console.log(sekond(15));

//objects
var car = {
    name:"mercedes",
    color:"red",
    vear:"2020",
    kilometers:0,
    startEngine : function(){//metoda
        alert("Vrrooommm!!!!!");
    },

    get getkilometers(){
        return this.kilometers;
    },
    set setkilometers(km){
        this.kilometers = km;
    }

};
alert(car.name);
alert(car["color"]);
car.startEngine();//thirrja metodes

console.log(car.getkilometers);
car.setkilometers = 100;
console.log(car.getkilometers);


///--------------------------------objekti-----------
//var computer = new Object();
//computer.name = "Lenovo";
//computer.CPU = "Intel core i7";
//computer.RAM = "16GB";
//computer.GPU = "Geforce GT730 2GB Dual DH HP";

//computer.type = function () {
    //return this.name + " , " + this.CPU + " , " + this.RAM + " , " + this.GPU;
//};
//alert(computer.type());
//delete computer.GPU;


///konstruktori

function Computer(name,CPU,RAM,GPU){
    this.name = name;
    this.CPU = CPU;
    this.RAM = RAM;
    this.GPU = GPU;
}

var computer1 = new Computer("macbook pro", "M1 8-core", "8GB", "5600M GPU");

/////////new function

function Dessert(name,dressing,price,color){
    this.name = name;
    this.dressing = dressing;
    this.price = price;
    this.color = color;
}

var Dessert = new Dessert("cupcake", "sprinkles","4.50$","pink");
console.log(Dessert);