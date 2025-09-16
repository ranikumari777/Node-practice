const http=require('http');

const server=http.createServer(function(req,res){
    console.log(req.url,req.headers,req.method);
    setImmediate.headers = {
        'Content-Type': 'text/plain'
    };
    
    res.write(`
        
        <html>
        <head><title>My First Page</title></head>
        <body>
        <h1>Welcome to the Node.js server</h1>
        <form action="/product" method="POST">
        <input type="text" name="product" placeholder="Enter product name">
        <button type="submit">Submit</button>
        </form>
        </body>
        </html>
            `);
})

const port = 4000;
server.listen(port,()=>{
    console.log(`Server is running is port http://localhost:${port}`);
})