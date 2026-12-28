document.getElementById("regform").addEventListener("submit", async function (event) {
    event.preventDefault();

    let form = event.target;
    let formdata = new FormData(form);

    let data = Object.fromEntries(formdata.entries());
    data.skill = formdata.getAll("skill");

    try {
        let request = await fetch("https://webhook.site/652cdace-f219-4667-b095-c1df0746f015", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })

        let response = await request.text();
        console.log(response);
        document.getElementById("message").textContent = "Form Submitted Successfully";
        let para = document.createElement("p");
        para.textContent = response;
        document.getElementById("message").appendChild(para);
    }
    catch (error) {
        console.log(error)
        document.getElementById("message").textContent = "Form Not submitted";
    }
})