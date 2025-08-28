"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const image_controller_1 = require("../controllers/image.controller");
const router = (0, express_1.Router)();
router.post('/upload', image_controller_1.upload.single('image'), image_controller_1.uploadImage);
router.get('/:filename', image_controller_1.serveImage);
router.get('/:filename/info', image_controller_1.getImageInfo);
router.delete('/:filename', image_controller_1.deleteImage);
exports.default = router;
//# sourceMappingURL=image.routes.js.map