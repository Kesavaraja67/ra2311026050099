import axios from "axios";
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(__dirname, ".env") });

let token = "";
let expiry = 0;

export async function getToken(): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  if (token && now < expiry - 30) return token;

  const res = await axios.post(process.env.AUTH_URL!, {
    email: process.env.EMAIL,
    name: process.env.NAME,
    rollNo: process.env.ROLL_NO,
    accessCode: process.env.ACCESS_CODE,
    clientID: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
  });

  token = res.data.access_token;
  expiry = res.data.expires_in;
  console.log("✓ Token fetched successfully");
  return token;
}
