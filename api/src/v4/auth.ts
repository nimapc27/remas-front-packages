/** OpenAPI: Application.Features.Authentication.SendOtpCodeCommand (openapi-v4.json) */
export type SendOtpCodeCommand = {
  mobileNumber: string;
};

/** OpenAPI: Application.Features.Authentication.RequestOTPDto (openapi-v4.json) */
export type RequestOtpDto = {
  IsNewCustomer: boolean;
};

/** OpenAPI: Application.Features.Customers.Queries.CheckCustomerCodeVM (openapi-v4.json) */
export type CheckCustomerCodeVM = {
  mobileNumber: string | null;
  code: string | null;
  refCode?: string | null;
};

/** OpenAPI: Application.Features.Authentication.LoginWithOtpDto (openapi-v4.json) */
export type LoginWithOtpDto = {
  IsNewCustomer: boolean;
  Token: string | null;
};

/** OpenAPI: POST /v4/BusinessPartnerCredential multipart.Type (openapi-v4.json) */
export const BusinessPartnerType = {
  /** بدون نوع همکاری */
  None: 0,
  /** ویترین‌دار */
  Retailer: 1,
  /** فروشگاه اینترنتی */
  OnlineShop: 2,
  /** پخش‌کننده */
  Distributor: 3,
} as const;

export type BusinessPartnerType =
  (typeof BusinessPartnerType)[keyof typeof BusinessPartnerType];

/** OpenAPI: POST /v4/BusinessPartnerCredential multipart/form-data (openapi-v4.json) */
export type BusinessPartnerCredentialPayload = {
  CityId: number;
  NickName: string;
  Type: BusinessPartnerType;
  BusinessLicenseNumber?: string | null;
  BusinessLicenseImage?: File | null;
  EnamadUrl?: string | null;
};
