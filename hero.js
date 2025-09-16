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
        console.log("-------------------------")
    }
    
}
class Warrior extends Hero {
    useAbility(){
        console.log('$(this.name) user Power Strike');
    }
}


const Thorin = new Warrior("Thorin",100,10);
const hero2 = new Hero("Grandalf",100,8);


Thorin.showStats();
Thorin.useAbility();

