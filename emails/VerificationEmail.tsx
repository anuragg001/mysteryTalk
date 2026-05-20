import {
    Html,
    Head,
    Font,
    Preview,
    Heading,
    Row,
    Section,
    Text,
    
} from "@react-email/components";

interface VerificationEmailProps {
    username: string;
    otp: string;
}

export default function VerificationEmail({ username, otp}:VerificationEmailProps){
    return(
        <Html lang="en" dir="ltr">
            <Head>
                <title> Verification Code</title>
                <Font 
                fontFamily="Roboto"
                fallbackFontFamily="Verdana"
                webFont ={{
                    url: "https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap",
                    format: "woff2",
                }}
                fontWeight={400}
                fontStyle="normal"
                />
            </Head>
            <Preview> Here&apos;s Your verification code is {otp}</Preview>
            <Section>
                <Row>
                    <Heading as="h2">
                        Hello {username},
                    </Heading>
                </Row>
                <Row>

                <Text>
                    Thank You for registering with us! Your verification code is {otp}. Please enter this code to verify your email address and complete the registration process.
                </Text>
                </Row>
                <Row>
                    <Text>{otp}</Text>
                </Row>
                <Row>
                    <Text>
                        If you did not request this code, please ignore this email. This code will expire in 10 minutes for security reasons.
                    </Text>
                </Row>
            </Section>
        </Html>
    )
}