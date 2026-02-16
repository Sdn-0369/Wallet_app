const express = require("express");
const mongoose = require("mongoose");
const { authmiddleware } = require("../middleware");
const { startSession } = require("mongoose");
const {Account} = require("../db");

const router = express.Router();

router.get("/balance",authmiddleware,async(req,res)=>{
  const account = await Account.findOne({
    userID: req.userID
  });
  res.json({
    balance:account.balance
  })
});

router.post("/transfer",authmiddleware,async(req,res)=>{
  const session = await mongoose.startSession();

  session.startTransaction();

  const {amount , to} =req.body;//amount and to is extracted from body

  const account = await Account.findOne({userID :req.userID}).session(session);

  if(!account || account.balance<amount){
    await session.abortTransaction();
    return res.status(400).json({
      message:"Insufficient Balance"
    });
  }

  const toAccount = await Account.findOne({userID:to}).session(session);

  if(!toAccount){
    await session.abortTransaction();
    return res.status(400).json({
      message:"Invalid Account"
    })
  }

  await Account.updateOne({userID:req.userID},{$inc:{balance:-amount}}).session(session);
  await Account.updateOne({userID:to},{$inc:{balance:amount}}).session(session);

  await session.commitTransaction();

  res.json({
    message:"Transfer Successfull"
  });
});

module.exports = router;