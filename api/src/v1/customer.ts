export type CustomerProfileType = {
  FirstName: string;
  LastName: string;
  Birthday?: any;
  MobileNumber: string;
  Addresses: AddressType[];
  SocialID?: any;
  ProfileImage: string | null;
  AccountNumber?: any;
  LastAddresse: string;
  City_ID: number;
  City_Title: string;
  ID: number;
  Phone: string;
  PostCode: string;
  Sex_ID: number;
  Sex_Title: string;
  Email?: any;
  NationalCode: string;
};

export type AddressType = {
  ID: number;
  Customer?: any;
  Customer_ID: number;
  AddressTitle: string;
  City?: any;
  City_ID: number;
  Phone: string;
  IsActive: boolean;
  IsMaster: boolean;
  PostCode: string;
  RegisterDate: Date;
  RegisterUser?: any;
  RegisterUser_ID: number;
  Deleted?: any;
  IsDeleted: boolean;
};
