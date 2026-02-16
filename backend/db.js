const mongoose = require("mongoose");

mongoose.connect(
  "mongodb+srv://subhamdnathh:Database123***@cluster0.vruhtph.mongodb.net/paytm"
).then(()=>{
console.log("connected to db")
}).catch((error)=>{
  console.log("connection error",error)
});

const userSchema = mongoose.Schema({
  username: String,
  password: String,
  firstName: String,
  lastName: String,
});

const User = mongoose.model("User", userSchema);

const accountSchema = mongoose.Schema({
  userID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  balance: {
    type: Number,
    required: true,
  },
});

const Account = mongoose.model('Account',accountSchema);

module.exports = {
  User,
  Account
};

