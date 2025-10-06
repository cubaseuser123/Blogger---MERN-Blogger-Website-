const { NextResponse } = require("next/server");
import {writeFile} from 'fs/promises';
import connectDb from '@/lib/config/db.js';
import blogModel from '@/lib/models/blog-model.js';


const LoadDB = async ()=>{
    await connectDb();
}

LoadDB();

export async function GET(request){
    
    return NextResponse.json({msg:'API is working'})
} 

export async function POST(request){
    const formData = await request.formData();
    const timestamp = Date.now();
    const image = formData.get('image');
    const imageByteData = await image.arrayBuffer();
    const buffer = Buffer.from(imageByteData);
    const path = `./public/${timestamp}_${image.name}`;
    await writeFile(path,buffer);
    const imageURL = `/${timestamp}_${image.name}`;
    const blogData = {
        title : `${formData.get('title')}`,
        description : `${formData.get('description')}`,
        category : `${formData.get('category')}`,
        author : `${formData.get('author')}`,
        image:`${imageURL}`,
        authorImg : `${formData.get('authorImg')}`
    }

    await blogModel.create(blogData);
    console.log("Blog Has Been Saved");
    return NextResponse.json({success:true, msg:'Blog has been added'})
}