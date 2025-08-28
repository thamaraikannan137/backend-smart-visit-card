"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getImageInfo = exports.deleteImage = exports.serveImage = exports.uploadImage = exports.upload = void 0;
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const uploadsDir = path_1.default.join(process.cwd(), 'uploads');
if (!fs_1.default.existsSync(uploadsDir)) {
    fs_1.default.mkdirSync(uploadsDir, { recursive: true });
}
const storage = multer_1.default.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadsDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path_1.default.extname(file.originalname);
        cb(null, 'logo-' + uniqueSuffix + ext);
    }
});
const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path_1.default.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (mimetype && extname) {
        return cb(null, true);
    }
    else {
        cb(new Error('Only image files are allowed (jpeg, jpg, png, gif, webp)'));
    }
};
exports.upload = (0, multer_1.default)({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024,
    },
    fileFilter: fileFilter
});
const uploadImage = async (req, res) => {
    try {
        if (!req.file) {
            res.status(400).json({
                success: false,
                message: 'No image file provided'
            });
            return;
        }
        const imageUrl = `/api/images/${req.file.filename}`;
        res.status(200).json({
            success: true,
            message: 'Image uploaded successfully',
            data: {
                filename: req.file.filename,
                originalName: req.file.originalname,
                size: req.file.size,
                mimetype: req.file.mimetype,
                url: imageUrl
            }
        });
    }
    catch (error) {
        console.error('Image upload error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error during image upload'
        });
    }
};
exports.uploadImage = uploadImage;
const serveImage = async (req, res) => {
    try {
        const { filename } = req.params;
        const imagePath = path_1.default.join(uploadsDir, filename);
        if (!fs_1.default.existsSync(imagePath)) {
            res.status(404).json({
                success: false,
                message: 'Image not found'
            });
            return;
        }
        res.sendFile(imagePath);
    }
    catch (error) {
        console.error('Image serve error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error serving image'
        });
    }
};
exports.serveImage = serveImage;
const deleteImage = async (req, res) => {
    try {
        const { filename } = req.params;
        const imagePath = path_1.default.join(uploadsDir, filename);
        if (!fs_1.default.existsSync(imagePath)) {
            res.status(404).json({
                success: false,
                message: 'Image not found'
            });
            return;
        }
        fs_1.default.unlinkSync(imagePath);
        res.status(200).json({
            success: true,
            message: 'Image deleted successfully'
        });
    }
    catch (error) {
        console.error('Image delete error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error deleting image'
        });
    }
};
exports.deleteImage = deleteImage;
const getImageInfo = async (req, res) => {
    try {
        const { filename } = req.params;
        const imagePath = path_1.default.join(uploadsDir, filename);
        if (!fs_1.default.existsSync(imagePath)) {
            res.status(404).json({
                success: false,
                message: 'Image not found'
            });
            return;
        }
        const stats = fs_1.default.statSync(imagePath);
        res.status(200).json({
            success: true,
            data: {
                filename,
                size: stats.size,
                created: stats.birthtime,
                modified: stats.mtime,
                url: `/api/images/${filename}`
            }
        });
    }
    catch (error) {
        console.error('Image info error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error getting image info'
        });
    }
};
exports.getImageInfo = getImageInfo;
//# sourceMappingURL=image.controller.js.map