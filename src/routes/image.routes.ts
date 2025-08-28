import { Router } from 'express';
import { 
  uploadImage, 
  serveImage, 
  deleteImage, 
  getImageInfo,
  upload 
} from '../controllers/image.controller';

const router = Router();

/**
 * @route POST /api/images/upload
 * @desc Upload company logo image
 * @access Public
 */
router.post('/upload', upload.single('image'), uploadImage);

/**
 * @route GET /api/images/:filename
 * @desc Serve uploaded image
 * @access Public
 */
router.get('/:filename', serveImage);

/**
 * @route GET /api/images/:filename/info
 * @desc Get image information
 * @access Public
 */
router.get('/:filename/info', getImageInfo);

/**
 * @route DELETE /api/images/:filename
 * @desc Delete uploaded image
 * @access Public
 */
router.delete('/:filename', deleteImage);

export default router;
