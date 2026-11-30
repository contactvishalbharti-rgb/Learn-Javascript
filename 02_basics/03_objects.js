const myKey= Symbol();
const JsUser = {
    name: "Vishal",
    "full name": "Vishal Bharti",
    [myKey]: "Mykeys123",
    age: 24,
    email: "contactvishalbharti@gmail.com",
    lastLoginDays:["Monday", "Tuesday", "Friday"]
}
// console.log(JsUser);
// console.log(JsUser["full name"]);
// console.log(JsUser[myKey]);

JsUser.greeting= function () {
    console.log("Hello JS User")
}
// console.log(JsUser.greeting());
JsUser.greetingTwo= function(){
    console.log(`hello ${this.name}`)
}
console.log(JsUser.greetingTwo())

