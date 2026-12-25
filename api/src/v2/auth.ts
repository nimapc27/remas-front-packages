/** OpenAPI: Application.Features.Authentication.AuthenticationCommand (openapi-v2.json) */
export type AuthenticationCommand = {
  mobileNumber: string | null;
  password: string | null;
};

/** OpenAPI: Application.Features.Customers.Commands.UpdatePasswordByMobileAndCode.UpdatePasswordByMobileAndCodeRequest (openapi-v2.json) */
export type UpdatePasswordByMobileAndCodeRequest = {
  password: string | null;
  customerId?: number;
};

/** OpenAPI: Application.DTOs.ValueLabelBase (openapi-v2.json) */
export type ValueLabelBase = {
  value: number;
  label: string | null;
};

/** OpenAPI: Application.DTOs.Customer.InquiryCustomerRequest (openapi-v2.json) */
export type InquiryCustomerRequest = {
  nationalCode: string | null;
};
