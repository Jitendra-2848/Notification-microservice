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

// github 
// linux
// maiven
// docker 
// kuberbunetes
// sonarcubes
// teraform
// rgcd
// ai getops devcops
// aws/azure/cloud
// ci cd
// jenkis
// system architecture
// networking
// data communication
// mlops



// -- need to implement in codebase
// -- chatbot
// -- payment gateway
// -- gateway
// -- refresh token/access token