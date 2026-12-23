const mongoose = require("mongoose");


const questionSchema = new mongoose.Schema({
    text: {
        type: String,
        required: true
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true });



const listingSchema = new mongoose.Schema( {
    price: {
        type: Number , 
        required: true , 
        min: 0 , 
    },
    streetAddress: {
        type: String , 
        required: true ,
    },
    city: {
        type: String , 
        required: true , 
    },
    size: {
        type: Number , 
        required: true , 
        min: 1 , 
    },
    image: {
        type: String , 
        default: "/images/property-placeholder.svg" , 
    },


    owner: {
        type: mongoose.Schema.Types.ObjectId , 
        ref: "User" , 
        required: true , 
    } , 


    favoritedByUsers: [ {
        type: mongoose.Schema.Types.ObjectId , 
        ref: "Users" , 
    } ] , 


    questions: [questionSchema] , 

}, {timestamps:true} );

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;