const mongoose = require('mongoose');

const storeSchema = new mongoose.Schema(
    {

        title:{
            type:String
        },
        price:{
            type:Number
        },
        description:{
            type:String
        },
        category:{
            type:String
        },
        image:{
            type:String
        },
        sold:{
            type:Boolean
        },
        dateOfSale:{
            type:String
        }
    },
//   {
//     toJSON: { virtuals: true },
//     toObject: { virtuals: true }
//   }
);

// storeSchema.virtual("toDate").get(function(){
//     return 
// })

const Store = mongoose.model('Store',storeSchema);


module.exports = Store;