import { Router } from "express";
import PodcastController

from "../controllers/PodcastController.js";
import auth from "../middleware/auth.js";

const router = Router();

router.post("/create" ,auth.authUser , PodcastController.CreatePodcast )
router.get("/podcast", PodcastController.getPodcast)
router.get("/podcastOne/:id", PodcastController.getPodcast)
router.post("/podcast", auth.authUser , PodcastController.addPodcast)
router.patch("/podcast/:id",auth.authUser , PodcastController.patchPodcast)
router.put("/podcast/:id",auth.authUser , PodcastController.putPodsact)
router.delete("/deletePodcast/:id", auth.authUser ,PodcastController.deletePodcast)

export default router;