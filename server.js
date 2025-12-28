const express = require('express')

const app = express();

app.use(express.static('public'));

app.get('/',function(req,res){
    res.sendFile(__dirname + '/views/index.html')
}
)


app.get('/about',function(req,res){
    console.log(__dirname)
    res.sendFile(__dirname + '/views/about.html')
})
 
app.get('/test',function(req,res){
    res.send('<p>sucess</p>');
})

app.listen(4000,function(){
    console.log('yayy')
})
 
