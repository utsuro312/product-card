import "./cards.js";
import "./modal.js";
import "./homework-6.js";
import "./homework-7.js";
import "./homework-8.js";
import "./homework-9.js";
import "./homework-10.js";
import "./homework-11.js";

class Videocard {
  constructor(brand, model, memory) {
    this.brand = brand;
    this.model = model;
    this.memory = memory;
  }
  runBenchmark() {
    console.log(`${this.brand} ${this.model} with ${this.memory}GB is now running.`);
  }
}

const videoCard = new Videocard("NVidea", "GTX1660", 4);

console.log(videoCard);

videoCard.runBenchmark();

class VideocardWithCooling extends Videocard {
  constructor(brand, model, memory, coolers, waterTubes) {
    super(brand, model, memory)
    this.coolers = coolers;
    this.waterTubes = waterTubes;
  }
  runCoolingSystem() {
    console.log(`${this.brand} ${this.model} with ${this.memory}GB is now running. ${this.coolers} coolers and ${this.waterTubes} water tubes are cooling the Videocard.`);
  }
}

const videoCardWithCoolingSystem = new VideocardWithCooling("NVidea", "GTX1660", 4, 5, 6);

