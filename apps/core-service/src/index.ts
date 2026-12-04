import express from 'express';

//create and instance from express 
const app = express();

//create the first route for the app
app.get('/', (req, res) => {
    res.send('Hi from the ToDo Server');
})

//start the server 
app.listen(8000, () => {
    console.log('Server is running on port 8000');
})