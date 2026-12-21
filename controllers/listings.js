
const Listing = require("../models/listing");


const index = async (req,res) => {
    const allListings = await Listing.find();
    console.log(allListings);
    res.render("listings/index.ejs", {
        listings: allListings , 
    });
};


const showNewForm = (req,res) => {
    res.render("listings/new.ejs");
};


const create = async (req,res) => {
    if (req.body.image === "")
        delete req.body.image;
    const createdListing = await Listing.create(req.body);
    console.log(createdListing);
    res.redirect("/listings");
};


const show = async (req,res) => {
    console.log(req.params.listingId);
    const foundListing = await Listing.findById(req.params.listingId);
    if (foundListing === "")
        return res.render("error.ejs", {
            message: "Listing not found" , 
        });
    res.render("listings/show.ejs", {
        listing: foundListing , 
    });
};


const edit = async (req,res) => {
    const foundListing = await Listing.findById(req.params.listingId);
    console.log(foundListing);
    if (foundListing === "")
        return res.render("error.ejs", {
            message: "Listing not found" , 
        });
    res.render("listings/edit.ejs", {
        listing: foundListing , 
    });
};


const update = async (req,res) => {
    const foundListing = await Listing.findById(req.params.listingId);
    console.log(foundListing);
    if (foundListing === "")
        return res.render("error.ejs", {
            message: "Listing not found" , 
        });

    const updatedListing = await Listing.findByIdAndUpdate(req.params.listingId, req.body);
    res.redirect(`/listings/${req.params.listingId}`);
};


const deleteListing = async (req,res) => {
     const foundListing = await Listing.findById(req.params.listingId);
    console.log(foundListing);
    if (foundListing === "")
        return res.render("error.ejs", {
            message: "Listing not found" , 
        });

    await Listing.findByIdAndDelete(req.params.listingId);
    res.redirect("/listings");
};


module.exports = {
    index ,
    showNewForm , 
    create , 
    show , 
    edit , 
    update , 
    deleteListing , 
};