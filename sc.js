// var a = {
//     "nam dfee":"arun",
//     "age":25
// };

// console.log(a);

// var b = 10;

// console.log(a==10,a==10);
// console.log(a===10,  b===10);


// for(let  i of Object.keys(a)){
//     console.log(i);
// }

// for(let i in a){
//     console.log(i);
// }

// var a = ["Apple", "Mango", "Orange"];

// for (let i in a) {
//     console.log(i);
// }

// for (let i of a) {
//     console.log(i);
// }

// a.forEach((x,y)=>console.log(x,y));



// let add = (a,b)=>{
//     console.log(a+b);
// }


// add(343,14);


// function fun1(){
//     let a = 0;
//     return function(){
//         a+=1;
//         console.log(a);
//     };
// }

// let f = fun1();

// f();
// f();
// f();




// class baseclass {
//     constructor(uname, age) {
//         this.uname = uname;
//         this.age = age;
//     }
//     display() {
//         console.log(`Hi there ${this.uname}, so your age is ${this.age}`);
//     }
// }

// class greed extends baseclass {
//     constructor(sub,name,age){
//         super(name,age);
//         this.sub=sub;
//     }
//     greets(){
//         console.log("Hi there");
//     }
//     subj(){
//         console.log(`so you like ${this.sub}`);
//         super.display();
//     }
// }

// let b = new greed("cs","arun",24);

// b.greets();
// b.subj();


// interface person {
//     name:String,
//     age:Number,
//     dis():void
// }


// abstract class animal{
//     abstract sound():void;

//     eat(){
//         console.log("Eating");
//     }
// }

// class cow extends animal{
//     sound(){
//         console.log("moo");
//     }
// }



// let b = {
//     name:"venkie",
//     age:25,
//     sub:"cs"
// }


// let a =JSON.stringify(b);
// let c = JSON.parse(a);
// console.log(b);
// console.log(a);
// console.log(c);



// let a = ["python","html","js"];

// console.log(JSON.stringify(a));

// let  c = 0;
// setInterval(()=>{
//     console.log("hello "+c);
//     c++;
// },3000);

// setTimeout(()=>{
//     console.log("timeout");
// },30000);

// setInterval(()=>{
//     let d = new Date();
//     console.log(d.toLocaleTimeString("en-GB"));
//     console.log(d.toLocaleString());
// },1000);


// console.log("hello world");
// setTimeout(()=>{
//     console.log("hi there");
// },3000);

// console.log("nice to meet you")



// let a = new Promise(function (resolve, reject) {
//     resolve("success");
//     reject("fail");
// }).then(function (res) {
//     console.log(res);
// }).catch(function (rej) {
//     console.log(rej);
// });


// function login(username, password) {
//     return new Promise((resolve, reject) => {

//         setTimeout(() => {
//             if (username == "venkie" && password == "123") {
//                 resolve("logged in ");
//             }
//             else {
//                 reject("failed");
//             }
//         }, 3000);
//     })
// }

// login("venkie","123").then((res)=>{console.log(res);}).catch((rej)=>{console.log(rej);}).finally(()=>console.log("completed"));



// let a = Promise.resolve("success")

// a.then((res) => console.log(res)).catch((rej) => console.log(rej)).finally(()=>console.log("completed"));


// Promise.resolve(10)
// .then((a)=>{
//     console.log(a);
//     return a + 10;
// })
// .then((b)=>{
//     console.log(b);
//     return b + 10;
// })
// .then((c)=>{
//     console.log(c);
// });





// let a = Promise.resolve("ok 1");
// let b = Promise.resolve("ok 2");
// let c = Promise.resolve("ok 3");


// Promise.all([a,b,c]).then((res)=>{console.log(res);}).catch((req)=>{console.log(req)});
// Promise.allSettled([a,b,c]).then((res)=>{console.log(res);}).catch((req)=>{console.log(req)});







// function login(us,pw){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{
//             if (us=='venkie' && pw=='123'){
//                 res("success");
//             }
//             else{
//                 rej("busted");
//             }
//         },3000);
//     })
// }

// async function execute(){
//     try{
//         let a = await login("venkie","1234");
//         console.log(a);
//     }
//     catch(err){
//         console.log(err);
//     }
// }

// execute();


