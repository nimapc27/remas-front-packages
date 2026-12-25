/** OpenAPI: Domain.Entities.AboutUs.AboutUs (openapi-v4.json) */
export type ContactUsInfoApiType = {
  Id: number;
  MobileNumber: string | null;
  OfficeNumber: string | null;
  Email: string | null;
  WorkHours: string | null;
  OnlineWorkHours: string | null;
  Address: string | null;
  SocialMedia: SocialMedia[] | null;
  Latitude?: number | null;
  Longitude?: number | null;
};

/** OpenAPI: Domain.Entities.SocialModel.SocialMedia (openapi-v4.json) */
export type SocialMedia = {
  Id: number;
  Title: string | null;
  Link: string | null;
  Icon: string | null;
  AboutUs_Id: number;
};
