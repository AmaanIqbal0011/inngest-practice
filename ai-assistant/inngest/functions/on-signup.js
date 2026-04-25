import {inngest} from "../client.js"
import User from "../../models/user.js"
import { NonRetriableError } from "inngest"
import {sendMail}from "../../utilis/mailer.js"

export const onUserSignup = inngest.createFunction(
    {
        id: "on-user-signup",
        retries: 2,
        triggers: [{ event: "user/signup" }],
      },
    async ({event,step}) => {
        try {

            const {email} = event.data
            const user=await step.run("get-user-email",async () => {
               const userObject = await User.findOne({email : email})
               if(!userObject) {
                throw new NonRetriableError("User no longer exists in our database")
               }
               return userObject
            })
            await step.run("send-welcome-email",async () => {
                const subject = "Welcome to the app"
                const message = `hi
                \n\n
                Thanks for signing up`

                await sendMail(user.email, subject, message)

            })
            return {success : true}

        } catch (error) {
            console.log("Error in onUserSignup: ", error.message);
           return {success : false};
        }
    }
)