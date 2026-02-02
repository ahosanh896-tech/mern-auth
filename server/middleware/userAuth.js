import jwt from "jsonwebtoken";

const userAuth = async (req, res, next) => {
  const { token } = req.cookies;

  if (!token) {
    return res.json({ success: false, message: "Not Authorized. Login Again" });
  }

  try {
    // jwt code decode
    const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);

    // set userId = tokenDecode.id
    if (tokenDecode.id) {
      req.user = { userId: tokenDecode.id };
    } else {
      return res.json({
        success: false,
        message: "Not Authorized. Login Again",
      });
    }

    //now the sendVerifyOtp or verifyEmail will be run
    next();
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export default userAuth;
