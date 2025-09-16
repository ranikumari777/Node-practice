const  http=require('http');

const server=http.createServer(function(req,res){
    console.log(req.url,req.headers,req.method);

    if (req.url==='/')
    {
    res.setHeader('Content-Type','text-plain');
    res.write('<html>');
    res.write('<head><title>My First Page</title></head>');
    res.write('<body><h1>welcome to the nodes js</h1>')
    res.write('<form action="/product" method="POST">');
    res.write('<input type="text" name="product" placeholder="Enter product name">');
    res.write('<button type="submit">Submit</button>');
    res.write('</form>');
    ('</body>');
    res.write('</html>');
    return res.end();
    }
    else if(req.url==='product'){
         res.setHeader('Content-Type','text-plain');
    res.write('<html>');
    res.write('<head><title>My First Page</title></head>');
    res.write('<body><h1>welcome to my chhanel</h1></body>');
    res.write('</html>');
    res.end();
    }
   
    
  
});

const port = 4000;
server.listen(port,()=>{
    console.log(`Server is running is port http://localhost:${port}`
    );

});