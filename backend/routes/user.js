const express = require("express");
const zod = require("zod");
const router = express.Router();
const { User,Account } = require("../db") //here i just need the User variable so i destructured it and imported it/
const {JwtSecret} = require("./config")
const jwt = require("jsonwebtoken")
const { authmiddleware } = require("../middleware");

console.log("User model:", User);
console.log("Account model:", Account);

const signupSchema = zod.object({
  username: zod.string().email(),
  password: zod.string().min(6),
  firstName: zod.string().min(1),
  lastName: zod.string().min(1)

})

router.post("/signup", async (req, res) => {

  const body = req.body;
  const obj = signupSchema.safeParse(req.body);
  if (!obj.success) {
    return res.json({
      message: "incorrect input"
    })
  }

  const existingUser = await User.findOne({
    username: req.body.username
  })

  if (existingUser) {
    return res.status(411).json({
      message: "email already taken / incorrect input"
    })
  }

  const newUser = await User.create(body);
  const userId = newUser._id;

  await Account.create({
    userID:userId,
    balance : 1 + Math.random()*100
  })

 

  const token = jwt.sign({
    userID:userId
  }, JwtSecret);
  res.json({
    message: "user created succesfully",
    token: token
  });

})


const signinSchema = zod.object({
  username: zod.string(),
  password: zod.string()
})

router.post("/signin", async (req, res) => {

  const { success } = signinSchema.safeParse(req.body);
  if (!success) {
    res.json({
      message: "invalid inputs"
    })
  }

  const user = await User.findOne({
    username: req.body.username,
    password: req.body.password
  })

  if (user) {
    const token = jwt.sign({
      userID: user._id
    }, JwtSecret);
    return res.json({ token: token })
  }

  res.status(411).json({
    message: "either your username or password is incorrect"
  })

})

const updateBody = zod.object({
  password: zod.string().optional(),
  firstName: zod.string().optional(),
  lastName: zod.string().optional(),
})

router.put("/", authmiddleware, async (req, res) => {
  const obj = updateBody.safeParse(req.body)
  if (!obj.success) {
    res.status(411).json({
      message: "error while updating information"
    })
  }

  await User.updateOne({ _id: req.userID }, req.body);

  res.json({
    message: "your credentials has been updated successfully"
  })

})

router.get("/bulk", async (req, res) => {
  const filter = req.query.filter || "";

  const users = await User.find({
    $or: [{
      firstName: {
        $regex: filter
      }},
      
     { lastName: {
        $regex: filter
      }
    }]
  })

  res.json({
    user:users.map(user =>({
      username:user.username,
      firstName:user.firstName,
      lastName:user.lastName,
      _id:user._id
    }))
  })
})
module.exports = router;
