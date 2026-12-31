const  { UsersModel : User }  = require("../model/UsersModel");
console.log(User);
const { createSecretToken } = require("../utils/SecretToken");
const bcrypt = require("bcryptjs");

module.exports.Signup = async (req,res) => {
     console.log("SIGNUP ROUTE REACHED!");
    console.log("Received data:", req.body);
    try{
        const { email , password , username , createdAt } = req.body;
       const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.json({ message: "User Already Exists" });
    }

        const user = await User.create ( {email , password ,username , createdAt});
         const token = createSecretToken(user._id);
        res.cookie("token", token, {
            withCredentials: true,
            httpOnly: false,
        });
        res
        .status(201)
        .json({ message: "User signed in successfully", success: true, user });
        
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Signup failed", error: error.message });
    }
};

module.exports.Login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user by email
        const user = await User.findOne({ email });

        if (!user) {
            return res.json({
                message: "User not found",
                success: false
            });
        }

        // Compare entered password with hashed password
        const auth = await bcrypt.compare(password, user.password);

        if (!auth) {
            return res.json({
                message: "Incorrect password",
                success: false
            });
        }

        // Generate token
        const token = createSecretToken(user._id);

        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax"
        });

        return res.status(200).json({
            message: "Login successful",
            success: true
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Login failed",
            success: false
        });
    }
};

module.exports.Logout = (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: false,
        sameSite: "lax"
    });

    res.status(200).json({
        success: true,
        message: "Logged out successfully"
    });
};