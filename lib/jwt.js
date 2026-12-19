
import { SignJWT, jwtVerify } from "jose";

function getSecret(){
    const secret = process.env.JWT_SECRET
    if(!secret || secret.length < 32){
        throw new Error("Invalid JWT_SECRET")
    }

    return new TextEncoder().encode(secret)
}

export async function generateToken(user){

    return await new SignJWT({
        userID: user._id.toString(),
        role: user.role
    })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1h")
    .sign(getSecret())
}

export async function verifyToken(token){
    if(!token) return null

    try{
        const {payload} = await jwtVerify(
            token,
            getSecret(),
            {
                algorithms: ["HS256"]
            }
        );

        // if(typeof payload.userId !== "String" || !["admin","user"].includes(payload.role)){
        //     return null
        // }

        return payload

    }
    catch{
        return null
    }
}