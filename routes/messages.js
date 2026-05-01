import express from "express";
import {
  getMessage,
  // getSingleMessage,
  addMessage,
  updateMessage,
  deleteMessage,
} from "../controller/messageController.js";

const router = express.Router();

router.get("/", getMessage);

// router.get("/:id", getSingleMessage);

router.post("/", addMessage);

router.put("/:id", updateMessage);

router.delete("/:id", deleteMessage);

export default router;
