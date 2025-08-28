import { Request, Response } from 'express';
import multer from 'multer';
interface MulterRequest extends Request {
    file?: Express.Multer.File;
}
export declare const upload: multer.Multer;
export declare const uploadImage: (req: MulterRequest, res: Response) => Promise<void>;
export declare const serveImage: (req: Request, res: Response) => Promise<void>;
export declare const deleteImage: (req: Request, res: Response) => Promise<void>;
export declare const getImageInfo: (req: Request, res: Response) => Promise<void>;
export {};
//# sourceMappingURL=image.controller.d.ts.map