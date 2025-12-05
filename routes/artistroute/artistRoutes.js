import express from "express";
import {
  createArtist,
  getArtists,
  getArtistById,
  toggleAdminApproval,
  addArtistUser,
  updateSocialLink,
  updatePaymentLink,
} from "../../controllers/artistcontroller/artistController.js";

const router = express.Router();

router.post("/artist", createArtist);
router.get("/artists", getArtists);
router.get("/artist/:id", getArtistById);
router.patch("/artist/admin/approval", toggleAdminApproval);
router.patch("/artist/add-user", addArtistUser);
router.patch("/artist/social", updateSocialLink);
router.patch("/artist/payment", updatePaymentLink);

export default router;
