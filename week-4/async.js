/*What does asynchronous mean in JavaScript?
Things that don't block the execution of the program
 and dont happen at the same time */
let customer = {
    name: "John",
    age: 30,
    phoneNumber: "+256798643256"
};
let jsonString = JSON.stringify(customer);
console.log(jsonString);

let parsedObject = JSON.parse(jsonString);
console.log(parsedObject);

let json = '{"name": "John Doe"}';

let parsedJson = JSON.parse(json);
console.log(parsedJson.name);

console.log("start");
setTimeout(function () {
    console.log("loading...");
}, 3000);
console.log("end")

//  we use fetch to access data from an API or a server. It is an asynchronous operation that returns a promise. The fetch function allows us to make network requests and handle the response once it is received, without blocking the execution of the rest of the code.
// its always fetch then url of your choice in the brackets.
// let response= await fetch('https://jsonplaceholder.typicode.com/todos/1')

fetch('data.json')
    .then(function (response) {
        // It deals with turning the json to a javascript object
        return response.json()// .json is similar to JSON.parse() it turns the json into a javascript object
    })
    .then(function (data) {
        // It deals with the data that is returned from the API
        console.log("Data loaded:", data);
        displayServices(data.services);
        displayTechnicians(data.technicians);
        displayCars(data.cars);
    })
    .catch(function () {
        console.error('Error fetching data:', error);
    })

function displayServices(services) {
    const serviceList = document.getElementById('service-list');

    services.forEach(function (service) {
        console.log(service.name)

        let listItem = document.createElement('li');
        listItem.textContent = service.name + "labour cost:" + service.labourChargeKes;
        serviceList.appendChild(listItem);
    })

}
function displayTechnicians(technicians) {
    const technicianList = document.getElementById('technician-list');

    technicians.forEach(function (technician) {
        console.log(technician.name)

        let listItem2 = document.createElement('li');
        listItem2.textContent = technician.name + "specialization:" + technician.specialization;
        technicianList.appendChild(listItem2);
    })

}
function displayCars(cars) {
    const carList = document.getElementById('car-list');

    cars.forEach(function (car) {
        console.log(car.plate)

        let listItem3 = document.createElement('li');
        listItem3.textContent = car.plate + " - " + car.owner;
        carList.appendChild(listItem3);
    })

}



