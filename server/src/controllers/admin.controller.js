import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

import {
  getDashboardStats,
  getAllUsers,
  getUserById,
  blockUser,
  activateUser,
  deleteUser,
} from "../services/admin.service.js";

export const dashboardController =
asyncHandler(async(req,res)=>{

const data =
await getDashboardStats();

return res.json(
new ApiResponse(
200,
data,
"Dashboard fetched successfully"
)
);

});

export const usersController =
asyncHandler(async(req,res)=>{

const users =
await getAllUsers();

return res.json(
new ApiResponse(
200,
users,
"Users fetched successfully"
)
);

});

export const userController =
asyncHandler(async(req,res)=>{

const user =
await getUserById(
req.params.id
);

return res.json(
new ApiResponse(
200,
user,
"User fetched successfully"
)
);

});

export const blockUserController =
asyncHandler(async(req,res)=>{

const user =
await blockUser(req.params.id);

return res.json(
new ApiResponse(
200,
user,
"User blocked"
)
);

});

export const activateUserController =
asyncHandler(async(req,res)=>{

const user =
await activateUser(req.params.id);

return res.json(
new ApiResponse(
200,
user,
"User activated"
)
);

});

export const deleteUserController =
asyncHandler(async(req,res)=>{

await deleteUser(req.params.id);

return res.json(
new ApiResponse(
200,
{},
"User deleted"
)
);

});