import express from "express";
import { saveUser,login, getCount,saveCourt,getCourtDetails,deleteCourt,addMemberToCourt,getCourtInfo} from "../controllers/userController.js";
const router = express.Router();

router.post("/save-details", saveUser);
router.post('/login',login);
router.get("/count",getCount);
router.post("/court-details",saveCourt);
router.get("/court-details", getCourtDetails);
router.delete("/court-details/:courtName",deleteCourt);
router.post("/court/:courtName/add-member",addMemberToCourt);
router.get("/court-info/:courtName",getCourtInfo);

export default router;
