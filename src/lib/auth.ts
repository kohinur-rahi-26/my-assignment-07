import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.MONGO_URI as string);
const db = client.db("bazar-order");

export const auth = betterAuth({
     emailAndPassword: { 
    enabled: true, 
    autoSignIn:false
  }, 
   socialProviders: { 
    github: { 
      clientId: process.env.GITHUB_CLIENT_ID as string, 
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string, 
     
    }, 
    google: { 
      clientId: process.env.GOOGLE_CLIENT_ID as string, 
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
       scope: ["openid", "email", "profile"], 
    }, 
  }, 
  database: mongodbAdapter(db, {
    client,
  }),
});