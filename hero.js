class hero{
    #health

    constractor(name,health,attack){
        this.name = name;
        this.health = health;
        this.attack = attack;
    }

    getName() {
        return this.name;
    }

    getHealth() {
        return this.#health;
    }
    showsStats(){
        console.log("Name: "+this.name);
        console.log("Health: "+this.#health);
        console.log("Attack: " + this.attack);
        
    }
    
}
class Warrior extends Hero {
    useAbility(){
        console.log('$(this.name) user Power Strike');
    }
}

class Mage extends Hero {
     constructor(name,health,attack,mana){
        supper(name,health,attack);
        this.name = mana;
     }

     useAbility(){
        console.log('{this.name} casts Fireball');
     }
showStats(){
    super.showStats();
    console.log("Mana: "+ this.mana);
   }
}

const Thorin = new Warrior("Thorin",100,10);
const Gandalf = new Mage("Grandalf",100,8,50);


//Thorin.showStats();
//Thorin.useAbility();
Gandalf.showStats();
Gandalf.Ability();

