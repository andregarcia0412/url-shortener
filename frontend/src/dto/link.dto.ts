export type CreateLinkDto = {
  originalUrl: string;
};

export type ReturnLinkDto = {
  originalUrl: string;
  shortUrl: string;
  clickAmount: number;
  createdAt: Date;
  updatedAt: Date;
};
