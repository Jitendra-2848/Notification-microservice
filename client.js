const run = async()=>{
    for(let i = 0; i < 100; i++){
        fetch("http://localhost:8001/login", {
            headers: {
                "Content-Type": "application/json"
            },
            method: "POST",
            body: JSON.stringify({
                email: `jitendra${i}@gmail.com`
            })
        })
    }
    console.log("sended");
}

run();