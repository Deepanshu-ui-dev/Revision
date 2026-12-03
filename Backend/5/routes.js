const http= require(http);

const server = http.createServer((req,res)=>{
    const url= req.url;

    if(url==='/'){
        res.writeHead(200,{"Content-Type":"text/html"});
        res.end("<h1>Welcome to the Home Page</h1>");
    }else if( url==='/projects'){
        res.writeHead(200,{"Content-Type":"text/html"});
        res.end("<h1>Welcome to the Projects Page</h1>");
    }else{
        res.writeHead(404,{"Content-Type":"text/html"});
        res.end("<h1>404 Page Not Found</h1>");
    }
});


const PORT=3000;

server.listen(PORT,()=>{
    console.log(`Server running at http://localhost:${PORT}`);
});