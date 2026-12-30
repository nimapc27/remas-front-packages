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

/** OpenAPI: Domain.Enum.Customer.BusinessPartnerStatus / AuthenticationDto.loginStatus (openapi-v4.json) */
export const LoginStatus = {
  /** ایجاد شده */
  Init: 0,
  /** در انتظار */
  Pending: 1,
  /** تائید شده */
  Approved: 2,
  /** رد شده */
  Rejected: 3,
} as const;

export type LoginStatus = (typeof LoginStatus)[keyof typeof LoginStatus];

/** OpenAPI: Application.DTOs.ServicesDto.AccountServices.AuthenticationDto (openapi-v4.json) */
export type AuthenticationDto = {
  Token: string | null;
  LoginStatus: LoginStatus;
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
