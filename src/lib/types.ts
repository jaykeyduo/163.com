export type FieldKind = "required" | "system" | "optional";

export type FieldSource = "do" | "excel" | "default" | "user" | "derived";

export interface HeadField {
  code: string;
  name: string;
  value: string;
  kind: FieldKind;
  source: FieldSource;
}

export interface GoodsLine {
  gNo: string;
  contrItem: string;
  codeTs: string;
  gName: string;
  gModel: string;
  gQty: string;
  gUnit: string;
  gUnitName: string;
  declPrice: string;
  declTotal: string;
  tradeCurr: string;
  tradeCurrName: string;
  qty1: string;
  unit1: string;
  unit1Name: string;
  qty2: string;
  unit2: string;
  unit2Name: string;
  originCountry: string;
  originCountryName: string;
  destCountry: string;
  destCountryName: string;
  districtCode: string;
  districtCodeName: string;
  destCode: string;
  destCodeName: string;
  dutyMode: string;
  dutyModeName: string;
  source: FieldSource;
}

export interface ContainerLine {
  containerNo: string;
  containerMd: string;
  containerMdName: string;
  lclFlag: string;
  goodsNo: string;
  weight: string;
  source: FieldSource;
}

export interface AttachmentLine {
  docuCode: string;
  docuName: string;
  docuNo: string;
}

export interface DeliveryOrder {
  rawText: string;
  fileName: string;
  doNo: string;
  doDate: string;
  blNo: string;
  mblNo: string;
  hblNo: string;
  vessel: string;
  voyage: string;
  pol: string;
  pod: string;
  placeOfDelivery: string;
  shipper: string;
  consignee: string;
  consigneeScc: string;
  notify: string;
  marks: string;
  description: string;
  packages: string;
  packageType: string;
  grossWeight: string;
  netWeight: string;
  measurement: string;
  freightTerm: string;
  eta: string;
  containers: Array<{
    no: string;
    seal: string;
    size: string;
    type: string;
    weight: string;
    pkgs?: string;
  }>;
  extra: Record<string, string>;
}

export interface Declaration {
  ieFlag: "I" | "E";
  head: Record<string, HeadField>;
  goods: GoodsLine[];
  containers: ContainerLine[];
  attachments: AttachmentLine[];
  rawDoText: string;
  sourceFile: string;
}

export interface ParseWarning {
  code: string;
  message: string;
}

export interface ParseResult {
  do: DeliveryOrder;
  declaration: Declaration;
  warnings: ParseWarning[];
}
