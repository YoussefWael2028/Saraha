import { Router } from "express";
import * as US from "./User.service.js"; // ✅ service functions
import * as UV from "./user.validation.js";
import { authentication } from "../../middleware/authentication.js";
import { validation } from "../../middleware/validation.js";
import { authorization } from "../../middleware/authorization.js";
console.log("Exports from US:", US);

const userRouter = Router();

userRouter.post("/signup", validation(UV.signUpSchema), US.signUp);
userRouter.get("/confirmEmail/:token", US.confirmEmail);
userRouter.post("/signin", validation(UV.signInSchema), US.signIn);
userRouter.get("/profile", authentication, US.getProfile);
userRouter.get("/profile/:id", US.getProfileData);
userRouter.post("/logout", authentication, US.logOut);
userRouter.patch(
  "/updatePassword",
  validation(UV.updatePasswordSchema),
  authentication,
  US.updatePassword
);
userRouter.patch(
  "/update",
  validation(UV.updateProfileSchema),
  authentication,
  US.updateProfile
);
userRouter.patch(
  "/forgetPassword",
  validation(UV.forgetPasswordSchema),
  US.forgetPassword
);
userRouter.patch(
  "/resetPassword",
  validation(UV.resetPasswordSchema),
  US.resetPassword
);
userRouter.post("/refreshToken", US.refreshToken);
userRouter.delete(
  "/freeze/:id",
  validation(UV.freezeProfileSchema),
  authentication,
  US.freezeProfile
);
userRouter.delete(
  "/unfreeze/:id",
  validation(UV.unfreezeProfileSchema),
  authentication,
  US.unfreezeProfile
);

export default userRouter;

