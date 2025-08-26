const express = require('express')
const router = express();

const Menu = require('./../models/menu');

router.get('/',async (req, res)=>{
    try{
        const data = await Menu.find();
        console.log('Data Fatch');
        res.status(200).json(data);
    }catch(error){
        console.log("Error in Data Fatching");
        res.status(404).json({error:'Internal Server Error'});
    }
});

router.post('/',async(req, res)=>{
    try{
        const menuData = req.body;
        const newMenu = new Menu(menuData);

        const menuResponse = await newMenu.save();
        res.status(200).json(menuResponse);

    }catch(error){
        res.status(404).json({error:'Internal Server Error'});
    }
});

router.get('/:testeType',async(req, res)=>{
    try{
        const testeType = req.params.testeType;
        if(testeType == 'sweet' || testeType == 'sour' || testeType == 'spaicy'){
            const testResponse = await Menu.find({test : testeType});
            res.status(200).json(testResponse);
        }else{
            res.status(404).json("Invalide Work Type");
        }
    }catch(error){
        console.log('Error in Data fathing', error);
        res.status(404).json('Internal Server Error...');
    }
});

module.exports= router;
