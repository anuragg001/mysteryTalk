import { Resend } from "resend";
import VerificationEmail from "../../emails/VerificationEmail";

//stadnrirdize the api response for the client
import { ApiResponse } from "@/types/ApiResponse";
import { resend } from "@/lib/resend";
import { url } from "inspector";

export async function sendVerificationEmail(
    email: string,
    username: string,
    verifyCode: string
):Promise<ApiResponse>{
try {

    await resend.emails.send({
        from: "you@example.com",
        to: email,
        subject: 'Your Verification Code',
        react: VerificationEmail({ username, otp: verifyCode }),
    })
     return {
        success:true,
        message: "Verification email sent successfully.", 
    }
    
} catch (error) {
    console.error("Error sending verification email:", error);
    return {
        success:false,
        message: "Failed to send verification email. Please try again later.", 
    }
}

}