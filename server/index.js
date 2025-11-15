import cors from 'cors'
import express, { response } from 'express'
import dotenv from 'dotenv'
import axios from 'axios'
import  usermodel  from './model/usermodel.js'
import FormData from 'form-data'
import  jwt  from 'jsonwebtoken'
import  db  from './config/config.js'

const app=express();
dotenv.config();

 app.use(cors());
 app.use(express.json()); 
 const key=process.env.My_KEY;
 db();
   app.get("/",(req,res)=>{
 res.send('hello world')
   })
    

    
   app.post('/auth', async (req,res)=>{
       
       const {data ,action}=req.body
     try {
      if(action=="signup"){
        const isEmailExist = await usermodel.findOne({ email: data.email });
        
        try {

        if(isEmailExist){
          return res.status(500).send({message:"user alrdy exists  "})

        }
          const user=new usermodel({
            username:data.username,
            password:data.password,
            email:data.email
          })
          const savedUser = await user.save();
          console.log("signup sucess")
          const token = jwt.sign({ username:user.username }, key, { expiresIn: "1h" });
          res.send({status:200,message:" sign up sucess",token})

        } catch (error) {
          console.log(error.message);
          res.send({message:error.message})
        }

      }
      else{
        
        const { data } = req.body;  // Destructuring to extract data from the body of the request.

const verifyuser = async (useremail) => {
  try {
    const isuser = await usermodel.findOne({ email: useremail });  // Find user by email
    if (isuser) {
      const credit=isuser.credit

      const token = jwt.sign({ username:isuser.username ,credit:credit}, key, { expiresIn: "1h" });
      return res.status(200).send({ message: "sign in success", username: isuser.username,token,credit });
    } else {
      return res.status(400).send({ message: 'user not found' });  // If user doesn't exist
    }
  } catch (error) {
    return res.status(400).send({ message: 'something went wrong' });  // If there's any error in the try block
  }
};

verifyuser(data.email);  // Calling the function with the email provided in the request body

      }

     } catch (error) {
            res.status(400).send({ message: "Data not found in the request body" });

     }
    
    } )

     app.post('/history', async (req,res)=>{
      const {username}=req.body;
      if(!username){
        res.status(401).send({message:'unauthorized'});
      }
      try{ 

      

        const user=await usermodel.findOne({username:username})
        if (!user) {
          return res.status(404).json({ error: "User not found" });
        }
        console.log(user.credit)
        const credit=user.credit
        const history=user.history;
        if (history.length === 0) {
          return res.status(200).json({ message: "No history found for this user" });
        }
         res.status(200).send({
         history: history.map(entry => ({
          credit:credit,
        prompt: entry.prompt,
        imageUrl: entry.imageUrl,
        createdAt: entry.createdAt
      }))
    });

  } catch (error) {
    console.error("Error fetching history:", error);
    res.status(500).send({ error: "Server error" });
  }
     }) 



    app.post('/image', async (req, res) => {
    
      const { prompt,token } = req.body;
      console.log(prompt)
      console.log(token);
      if(!prompt || !token){
        res.status(500).send({message:"user required"});
      }

      const user = await usermodel.findOne({ username: token }).lean();
      if (!user) {
        console.log("User not found");
        return res.status(404).json({ error: "User not found" });
      }

      const formData = new FormData();
      formData.append('prompt', prompt);
       if(user.credit>0 ){
       
        axios.post('https://clipdrop-api.co/text-to-image/v1', formData, {
          headers: {
              'x-api-key': process.env.IMAGE_API,
              ...formData.getHeaders(), // Include correct headers for FormData
          },
          responseType: 'arraybuffer',
      })
      .then(async (response) => {
        console.log('api')
          const image64 = Buffer.from(response.data, 'binary').toString('base64');
          const resultImage = `data:image/png;base64,${image64}`;
          const updatedUser = await usermodel.findOneAndUpdate(
            { username: token },
            { 
              $inc: { credit: -1 },
              $push: { 
                history: { 
                  prompt: prompt,        // Add prompt field
                  imageUrl: resultImage, // Add the generated image URL
                  createdAt: new Date()  // Add the creation date
                }
              }
            },
            { returnDocument: "after" }
          );
          

          if (!updatedUser) {
            return res.status(500).json({ error: "Failed to update users data" });
          }
          res.status(200).send({ message: 'Image generated', resultImage,credit:updatedUser.credit });
      })
      .catch((error) => {
          console.error('Error generating image:', error.message);
          res.status(500).send({ message: 'Failed to generate image', error: error.message });
      });
  

       
} else{
  if(user.credit==0 || users.credit<0){
    res.status(200).send({message:'you finish your creit'});
  }
}
});
      

 app.listen(1000,(req,res)=>{
  console.log('lisitning ');

 })
