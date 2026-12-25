const {model}=require("mongoose");
const {PositionsSchema}= require('../schema/positionsSchema');
const PositionsModel= new model("positions", PositionsSchema);
module.exports={PositionsModel};

