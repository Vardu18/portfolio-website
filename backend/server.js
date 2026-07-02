const express=require('express');
const cors=require('cors');
const app=express();
app.use(cors());
app.get('/projects',(req,res)=>res.json([
{id:1,title:'Portfolio Website'},
{id:2,title:'Lost & Found System'},
{id:3,title:'INGRES AI Chatbot'}
]));
app.listen(3000,()=>console.log('Server running'));