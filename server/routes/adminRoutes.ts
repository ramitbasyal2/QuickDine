import { Router } from "express";
import { approveRestaurant, getAdminStats, getAllRestaurants } from "../controllers/adminController.js";
import { adminOnly, protect } from "../middleware/isAuth.js";


const adminrouter = Router();

adminrouter.use(protect);
adminrouter.use(adminOnly);

adminrouter.get("/restaurant", getAllRestaurants);
adminrouter.put('/restaurants/:id/approve', approveRestaurant);
adminrouter.get("/stats", getAdminStats);

export default adminrouter;