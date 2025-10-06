import mongoose from 'mongoose';

export const connectDb = async () =>{
    await mongoose.connect('mongodb+srv://aaryantajanpure:MONGODB@123@cluster0.xkngtva.mongodb.net/mern-blog-app');
    console.log('DB Connected');
}

