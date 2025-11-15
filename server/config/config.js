import mongoose from 'mongoose'
const db= async ()=>{
    await mongoose.connect('mongodb://localhost:27017/testDB', { 
    useNewUrlParser: true, 
    useUnifiedTopology: true 
})
.then(() => console.log('MongoDB Connected!'))
.catch(err => console.log('Error:', err));
};
 
export default db;