import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import bcrypt from "bcryptjs";
import { sendVerificationEmail } from "@/helpers/sendVerificationEmail";

export async function POST(request: Request) {
    await dbConnect();
    try {
        const { username, email, password } = await request.json()

        //verifying if the user already exists
        const existingVerifiedByUsername = await UserModel.findOne({
            username,
            isVerified: true
        })

        if (existingVerifiedByUsername) {
            return Response.json({
                success: false,
                message: "Username already exists"
            }, { status: 400 })
        }

        const existingUserByEmail = await UserModel.findOne({
            email
        })

        const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();

        if (existingUserByEmail) {
            if(existingUserByEmail.isVerified){
                return Response.json({
                    success: false,
                    message: "User with this email already exists"  
                }, { status: 400 })
            }else{
                const hashedPassword = await bcrypt.hash(password, 10);
                //if forgot password then we can update the password and verify code and expiry time
                existingUserByEmail.password = hashedPassword;
                existingUserByEmail.verifyCode = verifyCode;
                existingUserByEmail.verifyCodeExpiry = new Date(Date.now() + 3600000) // 1 hour from now    

                await existingUserByEmail.save();
            }   

        } else {
            // hash the password
            const hashedPassword = await bcrypt.hash(password, 10);

            const expiryDate = new Date()   // here expirydate is returining thr objet which can be changed which is refereenced 
            expiryDate.setHours(expiryDate.getHours() + 1)

            const newUser = new UserModel({
                username,
                email,
                password: hashedPassword,
                verifyCode,
                verifyCodeExpiry: expiryDate,
                isVerified: false,
                isAcceptingMessages: true,
                messages: []
            })
            await newUser.save()


        }
        //send verification email
        const emailResponse =  await sendVerificationEmail(email, username, verifyCode)

        if(!emailResponse.success){
            return Response.json({
                success:false,
                message: emailResponse.message
            },{status:500})
        }

        return Response.json({
            success: true,
            message: "User registered successfully. Please check your email for the verification code."
        },{status:201})

    } catch (error) {
        console.error("Error during sign-up:", error);
        return Response.json(
            {
                success: false,
                message: "An error occurred during sign-up. Please try again later."
            },
            {
                status: 500
            }
        )
    }
}