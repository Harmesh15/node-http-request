const http = require('http');

const server = http.createServer((req,res)=>{
    console.log("server created");
    
    res.setHeader('Content-Type','text/html');

    if(req.url == '/'){
        res.end("Hello World");
    }else if(req.url == '/pizza'){
        res.end("This is your pizza");
    }else if(req.url == '/home'){
        res.end("Welcome home");
    }else if(req.url == '/about'){
        res.end("'Welcome to About Us");
    }else if(res.url=='/node'){
        read.end("Welcome to my Node Js project");
    }else{
        res.end("page not found");
    }

})

let PORT = 8000;
server.listen(PORT,()=>console.log("server started"));

