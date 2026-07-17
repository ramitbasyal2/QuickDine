import { Router } from "express";
import { createOwnerRestaurant, getOwnerBookings, getOwnerRestaurant, updateBookingStatus, updateOwnerRestaurant } from "../controllers/ownerRestaurant.js";
import upload from "../config/multer.js";
import { ownerOnly, protect } from "../middleware/isAuth.js";

 

 const ownerRouter  = Router();
 
 ownerRouter.use(protect);
 ownerRouter.use(ownerOnly);

ownerRouter.get('/restaurant', getOwnerRestaurant);
ownerRouter.post('/restaurant', upload.single('image'), createOwnerRestaurant);
ownerRouter.put('/restaurant', upload.single("image"), updateOwnerRestaurant);
ownerRouter.get('/booking', getOwnerBookings);
ownerRouter.put('/booking/:id/status', updateBookingStatus)


export default ownerRouter;