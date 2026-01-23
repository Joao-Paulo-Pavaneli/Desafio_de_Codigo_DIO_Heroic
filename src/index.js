console.log('Desafio de código: Classes de herois');

class Hero {
    constructor(name, role, age) {
        this.name = name;
        this.role = role;
        this.age = age;
        this.isAlive = true;
    }
    
    attack() {
        let attackValue;

        if(this.role === 'Mago') {
            attackValue ='Magia das trevas';
        } 
        else if(this.role === 'Guerreiro') {
            attackValue ='Golpe de espada sombria';
        }
        else if(this.role === 'Monge') {
            attackValue = 'Ataque de artes marciais'; 
        }
        else if(this.role === 'Ninja') {
            attackValue = 'Ataque de shuriken';
        }     
       
        console.log(`${this.name} esta atacando!`);
        console.log(`O ${this.role} Atacou usando!${attackValue}`);  
    }
}           