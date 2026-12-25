/** OpenAPI: Application.Features.Collection.Queries.CollectionGroupDto (openapi-v4.json) */
export type CollectionGroupDto = {
  Id: number;
  Title: string | null;
  StartWeight: number;
  CustomMade: number;
  Count: number;
  ImageCover: string | null;
  MobileImageCover: string | null;
  Images: string[] | null;
};

/** OpenAPI: Application.Features.Collection.Queries.CollectionWeightRangeGroupDto (openapi-v4.json) */
export type CollectionWeightRangeGroupDto = {
  Title: string | null;
  Collections: CollectionGroupDto[] | null;
};

/** OpenAPI: Application.Features.ProductBrands.Queries.GetAllProductBrand.GetProductBrandsDto (openapi-v4.json) */
export type GetProductBrandsDto = {
  Id: number;
  PersianTitle: string | null;
  EnglishTitle: string | null;
  ImageURl: string | null;
  Logo: string | null;
};

/** OpenAPI: Application.Features.Brands.Queries.GetBrandListItem (openapi-v4.json) */
export type GetBrandListItem = {
  id: number;
  value: string | null;
  EnglishValue: string | null;
};

/** OpenAPI: Application.Features.Rates.Queries.GetRatesWithTitlesPropCommands (openapi-v4.json) */
export type WholesaleRateDto = {
  FaName: string | null;
  EnName: string | null;
  Value: number | string | null;
  IsAscending: boolean;
};

/** OpenAPI: Application.Features.MenuCategories.Queries.GetMenuCategoriesDto (openapi-v4.json) */
export type MenuItemType = {
  Id: number;
  ParentId: null | number;
  Title: string;
  Url: string;
  Order: number;
  ImageUrl: string | null;
  Items: MenuItemType[];
};

export type MenuBarApiTypes = MenuItemType;
