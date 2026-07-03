import express from "express";

import protect from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";

import {

dashboardController,

usersController,

userController,

blockUserController,

activateUserController,

deleteUserController,

} from "../controllers/admin.controller.js";

const router = express.Router();

router.use(
protect,
authorize("admin")
);

router.get(
"/dashboard",
dashboardController
);

router.get(
"/users",
usersController
);

router.get(
"/users/:id",
userController
);

router.put(
"/users/:id/block",
blockUserController
);

router.put(
"/users/:id/activate",
activateUserController
);

router.delete(
"/users/:id",
deleteUserController
);

export default router;