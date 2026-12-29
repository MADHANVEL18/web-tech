let msg = document.getElementById("message");

document.getElementById("regform").addEventListener("submit", async function (event) {
    event.preventDefault();

    let form = event.target;
    let data = new FormData(form);

    let jsondata = Object.fromEntries(data.entries());
    try {

        let request = await fetch("https://webhook.site/a900d2db-72ee-45cf-a3df-54b97d9825a6",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(jsondata)
            }
        )
        let response = await request.json();
        msg.innerHTML = "Form Submitted Successfully <br>" + response.ststatus + "<br>" + response.message;
        msg.style.color = "green";
        console.log(response.status);
        console.log(response.ok);


    }
    catch (error) {
        msg.textContent = "Form Not Submitted successfully" + error;
        console.log(error);
        msg.style.color = "red";

    }
})