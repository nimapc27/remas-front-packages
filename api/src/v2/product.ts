import type { PaginatedResType } from "../common";

/** OpenAPI: Application.Features.SubProducts.Queries.GetAllSubProducts.GetAllSubProduct (openapi-v2.json) */
export type GetAllSubProducts = {
  Product_Id: number | null;
  ProductName: string | null;
  SumSubProductWeight: number | null;
  SumSubProductPrice: number | null;
  ProductDiscountedPrice: number | null;
  ImageUrl: string | null;
  InStock: boolean | null;
  IsLowPrice: boolean | null;
  IsDiscounted: boolean | null;
  MaxCustomMade: number | null;
  CategoryID: number | null;
  CategoryTitle: string | null;
  WebsitePublishDate: string | null;
  IsFavourite: boolean;
  IsTarget: boolean;
};

/** OpenAPI: GET /v2/Product/Filter query params (openapi-v2.json) */
export type WholesaleProductFilterParams = {
  HasDiscount?: boolean;
  isLowPrice?: boolean;
  MaxWeight?: number;
  MinWeight?: number;
  MinCustomMade?: number;
  MaxCustomMade?: number;
  MinPrice?: number;
  MaxPrice?: number;
  InStock?: boolean;
  MinLength?: number;
  MaxLength?: number;
  MinWidth?: number;
  MaxWidth?: number;
  MinSize?: number;
  MaxSize?: number;
  Name?: string;
  CategoryID?: number;
  Brands?: number[];
  UsageCategory_Id?: number;
  ColorId?: number;
  ProductId?: number;
  Sort?: string;
  CollectionId?: number;
  WorkshopId?: number;
  PageNumber?: number;
  PageSize?: number;
};

/** OpenAPI: GET /v2/Product/Filter response Meta (openapi-v2.json marks Meta as nullable untyped; fields verified from live /v2/Product/Filter) */
export type WholesaleProductFilterMeta = {
  CategoryTitle?: string | null;
  CategoryName?: string | null;
  CategoryImage?: string | null;
  CategoryIcon?: string | null;
  SeoTitle?: string | null;
  SeoDescription?: string | null;
  H1?: string | null;
  MinPrice?: number | null;
  MaxPrice?: number | null;
};

/** OpenAPI: Application.Features.SubProducts.Queries.GetAllSubProducts.GetAllSubProductList (openapi-v2.json) */
export type WholesaleProductFilterResponse = PaginatedResType<
  GetAllSubProducts[] | null,
  "GetAllSubProducts",
  WholesaleProductFilterMeta | null
>;

/** OpenAPI: GET /v2/Product/Filter query Sort (openapi-v2.json) */
export const WholesaleProductSort = {
  Newest: "-date",
  MostViewed: "-views",
  LowestPrice: "price",
  HighestPrice: "-price",
} as const;

export type WholesaleProductSort =
  (typeof WholesaleProductSort)[keyof typeof WholesaleProductSort];

/** OpenAPI: Application.DTOs.Product.ProductDetailDescription (openapi-v2.json) */
export type ProductDetailDescriptionDto = {
  Header: string | null;
  Content: string | null;
  ImageUrl: string | null;
};

/** OpenAPI: GET /v2/Product/{description|maintenance|purchase-term|purchase-guide} (openapi-v2.json) */
export const ProductInfoSection = {
  Description: "description",
  Maintenance: "maintenance",
  PurchaseTerm: "purchase-term",
  PurchaseGuide: "purchase-guide",
} as const;

export type ProductInfoSection =
  (typeof ProductInfoSection)[keyof typeof ProductInfoSection];

/** OpenAPI: Application.DTOs.Product.ItemRange (openapi-v2.json) */
export type FilterOptionRange = {
  min: number | null;
  max: number | null;
};

/** OpenAPI: Application.DTOs.Product.ItemRangeLabel (openapi-v2.json) */
export type FilterOptionRangeLabel = {
  label: string | null;
  min: number | null;
  max: number | null;
};

/** OpenAPI: Application.DTOs.ValueLableSlug (openapi-v2.json) */
export type FilterOptionBrand = {
  value: number;
  label: string | null;
  slug: string | null;
};

/** OpenAPI: Application.DTOs.ValueLabelBase (openapi-v2.json) */
export type FilterOptionItem = {
  value: number;
  label: string | null;
};

/** OpenAPI: Application.DTOs.Product.ColorItem (openapi-v2.json) */
export type FilterOptionColor = {
  value: number;
  label: string | null;
  HexColor: string[] | null;
};

/** OpenAPI: Application.DTOs.Product.FilterOptionsResponse (openapi-v2.json) */
export type ProductFilterOptionsDto = {
  Weight: FilterOptionRange | null;
  Price: FilterOptionRange | null;
  PriceCategory: FilterOptionRangeLabel[] | null;
  CustomMade: FilterOptionRangeLabel[] | null;
  Brands: FilterOptionBrand[] | null;
  Collections: FilterOptionItem[] | null;
  UsageCategories: FilterOptionItem[] | null;
  Colors: FilterOptionColor[] | null;
  Categories: FilterOptionBrand[] | null;
  HasStone: boolean;
  Length: number[] | null;
  Width: number[] | null;
  Size: number[] | null;
};
