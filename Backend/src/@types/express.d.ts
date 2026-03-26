// import { User } from '@prisma/client'; // Disable until schema complete
declare namespace Express {
  interface Request {
    user?: any; // From auth middleware
  }
}
export {};

declare namespace Express {
  interface Request {
    user?: User; // From auth middleware
  }
}

export {};

