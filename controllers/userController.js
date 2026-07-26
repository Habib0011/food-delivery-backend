import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import validator from "validator"

// login user
const loginUser = async (req, res) => {
    const { email, password } = req.body
    try {
        const user = await userModel.findOne({ email })
        if (!user) {
            return res.json({ success: false, message: "user dosent't exsit" })
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.json({ success: false, message: "invalid credentials" })
        }
        const token = createToken(user._id)

        res.json({
            success: true,
            token,
            user: {
                name: user.name,
                email: user.email
            }
        })


    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "error" })

    }

}
// jwt token
const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET)
}
// register user
const registerUser = async (req, res) => {
    const { name, email, password } = req.body
    try {
        const exsits = await userModel.findOne({ email })
        // checking is user already exsits
        if (exsits) {
            return res.json({ success: false, message: "user already exsits" })
        }

        // validating email and strong pw
        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "please enter a valid email" })

        }
        if (password.length < 8) {
            return res.json({ success: false, message: "please enter a strong password" })
        }
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const newUser = new userModel({
            name: name,
            email: email,
            password: hashedPassword
        })

        const user = await newUser.save()

        const token = createToken(user._id)

        res.json({
            success: true,
            token,
            user: {
                name: user.name,
                email: user.email
            }
        })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "error" })

    }

}

export { loginUser, registerUser }