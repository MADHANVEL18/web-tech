function execute(event){
    event.preventDefault();
    let a = document.getElementById("username").value;
    let b = document.getElementById("dept").value;
    let c = document.getElementById("studentid").value;
    

    document.getElementById("dettitle").style.display = "block";

    document.getElementById("op1").textContent = "Name : "+a;
    document.getElementById("op2").textContent = "Department : " +b;
    document.getElementById("op3").textContent = "Student ID : "+c;
    let newele = document.createElement("p");
    newele.textContent = "Your form Submitted successfully";
    document.getElementById("dettitle").appendChild(newele);   
    document.getElementById("form-inp").remove( );
}

let form = document.getElementById("form-inp");
let btn = document.getElementById("btn");

form.addEventListener("input",function() {
    btn.disabled = !form.checkValidity();
})

document.getElementById("form-inp").addEventListener("submit",execute)

document.querySelectorAll("label").forEach(a => {
    console.log(a.textContent);
})


// btn.addEventListener("mousedown",function (){
//     alert("warning");
// });
// btn.addEventListener("mouseup",function (){
//     alert("good");
// });


// document.addEventListener("dragstart",function(event){
//     event.preventDefault();
// });