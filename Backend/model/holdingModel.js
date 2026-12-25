const {model}= require("mongoose");
const {HoldingSchema}= require('../schema/holdingSchema');
const HoldingModel= new model("holding", HoldingSchema);
module.exports= {HoldingModel};