class Person{
    name;
    age;
    occupation;
    message;

    constructor(name, age, occupation, message){
        this.name = name;
        this.age = age;
        this.occupation = occupation;
        this.message = message;

    }
   displayInfo(){
    console.log("name: " + this.name);
    console.log("age: " + this.age);
    console.log("occupation: " + this.occupation);
    console.log("message: " + this.message);
   } 

   showName(){
        console.log(this.name);
        }

        showMessage(){
            console.log(this.message);
        }
}
    

const person1 = new Person("coco Marttin", 24, "Masahista", "ser, tapos na po");
const person2 = new Person("Victor Magtanggol" , 24, "Superhero" , "Arjooooooo");

person1.displayInfo();
person2.displayInfo();