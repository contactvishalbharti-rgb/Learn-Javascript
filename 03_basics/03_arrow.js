function addtwo(a, b){
    return a + b
}
// console.log(addtwo(3, 4))

//  const addTwo= function(a, b){
//     return a + b
// }
// console.log(addTwo(3, 4))
// const addTwo= (a, b)=>{
//     return a + b
// }
// console.log(addTwo(3, 4))

// const addTwo= (a, b)=> a + b
// console.log(addTwo(3, 4))

// const addTwo= (a, b)=> ({username: "hitesh"})
// console.log(addTwo(3, 4))

const user = {
    username: "hitesh",
    price: 999,

    welcomeMessage: function() {
        console.log(`${this.username} , welcome to website`);
        console.log(this);
    }
}
// user.welcomeMessage();
// user.username = "Vishal"
// user.welcomeMessage();
// console.log(user.username)

// console.log(this)

// function chai(){
//     let username = "Vishal"
//     console.log(this.username)
// }
// chai()
const chai= ()=>{
    let username = "Vishal"
    console.log(this.username)
}
chai()