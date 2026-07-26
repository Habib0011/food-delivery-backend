import jwt from "jsonwebtoken";


const adminLogin = async (req, res) => {


    const { email, password } = req.body;


    try {


        if (
            email === process.env.ADMIN_EMAIL &&
            password === process.env.ADMIN_PASSWORD
        ) {


            const token = jwt.sign(
                {
                    email
                },
                process.env.JWT_SECRET
            );


            return res.json({

                success: true,

                token

            });


        }
        else {


            return res.json({

                success: false,

                message: "Invalid admin credentials"

            });


        }



    }
    catch (error) {


        console.log(error);


        res.json({

            success: false,

            message: "Error"

        });


    }


}



export { adminLogin };
