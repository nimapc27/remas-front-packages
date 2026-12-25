/** OpenAPI: Application.Features.TopBarSettings.Queries.TopBarDto (openapi-v2.json) */
export interface TopBannerType {
  Id: number;
  Text: string;
  EndAt: string;
  ShowCountDown: boolean;
  Link: string;
  BackGroundColor: string;
  TextColor: string;
  IsCloseable: boolean;
}

export type CommentType = {
  Id: number;
  Score: number;
  Date: string;
  IsBuyer: boolean;
  Reply: CommentType[];
  Images: string[];
  Commenter: string;
  ProductTitle: string;
  Comment: string;
  ProductId: number;
};

/** OpenAPI: GET /v2/FAQ/List query categoryId (openapi-v2.json) */
export const FaqCategoryId = {
  Main: 1,
  LiveGoldPrice: 2,
  ProductPurchase: 5,
  GoldVault: 6,
  GuaranteeAndQuality: 7,
  PackagingAndShipping: 8,
  PaymentAndCosts: 9,
  GoldPriceCalculator: 10,
} as const;

export type FaqCategoryId = (typeof FaqCategoryId)[keyof typeof FaqCategoryId];

/** OpenAPI: Application.DTOs.FAQ.FAQResponse (openapi-v2.json) */
export type FaqResponseDto = {
  Id: number;
  Question: string | null;
  Answer: string | null;
  RegisterDate: string;
};

/** OpenAPI: Application.DTOs.AboutUs.GetOverviewResult (openapi-v2.json) */
export type AboutUsOverviewDto = {
  ActiveUsers: string | null;
  ActiveInvestment: string | null;
  StartOfActivity: string | null;
  SuccessPresentShopping: string | null;
  SuccessOnlineShopping: string | null;
};
