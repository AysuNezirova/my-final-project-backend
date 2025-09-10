const express = require("express");
const { getAll, getOne, create, update, remove } = require("../controllers/product.controller");
const { authMiddleware, adminMiddleware } = require("../middleware/auth.middleware");

const router = express.Router();

// everyone can view
router.get("/", getAll);
router.get("/:id", getOne);

// only admin can manage products
router.post("/", authMiddleware, adminMiddleware, create);
router.patch("/:id", authMiddleware, adminMiddleware, update);
router.delete("/:id", authMiddleware, adminMiddleware, remove);

module.exports = router;
