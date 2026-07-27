import jwt from "jsonwebtoken";

const adminLogin = async (req, res) => {

    const { email, password } = req.body;

    try {

        if (
            email === process.env.ADMIN_EMAIL &&
            password === process.env.ADMIN_PASSWORD
        ) {

            const token = jwt.sign(
                { email },
                process.env.JWT_SECRET
            );

            return res.status(200).json({
                success: true,
                token
            });

        }

        return res.status(401).json({
            success: false,
            message: "Invalid admin credentials"
        });


    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Internal server error"
        });

    }

};

export { adminLogin };
