const express = require ('express')
const app = express()
const bodyparser = require('body-parser')

app.use(bodyparser.json())
app.use('/', express.static(__dirname + '/'))

app.post('/save-task', function(req, res){
   const taskObj = req.body
   //connect to database
   //save new task in database
   console.log("saved task:",taskObj.task,)
   res.send({savedTask: taskObj.task})
})

app.get('/get-task', function(req, res){
    const tasks = [
        "Write JS code",
        "Go to the gym",
        "Read 10 pages"
    ]
    res.send({tasks: tasks})
})
                
app.listen(3000, function(){
    console.log("app listening in port 3000")
})