const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { listingSchema,reviewSchema } = require("../schema.js");
const ExpressError = require("../utils/ExpressError.js");
const { isLoggedIn } = require("../middleware.js");

const validateListing = (req,res,next) => {
  let { error } = listingSchema.validate(req.body);
  console.log(error);
  if(error){
    let errMsg = error.details.map((el) =>{
      return el.message;
    }).join(",");
    throw new ExpressError(400,errMsg);
  }else{
    next();
  }
}

router.use((req,res,next) =>{
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

router.get("/", wrapAsync(async (req, res, next) => {
  const AllListings = await Listing.find({});
  return res.render("listings/index", { AllListings });
}));

router.get("/new",isLoggedIn, (req, res, next) => {
  return res.render("listings/new");
});

router.get("/:id", wrapAsync(async (req, res, next) => {
  let { id } = req.params;
  const listing = await Listing.findById(id).populate("reviews");
  if(!listing){
    req.flash("error","Listing Not Found!");
    return res.redirect("/listings");
  }
  return res.render("listings/show", { listing });
}));

router.post("/",validateListing,isLoggedIn, wrapAsync(async (req, res, next) => {
  console.log(req.user);
  let listing = req.body.listing;
  if (!listing.title) {
    console.log("Adding default title");
    title = undefined;
  }
  if (!listing.description) {
    console.log("Adding default description");
    description = undefined;
  }
  if (!listing.image) {
    console.log("Adding default image");
    image = undefined;
  }
  if (!listing.price) {
    console.log("Adding default price");
    price = undefined;
  }
  if (!listing.location) {
    console.log("Adding default location");
    location = undefined;
  }
  if (!listing.country) {
    console.log("Adding default country");
    country = undefined;
  }
  let newListing = Listing(listing);
  req.flash("success","New Listing Created!");
  await newListing.save();
  return res.redirect("/listings");
}));

router.get("/:id/edit",isLoggedIn, wrapAsync(async (req, res, next) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  return res.render("listings/edit", { listing });
}));

router.put("/:id",validateListing,isLoggedIn, wrapAsync(async (req, res, next) => {
  let { id } = req.params;
  let { listing } = req.body;
  await Listing.findByIdAndUpdate(id, listing);
  if(!listing){
    req.flash("error","Listing Not Found!");
    return res.redirect("/listings");
  }
  req.flash("success","Listing Updated!");
  return res.redirect("/listings");
}));

router.delete("/:id",isLoggedIn, wrapAsync(async (req, res, next) => {
  let { id } = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);
  console.log(deletedListing);
  req.flash("success","Listing deleted!");
  return res.redirect("/listings");
}));

module.exports = router;
