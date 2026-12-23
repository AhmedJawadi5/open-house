const Listing = require('../models/listing')

const create = async (req, res) => {
    const foundListing = await Listing.findById(req.params.listingId)
    if (!foundListing) {
        return res.render('error.ejs', { message: 'Listing not found.' })
    }

    if (!foundListing.owner) {
        return res.render('error.ejs', { message: 'This listing needs an owner first.' })
    }

    req.body.author = req.session.user._id

    foundListing.questions.push(req.body)
    await foundListing.save()
    res.redirect(`/listings/${req.params.listingId}`)
}

module.exports = {
    create , 
}
