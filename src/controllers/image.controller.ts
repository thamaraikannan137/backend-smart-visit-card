import { Request, Response } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Extend Request interface to include file property
interface MulterRequest extends Request {
  file?: Express.Multer.File;
}

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: (req: Request, file: Express.Multer.File, cb: (error: Error | null, destination: string) => void) => {
    cb(null, uploadsDir);
  },
  filename: (req: Request, file: Express.Multer.File, cb: (error: Error | null, filename: string) => void) => {
    // Generate unique filename
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, 'logo-' + uniqueSuffix + ext);
  }
});

// File filter for images only
const fileFilter = (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('Only image files are allowed (jpeg, jpg, png, gif, webp)'));
  }
};

// Configure multer
export const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: fileFilter
});

/**
 * Upload company logo image
 */
export const uploadImage = async (req: MulterRequest, res: Response): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({
        success: false,
        message: 'No image file provided'
      });
      return;
    }

    // Generate URL for the uploaded image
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
  } catch (error) {
    console.error('Image upload error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error during image upload'
    });
  }
};

/**
 * Serve uploaded images
 */
export const serveImage = async (req: Request, res: Response): Promise<void> => {
  try {
    const { filename } = req.params;
    const imagePath = path.join(uploadsDir, filename);

    // Check if file exists
    if (!fs.existsSync(imagePath)) {
      res.status(404).json({
        success: false,
        message: 'Image not found'
      });
      return;
    }

    // Serve the image file
    res.sendFile(imagePath);
  } catch (error) {
    console.error('Image serve error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error serving image'
    });
  }
};

/**
 * Delete uploaded image
 */
export const deleteImage = async (req: Request, res: Response): Promise<void> => {
  try {
    const { filename } = req.params;
    const imagePath = path.join(uploadsDir, filename);

    // Check if file exists
    if (!fs.existsSync(imagePath)) {
      res.status(404).json({
        success: false,
        message: 'Image not found'
      });
      return;
    }

    // Delete the file
    fs.unlinkSync(imagePath);

    res.status(200).json({
      success: true,
      message: 'Image deleted successfully'
    });
  } catch (error) {
    console.error('Image delete error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error deleting image'
    });
  }
};

/**
 * Get image info
 */
export const getImageInfo = async (req: Request, res: Response): Promise<void> => {
  try {
    const { filename } = req.params;
    const imagePath = path.join(uploadsDir, filename);

    // Check if file exists
    if (!fs.existsSync(imagePath)) {
      res.status(404).json({
        success: false,
        message: 'Image not found'
      });
      return;
    }

    // Get file stats
    const stats = fs.statSync(imagePath);
    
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
  } catch (error) {
    console.error('Image info error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error getting image info'
    });
  }
};
