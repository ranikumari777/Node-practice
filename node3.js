const  http=require('http');

const server=http.createServer(function(req,res){
    console.log(req.url,req.headers,req.method);

    if (req.url==='/')
    {
    res.setHeader('Content-Type','text-plain');
    res.write('<html>');
    res.write('<head><title>My First Page</title></head>');
    res.write('<body><h1>welcome to the nodes js</h1></body>');
    res.write('</html>');
    return res.end();
    }
    else if(req.url==='product')
    {
        res.setHeader('Content-Type','text-plain');
        res.write('<html>');
        res.write('<head><title>Product Page</title></head>');
        res.write('<body><h1>Product List</h1></body>');
        res.write('</html>');
        return res.end();
    }
    res.setHeader('Content-Type','text-plain');
    res.write('<html>');
    res.write('<head><title>My First Page</title></head>');
    res.write('<body><h1>welcome to my chhanel</h1></body>');
    res.write('</html>');
    res.end();
    
  
});

const port = 4000;

server.listen(port,()=>{
    console.log(`Server is running is port http://localhost:${port}`
    );

});