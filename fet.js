export async function execute() {
    let d = {
        "venkie": 5050
    }
    try {
        let a = await fetch("https://webhook.site/652cdace-f219-4667-b095-c1df0746f015", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(d)
        });

        if (!a.ok) {
            throw new Error("Request Faild " + a.status);
        }
        let data = await a.json();
        console.log(data);
        console.log(a.status);
        console.log(a.ok);
        console.log(JSON.stringify(data));
    }
    catch (error) {
        console.log(error.message);
    }
}
