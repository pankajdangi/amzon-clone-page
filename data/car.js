class Car{
    #brand;
    #model;
    speed = 0;
    isTrunkOpen = false;

    constructor(carDetails){
        this.#brand = carDetails.brand;
        this.#model = carDetails.model;
    }

    go(){
        if(this.isTrunkOpen) return;
        this.speed += 5;

        if(this.speed > 200) this.speed = 200;
    }

    brake(){
        this.speed -= 5; 

        if(this.speed < 0) this.speed = 0;
    }

    openTrunk(){
        if(this.speed !== 0) return;
        this.isTrunkOpen = true;
    }

    closeTrunk(){
        this.isTrunkOpen = false;
    }
    
    displayInfo(){
        const trunkStatus = this.isTrunkOpen ? "opend": "closed";
        console.log(`${this.#brand}, ${this.#model}, ${this.speed} km/h, ${trunkStatus}`);
    }

}

class RaceCar extends Car{
    acceleration;

    constructor(carDetails){
        super(carDetails);
        this.acceleration = carDetails.acceleration;
    }

    go(){
        this.speed += this.acceleration;

        if(this.speed > 300) this.speed = 300;
    }

    openTrunk(){
        console.log('Race car does not have trunk');
    }

    closeTrunk(){
        console.log('Race car does not have trunk');
    }
}


const car1 = new Car({brand: 'Toyota', model: 'Corolla'});
const car2 = new Car({brand: 'Tesla', model: 'Model 3'});
const car3 = new RaceCar({brand: 'McLaren', model: 'F1', acceleration: 10});

car1.go();
car1.go();
car1.brake();
car1.displayInfo();

car2.brake();
car2.openTrunk();
car2.go();
car2.displayInfo();

car3.go();
car3.go();
car3.go();
car3.brake();
car3.displayInfo();
car3.openTrunk();
