export const TGiftType = {
  DIGITAL: "digital-gift",
  PHYSICAL: "physical-gift",
} as const;

export type TGiftType = (typeof TGiftType)[keyof typeof TGiftType];

export type Image = {
  ID: number;
  ImageURL: string;
  SubProduct_ID: number;
};

export type SubProduct = {
  Id: number;
  Category: Option;
  Title: string;
  Length: number;
  Width: number;
  Size: number;
  PriceOfMaterial: number;
  PriceOfSizeAndRepair: number;
  StonePricedollar: number;
  StoneWeight: number;
  StonePrice: number;
  StoneMadePrice: number;
  Product?: Option;
  Weight: number;
  GoldType?: any;
  GoldType_ID: number;
  Price: number;
  CustomMade: string;
  BusinessAssociateDiscount: number;
  CustomMadePercentage: string;
  Images?: Image[];
  FirstSubProductImage: string;
  InStock: boolean;
  Description?: any;
  RegisterDate?: Date;
  SubProductFamily?: SubProductFamily;
  ForUsage?: string[] | null;
  ProductDiscountedPrice?: number;
  SumSubProductPrice?: number;
  SubProductDiscountedPrice?: number;
  Color?: string[] | null;
  Brightness?: string;
  SubProductType?: TGiftType;
  RecipientMobile?: string;
  IsTarget?: boolean;
  IsFavourite?: boolean;
  Url?: string;
  Tags?: TTags[] | null | [];
  DimensionValue?: number | string;
  Karat?: string | null;
  Stone?: string | null;
  StoneColor?: string | null;
  Closure?: string | null;
  Dimensions?: any;
  CustomMadeNumber?: number;
  CategoryId?: number;
};

export type Usage = {
  ID: number;
  Title: string;
  Products: any[];
  Themes?: any;
};

export type Option<T = string> = {
  Value: number | T;
  Label: string;
};

export interface TTags {
  url: string;
  value: string;
}

export type ProductDetailsApi = {
  Id: number;
  Name: string;
  ImageUrl: string;
  RawImageUrl?: any;
  Description?: any;
  Url?: any;
  IsLowPrice: boolean;
  SubProducts: SubProduct[];
  InStock: boolean;
  Count: number;
  Accept: boolean;
  Publish: boolean;
  Usages: Usage[];
  View: number;
  RegisterPerson?: any;
  Register_IdPersonal: number;
  ModificationDate: Date;
  UsagesTitle: string;
  LastEdit_Person?: any;
  LastEdit_Person_ID?: any;
  LastEditDate?: any;
  Category: Option;
  PCategory_ID: number;
  SubProductsID: string;
  CustomMade: string;
  OrderIDs: string;
  WebsitePublishDate?: any;
  Comments?: any;
  Rates?: any;
  Brand?: {
    Value: string;
    Label: string;
  };
  SumSubProductWeight: number;
  SumSubProductPrice: number;
  FirstCustomMade: number;
  CoverImages: string[];
  Tags?: TTags[] | null | [];
  ProductDiscountedPrice?: number;
  Gold18?: number;
  CollectionId?: number | null;
  IsFavourite: boolean | null;
  IsTarget: boolean | null;
};

export interface SubProductFamily {
  VariableDimensionType: string;
  Products: SubProductFamilyItem[];
}

export interface SubProductFamilyItem {
  Id: number;
  DimensionValue: number;
  Weight: number;
  Price: number;
  SubProductDiscountedPrice: number | null;
  CustomMade: string;
  IsActive: boolean;
}
