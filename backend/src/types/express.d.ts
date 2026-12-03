import "multer";

declare global {
  namespace Express {
    interface Request {
      admin?: {
        id: number;
        email: string;
      };

      file?: Express.Multer.File;
    }
  }
}

export {};
