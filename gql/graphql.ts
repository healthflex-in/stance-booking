/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** Banking account number is a string of 5 to 17 alphanumeric values for representing an generic account number */
  AccountNumber: { input: any; output: any; }
  /** The `BigInt` scalar type represents non-fractional signed whole numeric values. */
  BigInt: { input: any; output: any; }
  /** The `Byte` scalar type represents byte value as a Buffer */
  Byte: { input: any; output: any; }
  /** A country code as defined by ISO 3166-1 alpha-2 */
  CountryCode: { input: any; output: any; }
  /** A country name (short name) as defined by ISO 3166-1 */
  CountryName: { input: any; output: any; }
  /** A field whose value conforms to the standard cuid format as specified in https://github.com/ericelliott/cuid#broken-down */
  Cuid: { input: any; output: any; }
  /** A field whose value is a Currency: https://en.wikipedia.org/wiki/ISO_4217. */
  Currency: { input: any; output: any; }
  /** A field whose value conforms to the standard DID format as specified in did-core: https://www.w3.org/TR/did-core/. */
  DID: { input: any; output: any; }
  /** A date string, such as 2007-12-03, compliant with the `full-date` format outlined in section 5.6 of the RFC 3339 profile of the ISO 8601 standard for representation of dates and times using the Gregorian calendar. */
  Date: { input: any; output: any; }
  /** A date-time string at UTC, such as 2007-12-03T10:15:30Z, compliant with the `date-time` format outlined in section 5.6 of the RFC 3339 profile of the ISO 8601 standard for representation of dates and times using the Gregorian calendar. */
  DateTime: { input: any; output: any; }
  /** A date-time string at UTC, such as 2007-12-03T10:15:30Z, compliant with the `date-time` format outlined in section 5.6 of the RFC 3339 profile of the ISO 8601 standard for representation of dates and times using the Gregorian calendar.This scalar is serialized to a string in ISO 8601 format and parsed from a string in ISO 8601 format. */
  DateTimeISO: { input: any; output: any; }
  /** A field whose value conforms to the standard DeweyDecimal format as specified by the OCLC https://www.oclc.org/content/dam/oclc/dewey/resources/summaries/deweysummaries.pdf */
  DeweyDecimal: { input: any; output: any; }
  /**
   *
   *     A string representing a duration conforming to the ISO8601 standard,
   *     such as: P1W1DT13H23M34S
   *     P is the duration designator (for period) placed at the start of the duration representation.
   *     Y is the year designator that follows the value for the number of years.
   *     M is the month designator that follows the value for the number of months.
   *     W is the week designator that follows the value for the number of weeks.
   *     D is the day designator that follows the value for the number of days.
   *     T is the time designator that precedes the time components of the representation.
   *     H is the hour designator that follows the value for the number of hours.
   *     M is the minute designator that follows the value for the number of minutes.
   *     S is the second designator that follows the value for the number of seconds.
   *
   *     Note the time designator, T, that precedes the time value.
   *
   *     Matches moment.js, Luxon and DateFns implementations
   *     ,/. is valid for decimal places and +/- is a valid prefix
   *
   */
  Duration: { input: any; output: any; }
  /** A field whose value conforms to the standard internet email address format as specified in HTML Spec: https://html.spec.whatwg.org/multipage/input.html#valid-e-mail-address. */
  EmailAddress: { input: any; output: any; }
  /** A field whose value is a generic Universally Unique Identifier: https://en.wikipedia.org/wiki/Universally_unique_identifier. */
  GUID: { input: any; output: any; }
  /** A GeoJSON object as defined by RFC 7946: https://datatracker.ietf.org/doc/html/rfc7946 */
  GeoJSON: { input: any; output: any; }
  /** A field whose value is a CSS HSL color: https://developer.mozilla.org/en-US/docs/Web/CSS/color_value#hsl()_and_hsla(). */
  HSL: { input: any; output: any; }
  /** A field whose value is a CSS HSLA color: https://developer.mozilla.org/en-US/docs/Web/CSS/color_value#hsl()_and_hsla(). */
  HSLA: { input: any; output: any; }
  /** A field whose value is a hex color code: https://en.wikipedia.org/wiki/Web_colors. */
  HexColorCode: { input: any; output: any; }
  /** A field whose value is a hexadecimal: https://en.wikipedia.org/wiki/Hexadecimal. */
  Hexadecimal: { input: any; output: any; }
  /** A field whose value is an International Bank Account Number (IBAN): https://en.wikipedia.org/wiki/International_Bank_Account_Number. */
  IBAN: { input: any; output: any; }
  /** A field whose value is either an IPv4 or IPv6 address: https://en.wikipedia.org/wiki/IP_address. */
  IP: { input: any; output: any; }
  /** A field whose value is an IPC Class Symbol within the International Patent Classification System: https://www.wipo.int/classifications/ipc/en/ */
  IPCPatent: { input: any; output: any; }
  /** A field whose value is a IPv4 address: https://en.wikipedia.org/wiki/IPv4. */
  IPv4: { input: any; output: any; }
  /** A field whose value is a IPv6 address: https://en.wikipedia.org/wiki/IPv6. */
  IPv6: { input: any; output: any; }
  /** A field whose value is a ISBN-10 or ISBN-13 number: https://en.wikipedia.org/wiki/International_Standard_Book_Number. */
  ISBN: { input: any; output: any; }
  /**
   *
   *     A string representing a duration conforming to the ISO8601 standard,
   *     such as: P1W1DT13H23M34S
   *     P is the duration designator (for period) placed at the start of the duration representation.
   *     Y is the year designator that follows the value for the number of years.
   *     M is the month designator that follows the value for the number of months.
   *     W is the week designator that follows the value for the number of weeks.
   *     D is the day designator that follows the value for the number of days.
   *     T is the time designator that precedes the time components of the representation.
   *     H is the hour designator that follows the value for the number of hours.
   *     M is the minute designator that follows the value for the number of minutes.
   *     S is the second designator that follows the value for the number of seconds.
   *
   *     Note the time designator, T, that precedes the time value.
   *
   *     Matches moment.js, Luxon and DateFns implementations
   *     ,/. is valid for decimal places and +/- is a valid prefix
   *
   */
  ISO8601Duration: { input: any; output: any; }
  /** The `JSON` scalar type represents JSON values as specified by [ECMA-404](http://www.ecma-international.org/publications/files/ECMA-ST/ECMA-404.pdf). */
  JSON: { input: any; output: any; }
  /** The `JSONObject` scalar type represents JSON objects as specified by [ECMA-404](http://www.ecma-international.org/publications/files/ECMA-ST/ECMA-404.pdf). */
  JSONObject: { input: any; output: any; }
  /** A field whose value is a JSON Web Token (JWT): https://jwt.io/introduction. */
  JWT: { input: any; output: any; }
  /** A field whose value conforms to the Library of Congress Subclass Format ttps://www.loc.gov/catdir/cpso/lcco/ */
  LCCSubclass: { input: any; output: any; }
  /** A field whose value is a valid decimal degrees latitude number (53.471): https://en.wikipedia.org/wiki/Latitude */
  Latitude: { input: any; output: any; }
  /** A local date string (i.e., with no associated timezone) in `YYYY-MM-DD` format, e.g. `2020-01-01`. */
  LocalDate: { input: any; output: any; }
  /** A local date-time string (i.e., with no associated timezone) in `YYYY-MM-DDTHH:mm:ss` format, e.g. `2020-01-01T00:00:00`. */
  LocalDateTime: { input: any; output: any; }
  /** A local time string (i.e., with no associated timezone) in 24-hr `HH:mm[:ss[.SSS]]` format, e.g. `14:25` or `14:25:06` or `14:25:06.123`.  This scalar is very similar to the `LocalTime`, with the only difference being that `LocalEndTime` also allows `24:00` as a valid value to indicate midnight of the following day.  This is useful when using the scalar to represent the exclusive upper bound of a time block. */
  LocalEndTime: { input: any; output: any; }
  /** A local time string (i.e., with no associated timezone) in 24-hr `HH:mm[:ss[.SSS]]` format, e.g. `14:25` or `14:25:06` or `14:25:06.123`. */
  LocalTime: { input: any; output: any; }
  /** The locale in the format of a BCP 47 (RFC 5646) standard string */
  Locale: { input: any; output: any; }
  /** The `BigInt` scalar type represents non-fractional signed whole numeric values. */
  Long: { input: any; output: any; }
  /** A field whose value is a valid decimal degrees longitude number (53.471): https://en.wikipedia.org/wiki/Longitude */
  Longitude: { input: any; output: any; }
  /** A field whose value is a IEEE 802 48-bit MAC address: https://en.wikipedia.org/wiki/MAC_address. */
  MAC: { input: any; output: any; }
  /** Floats that will have a value less than 0. */
  NegativeFloat: { input: any; output: any; }
  /** Integers that will have a value less than 0. */
  NegativeInt: { input: any; output: any; }
  /** A string that cannot be passed as an empty value */
  NonEmptyString: { input: any; output: any; }
  /** Floats that will have a value of 0 or more. */
  NonNegativeFloat: { input: any; output: any; }
  /** Integers that will have a value of 0 or more. */
  NonNegativeInt: { input: any; output: any; }
  /** Floats that will have a value of 0 or less. */
  NonPositiveFloat: { input: any; output: any; }
  /** Integers that will have a value of 0 or less. */
  NonPositiveInt: { input: any; output: any; }
  /** MongoDB ObjectID scalar type */
  ObjectID: { input: any; output: any; }
  /** A field whose value conforms to the standard E.164 format as specified in: https://en.wikipedia.org/wiki/E.164. Basically this is +17895551234. */
  PhoneNumber: { input: any; output: any; }
  /** A field whose value is a valid TCP port within the range of 0 to 65535: https://en.wikipedia.org/wiki/Transmission_Control_Protocol#TCP_ports */
  Port: { input: any; output: any; }
  /** Floats that will have a value greater than 0. */
  PositiveFloat: { input: any; output: any; }
  /** Integers that will have a value greater than 0. */
  PositiveInt: { input: any; output: any; }
  /** A field whose value conforms to the standard postal code formats for United States, United Kingdom, Germany, Canada, France, Italy, Australia, Netherlands, Spain, Denmark, Sweden, Belgium, India, Austria, Portugal, Switzerland or Luxembourg. */
  PostalCode: { input: any; output: any; }
  /** A field whose value is a CSS RGB color: https://developer.mozilla.org/en-US/docs/Web/CSS/color_value#rgb()_and_rgba(). */
  RGB: { input: any; output: any; }
  /** A field whose value is a CSS RGBA color: https://developer.mozilla.org/en-US/docs/Web/CSS/color_value#rgb()_and_rgba(). */
  RGBA: { input: any; output: any; }
  /** In the US, an ABA routing transit number (`ABA RTN`) is a nine-digit code to identify the financial institution. */
  RoutingNumber: { input: any; output: any; }
  /** A field whose value conforms to the standard personal number (personnummer) formats for Sweden */
  SESSN: { input: any; output: any; }
  /** The `SafeInt` scalar type represents non-fractional signed whole numeric values that are considered safe as defined by the ECMAScript specification. */
  SafeInt: { input: any; output: any; }
  /** A field whose value is a Semantic Version: https://semver.org */
  SemVer: { input: any; output: any; }
  /** MongoDB Time scalar type */
  Time: { input: any; output: any; }
  /** A field whose value exists in the standard IANA Time Zone Database: https://www.iana.org/time-zones */
  TimeZone: { input: any; output: any; }
  /** MongoDB Timestamp scalar type */
  Timestamp: { input: any; output: any; }
  /** A field whose value conforms to the standard URL format as specified in RFC3986: https://www.ietf.org/rfc/rfc3986.txt. */
  URL: { input: any; output: any; }
  /** A currency string, such as $21.25 */
  USCurrency: { input: any; output: any; }
  /** A field whose value is a generic Universally Unique Identifier: https://en.wikipedia.org/wiki/Universally_unique_identifier. */
  UUID: { input: any; output: any; }
  /** Floats that will have a value of 0 or more. */
  UnsignedFloat: { input: any; output: any; }
  /** Integers that will have a value of 0 or more. */
  UnsignedInt: { input: any; output: any; }
  Upload: { input: any; output: any; }
  /** A field whose value is a UTC Offset: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones */
  UtcOffset: { input: any; output: any; }
  /** Represents NULL values */
  Void: { input: any; output: any; }
};

export type AccountDeletionRequest = {
  __typename?: 'AccountDeletionRequest';
  _id: Scalars['ObjectID']['output'];
  createdAt: Scalars['Timestamp']['output'];
  patient?: Maybe<User>;
  reason?: Maybe<Scalars['String']['output']>;
  rejectionReason?: Maybe<Scalars['String']['output']>;
  requestedAt: Scalars['Timestamp']['output'];
  reviewedAt?: Maybe<Scalars['Timestamp']['output']>;
  reviewedBy?: Maybe<Scalars['ObjectID']['output']>;
  status: AccountDeletionRequestStatus;
  updatedAt: Scalars['Timestamp']['output'];
  user: Scalars['ObjectID']['output'];
};

export enum AccountDeletionRequestStatus {
  Approved = 'APPROVED',
  Pending = 'PENDING',
  Rejected = 'REJECTED'
}

export type AccountDeletionRequestsResult = {
  __typename?: 'AccountDeletionRequestsResult';
  requests: Array<AccountDeletionRequest>;
  totalCount: Scalars['Int']['output'];
};

export enum Action {
  Approve = 'APPROVE',
  Create = 'CREATE',
  Delete = 'DELETE',
  Edit = 'EDIT',
  Export = 'EXPORT',
  Invite = 'INVITE',
  Manage = 'MANAGE',
  /** Toggle automated WhatsApp sendMessage on a patient profile */
  ManageMessaging = 'MANAGE_MESSAGING',
  MaskPii = 'MASK_PII',
  Reject = 'REJECT',
  SendLink = 'SEND_LINK',
  /** Pay by POS — currently only grantable on the ADVANCE resource. */
  UsePos = 'USE_POS',
  View = 'VIEW',
  Waive = 'WAIVE'
}

/**
 * One active control row for the unified admin Controls page.
 * Flattens patient identity + control entry for table display.
 */
export type ActivePatientControl = {
  __typename?: 'ActivePatientControl';
  control: PatientControl;
  email?: Maybe<Scalars['String']['output']>;
  firstName?: Maybe<Scalars['String']['output']>;
  lastName?: Maybe<Scalars['String']['output']>;
  patientId: Scalars['ObjectID']['output'];
  phone?: Maybe<Scalars['String']['output']>;
  seqNo?: Maybe<Scalars['String']['output']>;
};

/**
 * Result returned by addRecords / updateRecords.
 * The report is always saved. Warnings are non-blocking completeness hints
 * (e.g. "At least 1 short-term goal required") shown as toasts on the frontend.
 */
export type AddRecordsResult = {
  __typename?: 'AddRecordsResult';
  report: Report;
  warnings: Array<Scalars['String']['output']>;
};

/** Patient type for healthcare recipients */
export type AdditionalOrganization = {
  __typename?: 'AdditionalOrganization';
  addedAt: Scalars['Timestamp']['output'];
  centers: Array<Center>;
  organization: Organization;
};

export type Address = {
  __typename?: 'Address';
  city: Scalars['String']['output'];
  country: Scalars['String']['output'];
  state: Scalars['String']['output'];
  street: Scalars['String']['output'];
  zip: Scalars['String']['output'];
};

export type AddressInput = {
  city: Scalars['String']['input'];
  country: Scalars['String']['input'];
  state: Scalars['String']['input'];
  street: Scalars['String']['input'];
  zip: Scalars['String']['input'];
};

export type Advance = BaseAdvance & DataRow & {
  __typename?: 'Advance';
  _id: Scalars['ObjectID']['output'];
  center: Center;
  createdAt: Scalars['Timestamp']['output'];
  credit?: Maybe<Credit>;
  footer?: Maybe<Scalars['String']['output']>;
  isActive: Scalars['Boolean']['output'];
  items?: Maybe<Array<AdvanceItem>>;
  notes?: Maybe<Scalars['String']['output']>;
  organization: Organization;
  patient: User;
  pdfUrl?: Maybe<Scalars['String']['output']>;
  receipt?: Maybe<Receipt>;
  total: Scalars['Float']['output'];
  updatedAt: Scalars['Timestamp']['output'];
  /** Set on the new advance. Points at the package advance this one replaced. */
  upgradedFrom?: Maybe<Advance>;
  /** Set on the old advance once an upgrade has been committed. */
  upgradedTo?: Maybe<Advance>;
  version: Scalars['Int']['output'];
};

export type AdvanceFilter = {
  centers?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  organization?: InputMaybe<Scalars['ObjectID']['input']>;
  patient?: InputMaybe<Scalars['ObjectID']['input']>;
  /** Each advance's reconciliation status — the same live lookup behind its row icon, not a stored field. */
  reconStatus?: InputMaybe<Array<ReconciliationRowStatus>>;
};

export type AdvanceItem = {
  __typename?: 'AdvanceItem';
  amount: Scalars['Float']['output'];
  associatedPatients?: Maybe<Array<AssociatedPatients>>;
  creditType?: Maybe<CreditType>;
  description?: Maybe<Scalars['String']['output']>;
  item?: Maybe<Package>;
  packageName?: Maybe<Scalars['String']['output']>;
  tokenData?: Maybe<TokenData>;
  type: AdvanceType;
  validTill: Scalars['Timestamp']['output'];
};

export type AdvanceItemBalance = {
  __typename?: 'AdvanceItemBalance';
  amount: Scalars['Float']['output'];
  associatedPatients?: Maybe<Array<AssociatedPatientWithBalance>>;
  creditType?: Maybe<CreditType>;
  description?: Maybe<Scalars['String']['output']>;
  item?: Maybe<Package>;
  packageName?: Maybe<Scalars['String']['output']>;
  /** Remaining sessions for the package owner. */
  sessionBalance?: Maybe<Scalars['Int']['output']>;
  /** Sessions included in this package (enriched from live Package data) */
  sessionCount?: Maybe<Scalars['Int']['output']>;
  /** Price per session (enriched from live Package data) */
  sessionPrice?: Maybe<Scalars['Int']['output']>;
  type: AdvanceType;
  validTill: Scalars['Timestamp']['output'];
};

export type AdvanceItemWithBalance = {
  __typename?: 'AdvanceItemWithBalance';
  advanceItem?: Maybe<AdvanceItemBalance>;
  currentBalance: Scalars['Float']['output'];
};

/**
 * Live status of a pending package/advance "Pay by Link" purchase. The
 * dashboard subscribes to this while waiting for the patient to pay. Keyed by
 * the PaymentLink id rather than an advance id — no Advance exists until the
 * link is paid.
 */
export type AdvancePaymentWatch = {
  __typename?: 'AdvancePaymentWatch';
  /** Set once payment succeeds and the Advance has actually been created. */
  advanceId?: Maybe<Scalars['ObjectID']['output']>;
  amount?: Maybe<Scalars['Float']['output']>;
  /**
   * True when Razorpay captured the payment but the Advance could not be
   * created automatically (e.g. a patient control or credit balance changed
   * between sending the link and it being paid). The money is with Razorpay —
   * a human has to create the advance by hand and reconcile.
   */
  needsReconciliation?: Maybe<Scalars['Boolean']['output']>;
  paymentLinkId: Scalars['ObjectID']['output'];
  /**
   * Set when the Advance was created but its preferred-timing slot could not
   * be (e.g. a genuine duplicate by the time payment landed). Non-fatal — the
   * package is still granted; staff add the slot by hand.
   */
  preferredTimingError?: Maybe<Scalars['String']['output']>;
  settlementError?: Maybe<Scalars['String']['output']>;
  shortUrl?: Maybe<Scalars['String']['output']>;
  status: PaymentLinkStatus;
};

export enum AdvanceSortField {
  CreatedAt = 'CREATED_AT',
  SeqNo = 'SEQ_NO',
  Total = 'TOTAL',
  UpdatedAt = 'UPDATED_AT'
}

export type AdvanceSortInput = {
  field: AdvanceSortField;
  order?: InputMaybe<SortOrder>;
};

export enum AdvanceType {
  Credit = 'CREDIT',
  Package = 'PACKAGE',
  Referral = 'REFERRAL',
  Refund = 'REFUND',
  Token = 'TOKEN'
}

export type AdvanceWithBalance = {
  __typename?: 'AdvanceWithBalance';
  advance?: Maybe<AdvanceWithItemBalance>;
  currentBalance: Scalars['Float']['output'];
};

export type AdvanceWithItemBalance = BaseAdvance & DataRow & {
  __typename?: 'AdvanceWithItemBalance';
  _id: Scalars['ObjectID']['output'];
  center: Center;
  createdAt: Scalars['Timestamp']['output'];
  credit?: Maybe<Credit>;
  footer?: Maybe<Scalars['String']['output']>;
  isActive: Scalars['Boolean']['output'];
  itemsWithBalance?: Maybe<Array<AdvanceItemWithBalance>>;
  notes?: Maybe<Scalars['String']['output']>;
  organization: Organization;
  patient: User;
  pdfUrl?: Maybe<Scalars['String']['output']>;
  receipt?: Maybe<Receipt>;
  total: Scalars['Float']['output'];
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

export type AdviceRecord = {
  __typename?: 'AdviceRecord';
  advice?: Maybe<Scalars['String']['output']>;
};

export type AdviceRecordInput = {
  advice?: InputMaybe<Scalars['String']['input']>;
};

/** Follow-up or ongoing assessment for Agent Reports */
export type AgentAssessment = {
  __typename?: 'AgentAssessment';
  objectiveAssessment?: Maybe<Array<Maybe<AgentPhysio>>>;
  plan?: Maybe<AgentSnc>;
  rpe?: Maybe<AgentRpe>;
  subjectiveAssessment?: Maybe<AgentSubjective>;
};

export type AgentAssessmentInput = {
  objectiveAssessment?: InputMaybe<Array<InputMaybe<AgentPhysioInput>>>;
  plan?: InputMaybe<AgentSncInput>;
  rpe?: InputMaybe<AgentRepInput>;
  subjectiveAssessment?: InputMaybe<AgentSubjectiveInput>;
};

/** Chief complaints, clinical history and pain score */
export type AgentClinicalDetails = {
  __typename?: 'AgentClinicalDetails';
  chiefComplaints?: Maybe<Scalars['String']['output']>;
  clientHistory?: Maybe<Scalars['String']['output']>;
  nprs?: Maybe<Scalars['String']['output']>;
};

export type AgentClinicalDetailsInput = {
  chiefComplaints?: InputMaybe<Scalars['String']['input']>;
  clientHistory?: InputMaybe<Scalars['String']['input']>;
  nprs?: InputMaybe<Scalars['String']['input']>;
};

export type AgentFirstAdvice = {
  __typename?: 'AgentFirstAdvice';
  advice?: Maybe<Scalars['String']['output']>;
};

export type AgentFirstAdviceInput = {
  advice?: InputMaybe<Scalars['String']['input']>;
};

/** First assessment details for Agent Reports (dashboard field set) */
export type AgentFirstAssessment = {
  __typename?: 'AgentFirstAssessment';
  advice?: Maybe<AgentFirstAdvice>;
  clinicalDetails?: Maybe<AgentClinicalDetails>;
  doctorsNote?: Maybe<Scalars['String']['output']>;
  objectiveAssessment?: Maybe<AgentFirstObjectiveAssessment>;
  patientGoals?: Maybe<AgentFirstPatientGoals>;
  provisionalDiagnosis?: Maybe<AgentFirstProvisionalDiagnosis>;
  recommendations?: Maybe<Array<Maybe<AgentFirstRecommendation>>>;
  subjectiveAssessment?: Maybe<AgentFirstSubjectiveAssessment>;
};

export type AgentFirstAssessmentInput = {
  advice?: InputMaybe<AgentFirstAdviceInput>;
  clinicalDetails?: InputMaybe<AgentClinicalDetailsInput>;
  doctorsNote?: InputMaybe<Scalars['String']['input']>;
  objectiveAssessment?: InputMaybe<AgentFirstObjectiveAssessmentInput>;
  patientGoals?: InputMaybe<AgentFirstPatientGoalsInput>;
  provisionalDiagnosis?: InputMaybe<AgentFirstProvisionalDiagnosisInput>;
  recommendations?: InputMaybe<Array<InputMaybe<AgentFirstRecommendationInput>>>;
  subjectiveAssessment?: InputMaybe<AgentFirstSubjectiveAssessmentInput>;
};

/** Objective tests, each with unit, value, left and right results and data type */
export type AgentFirstObjectiveAssessment = {
  __typename?: 'AgentFirstObjectiveAssessment';
  tests?: Maybe<Array<Maybe<AgentFirstObjectiveTest>>>;
};

export type AgentFirstObjectiveAssessmentInput = {
  tests?: InputMaybe<Array<InputMaybe<AgentFirstObjectiveTestInput>>>;
};

export type AgentFirstObjectiveTest = {
  __typename?: 'AgentFirstObjectiveTest';
  comments?: Maybe<Scalars['String']['output']>;
  dataType?: Maybe<Scalars['String']['output']>;
  left?: Maybe<Scalars['String']['output']>;
  leftPositiveNegative?: Maybe<PositiveNegativeValue>;
  objectId?: Maybe<Scalars['ObjectID']['output']>;
  positiveNegative?: Maybe<PositiveNegativeValue>;
  right?: Maybe<Scalars['String']['output']>;
  rightPositiveNegative?: Maybe<PositiveNegativeValue>;
  testName?: Maybe<Scalars['String']['output']>;
  unitName?: Maybe<Scalars['String']['output']>;
  value?: Maybe<Scalars['String']['output']>;
};

export type AgentFirstObjectiveTestInput = {
  comments?: InputMaybe<Scalars['String']['input']>;
  dataType?: InputMaybe<Scalars['String']['input']>;
  left?: InputMaybe<Scalars['String']['input']>;
  leftPositiveNegative?: InputMaybe<PositiveNegativeValue>;
  objectId?: InputMaybe<Scalars['ObjectID']['input']>;
  positiveNegative?: InputMaybe<PositiveNegativeValue>;
  right?: InputMaybe<Scalars['String']['input']>;
  rightPositiveNegative?: InputMaybe<PositiveNegativeValue>;
  testName?: InputMaybe<Scalars['String']['input']>;
  unitName?: InputMaybe<Scalars['String']['input']>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type AgentFirstPatientGoal = {
  __typename?: 'AgentFirstPatientGoal';
  goal?: Maybe<Scalars['String']['output']>;
  targetDate?: Maybe<Scalars['String']['output']>;
};

export type AgentFirstPatientGoalInput = {
  goal?: InputMaybe<Scalars['String']['input']>;
  targetDate?: InputMaybe<Scalars['String']['input']>;
};

/** Short-term and long-term patient goals */
export type AgentFirstPatientGoals = {
  __typename?: 'AgentFirstPatientGoals';
  longTermGoals?: Maybe<Array<Maybe<AgentFirstPatientGoal>>>;
  shortTermGoals?: Maybe<Array<Maybe<AgentFirstPatientGoal>>>;
};

export type AgentFirstPatientGoalsInput = {
  longTermGoals?: InputMaybe<Array<InputMaybe<AgentFirstPatientGoalInput>>>;
  shortTermGoals?: InputMaybe<Array<InputMaybe<AgentFirstPatientGoalInput>>>;
};

export type AgentFirstProvisionalDiagnosis = {
  __typename?: 'AgentFirstProvisionalDiagnosis';
  diagnosis?: Maybe<Scalars['String']['output']>;
};

export type AgentFirstProvisionalDiagnosisInput = {
  diagnosis?: InputMaybe<Scalars['String']['input']>;
};

/** Therapy recommendations */
export type AgentFirstRecommendation = {
  __typename?: 'AgentFirstRecommendation';
  /** DAILY, WEEKLY, MONTHLY or ONE_TIME. Older reports hold a number of sessions per week. */
  frequency?: Maybe<Scalars['String']['output']>;
  sessionCount?: Maybe<Scalars['Int']['output']>;
  sessionType?: Maybe<Scalars['String']['output']>;
};

export type AgentFirstRecommendationInput = {
  /** DAILY, WEEKLY, MONTHLY or ONE_TIME. Older reports hold a number of sessions per week. */
  frequency?: InputMaybe<Scalars['String']['input']>;
  sessionCount?: InputMaybe<Scalars['Int']['input']>;
  sessionType?: InputMaybe<Scalars['String']['input']>;
};

/** Qualitative subjective assessment text */
export type AgentFirstSubjectiveAssessment = {
  __typename?: 'AgentFirstSubjectiveAssessment';
  assessment?: Maybe<Scalars['String']['output']>;
};

export type AgentFirstSubjectiveAssessmentInput = {
  assessment?: InputMaybe<Scalars['String']['input']>;
};

/** A signed token that lets the signed-in clinician open the Clinician Agent for one patient and appointment. */
export type AgentHandoff = {
  __typename?: 'AgentHandoff';
  expiresAt: Scalars['Timestamp']['output'];
  token: Scalars['String']['output'];
};

/** Physiotherapy Entry for Agent Reports */
export type AgentPhysio = {
  __typename?: 'AgentPhysio';
  record?: Maybe<Scalars['ObjectID']['output']>;
  tests: Array<Maybe<ObjectiveTest>>;
};

export type AgentPhysioInput = {
  record?: InputMaybe<Scalars['ObjectID']['input']>;
  tests?: InputMaybe<Array<InputMaybe<ObjectiveTestInput>>>;
};

export type AgentRepInput = {
  record?: InputMaybe<Scalars['ObjectID']['input']>;
  value?: InputMaybe<Scalars['Int']['input']>;
};

export type AgentRpe = {
  __typename?: 'AgentRPE';
  record?: Maybe<Scalars['ObjectID']['output']>;
  value?: Maybe<Scalars['Int']['output']>;
};

/** Main Agent Report Type */
export type AgentReport = DataRow & {
  __typename?: 'AgentReport';
  _id: Scalars['ObjectID']['output'];
  /** Reference to appointment */
  appointment: Appointment;
  /** Follow-up or ongoing assessment */
  assessment?: Maybe<AgentAssessment>;
  /** Reference to center */
  center?: Maybe<Center>;
  /** Reference to doctor */
  consultant?: Maybe<User>;
  createdAt: Scalars['Timestamp']['output'];
  /** Initial assessment details */
  firstAssessment?: Maybe<AgentFirstAssessment>;
  isAccepted?: Maybe<Scalars['Boolean']['output']>;
  isActive: Scalars['Boolean']['output'];
  isFilledCompletely?: Maybe<Scalars['Boolean']['output']>;
  /** Reference to organization */
  organization?: Maybe<Organization>;
  /** Reference to patient */
  patient: User;
  /** Physiotherapy assessment */
  physio?: Maybe<Array<Maybe<AgentPhysio>>>;
  /** Reference to report */
  report?: Maybe<Scalars['ObjectID']['output']>;
  /** Strength and conditioning plan */
  snc?: Maybe<Array<Maybe<AgentSnc>>>;
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

/** Strength and Conditioning Plan for Agent Reports */
export type AgentSnc = {
  __typename?: 'AgentSNC';
  advice?: Maybe<Scalars['String']['output']>;
  plans?: Maybe<Array<Maybe<Plan>>>;
  record?: Maybe<Scalars['ObjectID']['output']>;
};

export type AgentSncInput = {
  advice?: InputMaybe<Scalars['String']['input']>;
  plans?: InputMaybe<Array<InputMaybe<PlanInput>>>;
  record?: InputMaybe<Scalars['ObjectID']['input']>;
};

/** Subjective inputs from patient */
export type AgentSubjective = {
  __typename?: 'AgentSubjective';
  assessment?: Maybe<Scalars['String']['output']>;
  record?: Maybe<Scalars['ObjectID']['output']>;
};

export type AgentSubjectiveInput = {
  assessment?: InputMaybe<Scalars['String']['input']>;
  record?: InputMaybe<Scalars['ObjectID']['input']>;
};

/**
 * AI-generated patient card saved on the report.
 * Mirrors the recommendation-data collection:
 *   top3ActionAreas: the 3 focus areas (from top_3_action_areas)
 *   nextSessionPlan: plan for the next session (from next_session_plan)
 *   createdAt / updatedAt: timestamps from the source recommendation-data doc
 */
export type AiPatientCard = {
  __typename?: 'AiPatientCard';
  createdAt?: Maybe<Scalars['Timestamp']['output']>;
  nextSessionPlan?: Maybe<Scalars['String']['output']>;
  top3ActionAreas?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  updatedAt?: Maybe<Scalars['Timestamp']['output']>;
};

export type AiPatientCardInput = {
  createdAt?: InputMaybe<Scalars['Timestamp']['input']>;
  nextSessionPlan?: InputMaybe<Scalars['String']['input']>;
  top3ActionAreas?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  updatedAt?: InputMaybe<Scalars['Timestamp']['input']>;
};

export type AlertItem = {
  __typename?: 'AlertItem';
  /** Consultant designation(s) this alert is about (e.g. Physiotherapist, SNC_Coach). Empty when not tied to sessions. */
  designations: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  priority: Scalars['Int']['output'];
  relatedTab?: Maybe<Scalars['String']['output']>;
  ruleDescription: Scalars['String']['output'];
  ruleName: Scalars['String']['output'];
  ruleSeqNo: Scalars['String']['output'];
  severity: RuleSeverity;
  triggerDate: Scalars['Timestamp']['output'];
};

export type ApiKey = DataRow & {
  __typename?: 'ApiKey';
  _id: Scalars['ObjectID']['output'];
  createdAt: Scalars['Timestamp']['output'];
  isActive: Scalars['Boolean']['output'];
  keyHash?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  permissions?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  seqNo?: Maybe<Scalars['String']['output']>;
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

export type ApiKeyResponse = {
  __typename?: 'ApiKeyResponse';
  key: Scalars['String']['output'];
  name: Scalars['String']['output'];
  permissions: Array<Scalars['String']['output']>;
};

export enum AppPlatform {
  Android = 'ANDROID',
  Ios = 'IOS'
}

export type AppVersionInfo = {
  __typename?: 'AppVersionInfo';
  /**
   * Most recently published store version. The client can offer a dismissible
   * "update available" prompt when its installed version is below this but
   * still >= minimumVersion.
   */
  latestVersion: Scalars['String']['output'];
  /**
   * Lowest native app version still allowed to use the app. The client should
   * block usage (force update) if its installed version is below this.
   */
  minimumVersion: Scalars['String']['output'];
  /** App Store / Play Store URL to send the user to in order to update. */
  updateUrl: Scalars['String']['output'];
};

export type ApplyCouponInput = {
  anonymousId?: InputMaybe<Scalars['String']['input']>;
  appointmentId: Scalars['ObjectID']['input'];
  centerId?: InputMaybe<Scalars['ObjectID']['input']>;
  code: Scalars['String']['input'];
  /** Price of the eligible line, in paise — used to compute the quote. */
  invoiceAmountPaise?: InputMaybe<Scalars['Float']['input']>;
  patientId: Scalars['ObjectID']['input'];
  serviceId?: InputMaybe<Scalars['ObjectID']['input']>;
  sessionId?: InputMaybe<Scalars['String']['input']>;
};

export type ApplyPatientControlInput = {
  /** Optional epoch ms. Omit or null for a permanent control. */
  expiresAt?: InputMaybe<Scalars['Timestamp']['input']>;
  /** Required for BLOCK_DATE_RANGE and BLOCK_TIME_SLOTS. */
  params?: InputMaybe<ControlParamsInput>;
  patientId: Scalars['ObjectID']['input'];
  reason: Scalars['String']['input'];
  type: ControlType;
};

/** Appointment */
export type Appointment = DataRow & {
  __typename?: 'Appointment';
  _id: Scalars['ObjectID']['output'];
  appointmentEndTime?: Maybe<Scalars['DateTime']['output']>;
  appointmentStartTime?: Maybe<Scalars['DateTime']['output']>;
  bookedBy?: Maybe<User>;
  bookingMeta?: Maybe<BookingMeta>;
  cancellationDetails?: Maybe<CancellationDetails>;
  cancellationNote?: Maybe<Scalars['String']['output']>;
  cancellationReason?: Maybe<CancellationReason>;
  cancelledAt?: Maybe<Scalars['Timestamp']['output']>;
  cancelledBy?: Maybe<User>;
  category?: Maybe<PatientCategory>;
  center: Center;
  consultant?: Maybe<User>;
  createdAt: Scalars['Timestamp']['output'];
  event: AppointmentEvent;
  invoice?: Maybe<Invoice>;
  isActive: Scalars['Boolean']['output'];
  isPrepaid?: Maybe<Scalars['Boolean']['output']>;
  isWaitlisted: Scalars['Boolean']['output'];
  medium: AppointmentMedium;
  meetingLink?: Maybe<Scalars['String']['output']>;
  notes?: Maybe<Scalars['String']['output']>;
  patient: User;
  promotion?: Maybe<AppointmentPromotion>;
  report?: Maybe<Report>;
  rescheduledFrom?: Maybe<Array<Appointment>>;
  rescheduledTo?: Maybe<Appointment>;
  seqNo: Scalars['String']['output'];
  status: AppointmentStatus;
  tokenAdvance?: Maybe<Advance>;
  treatment?: Maybe<Service>;
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
  visitType: AppointmentVisitType;
};

export type AppointmentEvent = BaseEvent & DataRow & {
  __typename?: 'AppointmentEvent';
  _id: Scalars['ObjectID']['output'];
  appointment: Appointment;
  attendees: Array<User>;
  center?: Maybe<Center>;
  createdAt: Scalars['Timestamp']['output'];
  description?: Maybe<Scalars['String']['output']>;
  endTime: Scalars['Timestamp']['output'];
  eventId?: Maybe<Scalars['String']['output']>;
  eventType: EventType;
  host: EventHost;
  hostType: EventHostType;
  isActive: Scalars['Boolean']['output'];
  isWaitlisted: Scalars['Boolean']['output'];
  meetingLink?: Maybe<Scalars['String']['output']>;
  organization: Organization;
  recurrenceRule?: Maybe<Recurrence>;
  seqNo: Scalars['String']['output'];
  startTime: Scalars['Timestamp']['output'];
  title: Scalars['String']['output'];
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

export type AppointmentFilter = {
  /** Filter by cancellationDetails.status (and pending cancellation-fee invoices for FEE_PENDING). */
  cancellationStatuses?: InputMaybe<Array<CancellationStatus>>;
  category?: InputMaybe<PatientCategory>;
  center?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  consultant?: InputMaybe<Scalars['ObjectID']['input']>;
  medium?: InputMaybe<AppointmentMedium>;
  notAssigned?: InputMaybe<Scalars['Boolean']['input']>;
  patient?: InputMaybe<Scalars['ObjectID']['input']>;
  status?: InputMaybe<AppointmentStatus>;
  treatment?: InputMaybe<Scalars['ObjectID']['input']>;
  visitType?: InputMaybe<AppointmentVisitType>;
};

export enum AppointmentMedium {
  InPerson = 'IN_PERSON',
  Online = 'ONLINE'
}

export type AppointmentPromotion = {
  __typename?: 'AppointmentPromotion';
  applicationId?: Maybe<Scalars['ObjectID']['output']>;
  benefitSummary?: Maybe<Scalars['String']['output']>;
  campaignId?: Maybe<Scalars['ObjectID']['output']>;
  campaignVersion?: Maybe<Scalars['Int']['output']>;
  code?: Maybe<Scalars['String']['output']>;
  discountPaise?: Maybe<Scalars['Int']['output']>;
};

export type AppointmentPromotionInput = {
  applicationId?: InputMaybe<Scalars['ObjectID']['input']>;
  benefitSummary?: InputMaybe<Scalars['String']['input']>;
  campaignId?: InputMaybe<Scalars['ObjectID']['input']>;
  campaignVersion?: InputMaybe<Scalars['Int']['input']>;
  code: Scalars['String']['input'];
  discountPaise?: InputMaybe<Scalars['Int']['input']>;
};

export enum AppointmentStatus {
  Booked = 'BOOKED',
  CancellationFeePaid = 'CANCELLATION_FEE_PAID',
  Cancelled = 'CANCELLED',
  InvoiceGenerated = 'INVOICE_GENERATED',
  Paid = 'PAID',
  PrePaid = 'PRE_PAID',
  TokenPaid = 'TOKEN_PAID',
  TokenPending = 'TOKEN_PENDING',
  Visited = 'VISITED',
  Waitlisted = 'WAITLISTED'
}

export enum AppointmentVisitType {
  FirstVisit = 'FIRST_VISIT',
  FollowUp = 'FOLLOW_UP'
}

export type ApproveReconciliationMatchInput = {
  /** An EXISTING_PAYMENT or SPLIT suggestion on the case. Omit and pass paymentIds for a manual pick. */
  candidateId?: InputMaybe<Scalars['String']['input']>;
  caseId: Scalars['ObjectID']['input'];
  /** The case revision the reviewer saw — a changed case is rejected as a conflict. */
  expectedRevision?: InputMaybe<Scalars['Int']['input']>;
  idempotencyKey?: InputMaybe<Scalars['String']['input']>;
  paymentIds?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  reason: Scalars['String']['input'];
};

export enum AssessmentGoalType {
  Objective = 'OBJECTIVE',
  Subjective = 'SUBJECTIVE'
}

export type AssignCouponCodeInput = {
  couponCodeId: Scalars['ObjectID']['input'];
  patientId: Scalars['ObjectID']['input'];
};

export type AssignPermissionInput = {
  permissions: Array<PermissionInput>;
  scope: Scalars['ObjectID']['input'];
  scopeType: ScopeType;
  user: Scalars['ObjectID']['input'];
};

export type AssignUserRoleInput = {
  role: Scalars['ObjectID']['input'];
  scope: Scalars['ObjectID']['input'];
  scopeType: ScopeType;
  user: Scalars['ObjectID']['input'];
};

export type AssociatedPatientWithBalance = {
  __typename?: 'AssociatedPatientWithBalance';
  amount: Scalars['Float']['output'];
  currentBalance: Scalars['Float']['output'];
  patient: User;
  /** Remaining sessions for this associated patient. */
  sessionBalance?: Maybe<Scalars['Int']['output']>;
};

export type AssociatedPatients = {
  __typename?: 'AssociatedPatients';
  amount: Scalars['Float']['output'];
  patient: User;
};

export type AssociatedPatientsInput = {
  amount: Scalars['Float']['input'];
  patient: Scalars['ObjectID']['input'];
};

export type AttachReconciliationCaptureInput = {
  candidateId?: InputMaybe<Scalars['String']['input']>;
  caseId: Scalars['ObjectID']['input'];
  /** The patient's credits that cover a shortfall (token never applied, etc.), drawn from in order. */
  creditIds?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  expectedRevision?: InputMaybe<Scalars['Int']['input']>;
  idempotencyKey?: InputMaybe<Scalars['String']['input']>;
  /** Any unpaid invoice — e.g. one just created from this capture. */
  invoiceId?: InputMaybe<Scalars['ObjectID']['input']>;
  reason: Scalars['String']['input'];
};

export enum AuditCategory {
  Access = 'ACCESS',
  Audit = 'AUDIT',
  Security = 'SECURITY'
}

export type AuditChange = {
  __typename?: 'AuditChange';
  field: Scalars['String']['output'];
  newValue?: Maybe<Scalars['JSON']['output']>;
  oldValue?: Maybe<Scalars['JSON']['output']>;
};

export type AuditIntegrityResult = {
  __typename?: 'AuditIntegrityResult';
  checked: Scalars['Int']['output'];
  invalid: Scalars['Int']['output'];
  invalidIds: Array<Scalars['ObjectID']['output']>;
  valid: Scalars['Int']['output'];
};

export type AuditLogEntry = {
  __typename?: 'AuditLogEntry';
  _id: Scalars['ObjectID']['output'];
  actorId?: Maybe<Scalars['ObjectID']['output']>;
  actorName?: Maybe<Scalars['String']['output']>;
  actorRole?: Maybe<Scalars['String']['output']>;
  category: AuditCategory;
  center?: Maybe<Scalars['ObjectID']['output']>;
  changes?: Maybe<Array<AuditChange>>;
  createdAt: Scalars['DateTime']['output'];
  integrityHash: Scalars['String']['output'];
  ipAddress?: Maybe<Scalars['String']['output']>;
  logType: AuditLogType;
  metadata?: Maybe<Scalars['JSON']['output']>;
  onBehalfOf?: Maybe<Scalars['ObjectID']['output']>;
  organization?: Maybe<Scalars['ObjectID']['output']>;
  outcome: AuditOutcome;
  platform?: Maybe<Scalars['String']['output']>;
  requestId?: Maybe<Scalars['String']['output']>;
  snapshot?: Maybe<Scalars['JSON']['output']>;
  sourceModule?: Maybe<Scalars['String']['output']>;
  targetId?: Maybe<Scalars['ObjectID']['output']>;
  targetLabel?: Maybe<Scalars['String']['output']>;
  targetType?: Maybe<Scalars['String']['output']>;
  tier?: Maybe<Scalars['String']['output']>;
  userAgent?: Maybe<Scalars['String']['output']>;
};

/**
 * Filter for the audit log. A date range (from/to) is REQUIRED to prevent
 * unbounded full-collection scans (PRD §10.8).
 */
export type AuditLogFilter = {
  actorId?: InputMaybe<Scalars['ObjectID']['input']>;
  actorRole?: InputMaybe<Scalars['String']['input']>;
  category?: InputMaybe<AuditCategory>;
  center?: InputMaybe<Scalars['ObjectID']['input']>;
  from: Scalars['DateTime']['input'];
  logType?: InputMaybe<Array<AuditLogType>>;
  outcome?: InputMaybe<AuditOutcome>;
  /** Free-text over actor name, target label and IP address. */
  search?: InputMaybe<Scalars['String']['input']>;
  targetId?: InputMaybe<Scalars['ObjectID']['input']>;
  targetType?: InputMaybe<Scalars['String']['input']>;
  to: Scalars['DateTime']['input'];
};

export type AuditLogPage = {
  __typename?: 'AuditLogPage';
  data: Array<AuditLogEntry>;
  hasNext: Scalars['Boolean']['output'];
  hasPrevious: Scalars['Boolean']['output'];
  nextCursor?: Maybe<Scalars['String']['output']>;
  prevCursor?: Maybe<Scalars['String']['output']>;
};

export enum AuditLogType {
  AuthFailed = 'AUTH_FAILED',
  Create = 'CREATE',
  Delete = 'DELETE',
  Export = 'EXPORT',
  Login = 'LOGIN',
  Logout = 'LOGOUT',
  PermissionDenied = 'PERMISSION_DENIED',
  Restore = 'RESTORE',
  SessionEnd = 'SESSION_END',
  SessionStart = 'SESSION_START',
  StatusChange = 'STATUS_CHANGE',
  Update = 'UPDATE',
  View = 'VIEW',
  Waiver = 'WAIVER'
}

export enum AuditOutcome {
  Failure = 'FAILURE',
  Success = 'SUCCESS'
}

export enum AuditPageDirection {
  Backward = 'BACKWARD',
  Forward = 'FORWARD'
}

export type AuditSecurityAccount = {
  __typename?: 'AuditSecurityAccount';
  actorId?: Maybe<Scalars['ObjectID']['output']>;
  actorName?: Maybe<Scalars['String']['output']>;
  failures: Scalars['Int']['output'];
  flagged: Scalars['Boolean']['output'];
};

export type AuditSecuritySummary = {
  __typename?: 'AuditSecuritySummary';
  affectedAccounts: Array<AuditSecurityAccount>;
  authFailedCount: Scalars['Int']['output'];
  generatedAt: Scalars['DateTime']['output'];
  permissionDeniedCount: Scalars['Int']['output'];
  windowHours: Scalars['Int']['output'];
};

export type AuthenticatedSession = {
  __typename?: 'AuthenticatedSession';
  permissions: Array<Permission>;
  refreshToken: Scalars['String']['output'];
  token: Scalars['String']['output'];
  user: User;
};

export type AutomationRule = {
  __typename?: 'AutomationRule';
  _id: Scalars['ObjectID']['output'];
  actions: Array<AutomationRuleAction>;
  conditions: Array<AutomationRuleCondition>;
  createdAt: Scalars['Timestamp']['output'];
  description: Scalars['String']['output'];
  event: RuleEvent;
  isActive: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  organization: Organization;
  seqNo: Scalars['String']['output'];
  updatedAt: Scalars['Timestamp']['output'];
};

export type AutomationRuleAction = {
  __typename?: 'AutomationRuleAction';
  params?: Maybe<Scalars['JSON']['output']>;
  type: RuleActionType;
};

export type AutomationRuleActionInput = {
  params?: InputMaybe<Scalars['JSON']['input']>;
  type: RuleActionType;
};

export type AutomationRuleCondition = {
  __typename?: 'AutomationRuleCondition';
  params?: Maybe<Scalars['JSON']['output']>;
  type: RuleConditionType;
};

export type AutomationRuleConditionInput = {
  params?: InputMaybe<Scalars['JSON']['input']>;
  type: RuleConditionType;
};

export type AvailabilityEvent = BaseEvent & DataRow & {
  __typename?: 'AvailabilityEvent';
  _id: Scalars['ObjectID']['output'];
  attendees?: Maybe<Array<User>>;
  availabilityStatus: AvailabilityStatus;
  center?: Maybe<Center>;
  createdAt: Scalars['Timestamp']['output'];
  description?: Maybe<Scalars['String']['output']>;
  endTime: Scalars['Time']['output'];
  eventId?: Maybe<Scalars['String']['output']>;
  eventType: EventType;
  host: EventHost;
  hostType: EventHostType;
  isActive: Scalars['Boolean']['output'];
  isAvailable: Scalars['Boolean']['output'];
  organization: Organization;
  recurrenceRule: Recurrence;
  seqNo: Scalars['String']['output'];
  startTime: Scalars['Time']['output'];
  title: Scalars['String']['output'];
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

export type AvailabilitySlot = {
  __typename?: 'AvailabilitySlot';
  centerId: Scalars['ObjectID']['output'];
  centerName: Scalars['String']['output'];
  endTime: Scalars['Time']['output'];
  startTime: Scalars['Time']['output'];
};

export enum AvailabilityStatus {
  Available = 'AVAILABLE',
  Break = 'BREAK',
  Holiday = 'HOLIDAY',
  Interview = 'INTERVIEW',
  Leave = 'LEAVE',
  Meeting = 'MEETING',
  Unavailable = 'UNAVAILABLE'
}

export type AvailableCoupon = {
  __typename?: 'AvailableCoupon';
  _id: Scalars['ObjectID']['output'];
  /** What the code gives, in one patient-facing sentence. */
  benefitSummary?: Maybe<Scalars['String']['output']>;
  campaign: Campaign;
  /** Centres the offer is limited to; empty = every centre. */
  centerNames: Array<Scalars['String']['output']>;
  code: Scalars['String']['output'];
  /** Who the offer is for, e.g. "For your first visit". */
  eligibilityText?: Maybe<Scalars['String']['output']>;
  /** Services the offer is limited to; empty = any service. */
  serviceNames: Array<Scalars['String']['output']>;
  /** When the code can first / last be used (code dates, else campaign dates). */
  validFrom?: Maybe<Scalars['DateTime']['output']>;
  validUntil?: Maybe<Scalars['DateTime']['output']>;
};

/** One page of the signed-in patient's coupons. */
export type AvailableCouponsPage = {
  __typename?: 'AvailableCouponsPage';
  hasMore: Scalars['Boolean']['output'];
  items: Array<AvailableCoupon>;
  /** Pass as `after` to get the next page. */
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type BaseAdvance = {
  _id: Scalars['ObjectID']['output'];
  center: Center;
  createdAt: Scalars['Timestamp']['output'];
  credit?: Maybe<Credit>;
  footer?: Maybe<Scalars['String']['output']>;
  isActive: Scalars['Boolean']['output'];
  notes?: Maybe<Scalars['String']['output']>;
  organization: Organization;
  patient: User;
  pdfUrl?: Maybe<Scalars['String']['output']>;
  receipt?: Maybe<Receipt>;
  total: Scalars['Float']['output'];
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

export type BaseEvent = {
  _id: Scalars['ObjectID']['output'];
  attendees?: Maybe<Array<User>>;
  center?: Maybe<Center>;
  createdAt: Scalars['Timestamp']['output'];
  description?: Maybe<Scalars['String']['output']>;
  eventId?: Maybe<Scalars['String']['output']>;
  eventType: EventType;
  host: EventHost;
  hostType: EventHostType;
  isActive: Scalars['Boolean']['output'];
  organization: Organization;
  recurrenceRule?: Maybe<Recurrence>;
  seqNo: Scalars['String']['output'];
  title: Scalars['String']['output'];
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

export enum BenefitMechanism {
  AttributionOnly = 'ATTRIBUTION_ONLY',
  BonusSessions = 'BONUS_SESSIONS',
  BuyXGetY = 'BUY_X_GET_Y',
  DualSidedReferral = 'DUAL_SIDED_REFERRAL',
  FixedPromotionalPrice = 'FIXED_PROMOTIONAL_PRICE',
  FlatDiscount = 'FLAT_DISCOUNT',
  FutureCredit = 'FUTURE_CREDIT',
  PercentageDiscount = 'PERCENTAGE_DISCOUNT'
}

export enum BookedByRole {
  Patient = 'PATIENT',
  Receptionist = 'RECEPTIONIST'
}

export type BookingMeta = {
  __typename?: 'BookingMeta';
  bookedByRole?: Maybe<BookedByRole>;
  bookedByUser?: Maybe<User>;
  bookedByUserId?: Maybe<Scalars['ObjectID']['output']>;
  bookingDate?: Maybe<Scalars['Timestamp']['output']>;
  bookingUrl?: Maybe<Scalars['String']['output']>;
  campaign?: Maybe<CampaignData>;
  marketplaceName?: Maybe<Scalars['String']['output']>;
  platform?: Maybe<Scalars['String']['output']>;
  source: BookingSource;
  sourceUrl?: Maybe<Scalars['String']['output']>;
  webTracking?: Maybe<WebTrackingData>;
};

export enum BookingSource {
  Api = 'API',
  App = 'APP',
  Dashboard = 'DASHBOARD',
  Import = 'IMPORT',
  Marketplace = 'MARKETPLACE',
  Partner = 'PARTNER',
  Website = 'WEBSITE',
  Whatsapp = 'WHATSAPP'
}

export enum CalculationType {
  Average = 'AVERAGE',
  Difference = 'DIFFERENCE',
  LessThan = 'LESS_THAN',
  Manual = 'MANUAL',
  PositiveNegative = 'POSITIVE_NEGATIVE',
  Range = 'RANGE',
  Sum = 'SUM'
}

/**
 * One campaign -> exactly one benefit mechanism; many codes.
 * `benefit` shape depends on `mechanism` (see docs/coupon-campaign-architecture.md).
 */
export type Campaign = {
  __typename?: 'Campaign';
  _id: Scalars['ObjectID']['output'];
  benefit: Scalars['JSON']['output'];
  benefitHistory?: Maybe<Array<CampaignBenefitVersion>>;
  centers?: Maybe<Array<Scalars['ObjectID']['output']>>;
  communication?: Maybe<CampaignCommunication>;
  createdAt: Scalars['DateTime']['output'];
  description?: Maybe<Scalars['String']['output']>;
  distribution: CampaignDistribution;
  eligibility: CampaignEligibility;
  endDate?: Maybe<Scalars['DateTime']['output']>;
  excludedServices?: Maybe<Array<Scalars['ObjectID']['output']>>;
  isActive: Scalars['Boolean']['output'];
  /** The organization's app Refer-a-Friend program. Patient referral codes are auto-issued only from this campaign. */
  isDefaultReferral: Scalars['Boolean']['output'];
  limits?: Maybe<CampaignLimits>;
  mechanism: BenefitMechanism;
  name: Scalars['String']['output'];
  notes?: Maybe<Scalars['String']['output']>;
  objective: CampaignObjective;
  organization: Scalars['ObjectID']['output'];
  partnerNotes?: Maybe<Scalars['String']['output']>;
  pausedAt?: Maybe<Scalars['DateTime']['output']>;
  pausedBy?: Maybe<Scalars['ObjectID']['output']>;
  publishedAt?: Maybe<Scalars['DateTime']['output']>;
  publishedBy?: Maybe<Scalars['ObjectID']['output']>;
  seqNo: Scalars['String']['output'];
  services?: Maybe<Array<Scalars['ObjectID']['output']>>;
  slug?: Maybe<Scalars['String']['output']>;
  stackingAllowed: Scalars['Boolean']['output'];
  startDate?: Maybe<Scalars['DateTime']['output']>;
  status: CampaignStatus;
  termsAndConditions?: Maybe<Scalars['String']['output']>;
  termsVersion: Scalars['Int']['output'];
  updatedAt: Scalars['DateTime']['output'];
  version?: Maybe<Scalars['Int']['output']>;
};

export type CampaignBenefitVersion = {
  __typename?: 'CampaignBenefitVersion';
  benefit: Scalars['JSON']['output'];
  mechanism: BenefitMechanism;
  replacedAt: Scalars['DateTime']['output'];
  version: Scalars['Int']['output'];
};

export type CampaignCommunication = {
  __typename?: 'CampaignCommunication';
  postApplicationMessage?: Maybe<Scalars['String']['output']>;
  preApplicationMessage?: Maybe<Scalars['String']['output']>;
};

export type CampaignCommunicationInput = {
  postApplicationMessage?: InputMaybe<Scalars['String']['input']>;
  preApplicationMessage?: InputMaybe<Scalars['String']['input']>;
};

export type CampaignData = {
  __typename?: 'CampaignData';
  assetId?: Maybe<Scalars['String']['output']>;
  placement?: Maybe<Scalars['String']['output']>;
  /** Marketing source from before this website booking, when one existed */
  prevUtmSource?: Maybe<Scalars['String']['output']>;
  utmAdgroup?: Maybe<Scalars['String']['output']>;
  utmCampaign?: Maybe<Scalars['String']['output']>;
  utmContent?: Maybe<Scalars['String']['output']>;
  utmDevice?: Maybe<Scalars['String']['output']>;
  utmId?: Maybe<Scalars['String']['output']>;
  utmMatchtype?: Maybe<Scalars['String']['output']>;
  utmMedium?: Maybe<Scalars['String']['output']>;
  utmNetwork?: Maybe<Scalars['String']['output']>;
  /** Last Stance page before this booking, e.g. "/" or "/services". */
  utmReferer?: Maybe<Scalars['String']['output']>;
  utmSource?: Maybe<Scalars['String']['output']>;
  utmTerm?: Maybe<Scalars['String']['output']>;
};

export type CampaignDistribution = {
  __typename?: 'CampaignDistribution';
  autoGenerateOnRegistration?: Maybe<Scalars['Boolean']['output']>;
  codeModes: Array<CodeMode>;
  codePrefix?: Maybe<Scalars['String']['output']>;
};

export type CampaignDistributionInput = {
  autoGenerateOnRegistration?: InputMaybe<Scalars['Boolean']['input']>;
  codeModes: Array<CodeMode>;
  codePrefix?: InputMaybe<Scalars['String']['input']>;
};

export type CampaignEligibility = {
  __typename?: 'CampaignEligibility';
  cohortId?: Maybe<Scalars['String']['output']>;
  patientIds?: Maybe<Array<Scalars['ObjectID']['output']>>;
  rule: EligibilityRule;
};

export type CampaignEligibilityInput = {
  cohortId?: InputMaybe<Scalars['String']['input']>;
  patientIds?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  rule: EligibilityRule;
};

export type CampaignFilterInput = {
  centerId?: InputMaybe<Scalars['ObjectID']['input']>;
  mechanism?: InputMaybe<BenefitMechanism>;
  objective?: InputMaybe<CampaignObjective>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<CampaignStatus>;
};

export type CampaignLimits = {
  __typename?: 'CampaignLimits';
  budgetCapPaise?: Maybe<Scalars['Float']['output']>;
  currentCommittedBudgetPaise: Scalars['Float']['output'];
  currentRedemptionsCount: Scalars['Int']['output'];
  currentReservedCount: Scalars['Int']['output'];
  maxRedemptionsPerCode?: Maybe<Scalars['Int']['output']>;
  maxRedemptionsPerPatient?: Maybe<Scalars['Int']['output']>;
  maxRedemptionsTotal?: Maybe<Scalars['Int']['output']>;
  maxUniquePatients?: Maybe<Scalars['Int']['output']>;
  reservationTtlMinutes: Scalars['Int']['output'];
  uniquePatientCount?: Maybe<Scalars['Int']['output']>;
};

export type CampaignLimitsInput = {
  budgetCapPaise?: InputMaybe<Scalars['Float']['input']>;
  maxRedemptionsPerCode?: InputMaybe<Scalars['Int']['input']>;
  maxRedemptionsPerPatient?: InputMaybe<Scalars['Int']['input']>;
  maxRedemptionsTotal?: InputMaybe<Scalars['Int']['input']>;
  maxUniquePatients?: InputMaybe<Scalars['Int']['input']>;
  reservationTtlMinutes?: InputMaybe<Scalars['Int']['input']>;
};

export enum CampaignObjective {
  Corporate = 'CORPORATE',
  CustomerReferral = 'CUSTOMER_REFERRAL',
  DoctorReferral = 'DOCTOR_REFERRAL',
  Influencer = 'INFLUENCER',
  Other = 'OTHER',
  Retention = 'RETENTION',
  RunClub = 'RUN_CLUB',
  Seasonal = 'SEASONAL'
}

export enum CampaignStatus {
  Archived = 'ARCHIVED',
  Draft = 'DRAFT',
  Expired = 'EXPIRED',
  Paused = 'PAUSED',
  Published = 'PUBLISHED',
  Scheduled = 'SCHEDULED'
}

export type CancellationDetails = {
  __typename?: 'CancellationDetails';
  durationHours?: Maybe<Scalars['Float']['output']>;
  isWithin9Hours: Scalars['Boolean']['output'];
  rescheduledOnSameDay?: Maybe<Scalars['Boolean']['output']>;
  rescheduledToDate?: Maybe<Scalars['DateTime']['output']>;
  rescheduledToId?: Maybe<Scalars['ObjectID']['output']>;
  status: CancellationStatus;
};

/**
 * Status of a cancellation-fee invoice.
 * Extends InvoiceStatus with a WAIVED terminal state.
 */
export enum CancellationInvoiceStatus {
  CancellationFeePaid = 'CANCELLATION_FEE_PAID',
  Paid = 'PAID',
  Pending = 'PENDING',
  Waived = 'WAIVED'
}

export enum CancellationReason {
  BookedByMistake = 'BOOKED_BY_MISTAKE',
  ChoosingAnotherClinic = 'CHOOSING_ANOTHER_CLINIC',
  ConsultantUnavailable = 'CONSULTANT_UNAVAILABLE',
  FeelingUnwell = 'FEELING_UNWELL',
  Other = 'OTHER',
  PatientIllness = 'PATIENT_ILLNESS',
  PatientNoShow = 'PATIENT_NO_SHOW',
  PatientRequest = 'PATIENT_REQUEST',
  PaymentFailed = 'PAYMENT_FAILED',
  PersonalCommitment = 'PERSONAL_COMMITMENT',
  PreferredConsultantUnavailable = 'PREFERRED_CONSULTANT_UNAVAILABLE',
  ReferredElsewhere = 'REFERRED_ELSEWHERE',
  Rescheduled = 'RESCHEDULED',
  SessionNoLongerNeeded = 'SESSION_NO_LONGER_NEEDED',
  TooExpensive = 'TOO_EXPENSIVE',
  Travelling = 'TRAVELLING',
  TreatmentNotNeeded = 'TREATMENT_NOT_NEEDED'
}

export enum CancellationStatus {
  Allowed = 'ALLOWED',
  CancellationFeePaid = 'CANCELLATION_FEE_PAID',
  CancellationFeePending = 'CANCELLATION_FEE_PENDING',
  CancellationFeeWaived = 'CANCELLATION_FEE_WAIVED',
  Complimentary = 'COMPLIMENTARY',
  NotAllowed = 'NOT_ALLOWED'
}

/** Summary of carryover days available for a patient */
export type CarryoverSummary = {
  __typename?: 'CarryoverSummary';
  pauses: Array<PauseHistory>;
  totalDays: Scalars['Int']['output'];
};

export type Center = DataRow & {
  __typename?: 'Center';
  _id: Scalars['ObjectID']['output'];
  address: Address;
  createdAt: Scalars['Timestamp']['output'];
  email?: Maybe<Scalars['String']['output']>;
  googleReviewLink?: Maybe<Scalars['URL']['output']>;
  isActive: Scalars['Boolean']['output'];
  isOnline: Scalars['Boolean']['output'];
  location: Scalars['URL']['output'];
  name: Scalars['String']['output'];
  organization: Organization;
  phone: Scalars['String']['output'];
  /** Device serial (DSN) — combined with posDeviceOs for Ezetap push id. NOT the TID. */
  posDeviceId?: Maybe<Scalars['String']['output']>;
  /** Terminal OS — Razorpay POS Bridge needs the correct |ezetap_<os> suffix. */
  posDeviceOs?: Maybe<PosDeviceOs>;
  /** Razorpay/Ezetap terminal ID (TID) — reference only, not used for routing a charge. */
  posTerminalId?: Maybe<Scalars['String']['output']>;
  seqNo: Scalars['String']['output'];
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

export type CenterAvailabilityInput = {
  centerId: Scalars['ObjectID']['input'];
  consultantId?: InputMaybe<Scalars['ObjectID']['input']>;
  deliveryMode?: InputMaybe<Scalars['String']['input']>;
  designation?: InputMaybe<Scalars['String']['input']>;
  endDate: Scalars['Timestamp']['input'];
  /** When set, returns no slots if this patient is blocked from booking. */
  patientId?: InputMaybe<Scalars['ObjectID']['input']>;
  serviceDuration: Scalars['Int']['input'];
  startDate: Scalars['Timestamp']['input'];
};

export type ClinicalMetadata = {
  __typename?: 'ClinicalMetadata';
  consultantsInvolved?: Maybe<Array<Scalars['String']['output']>>;
  firstAssessment?: Maybe<Scalars['String']['output']>;
  totalClinicalRecords?: Maybe<Scalars['Int']['output']>;
  valdAssessmentSessions?: Maybe<Scalars['Int']['output']>;
};

export type ClinicalRecord = {
  __typename?: 'ClinicalRecord';
  bodyChart?: Maybe<Scalars['URL']['output']>;
  chiefComplaints?: Maybe<Scalars['String']['output']>;
  clientHistory?: Maybe<Scalars['String']['output']>;
  nprs?: Maybe<Scalars['Int']['output']>;
};

export type ClinicalRecordInput = {
  bodyChart?: InputMaybe<Scalars['URL']['input']>;
  chiefComplaints?: InputMaybe<Scalars['String']['input']>;
  clientHistory?: InputMaybe<Scalars['String']['input']>;
  nprs?: InputMaybe<Scalars['Int']['input']>;
};

export enum CodeMode {
  PublicShareable = 'PUBLIC_SHAREABLE',
  RecipientBound = 'RECIPIENT_BOUND',
  ReferrerOwnedShareable = 'REFERRER_OWNED_SHAREABLE'
}

export enum CodeSource {
  AutoIssue = 'AUTO_ISSUE',
  Bulk = 'BULK',
  Csv = 'CSV',
  Manual = 'MANUAL'
}

/** ACTIVE/INACTIVE only — never the usage lifecycle. */
export enum CodeStatus {
  Active = 'ACTIVE',
  Inactive = 'INACTIVE'
}

export type ConsentOtpChallenge = {
  __typename?: 'ConsentOTPChallenge';
  expiresIn: Scalars['Int']['output'];
  maskedEmail: Scalars['String']['output'];
  noEmail: Scalars['Boolean']['output'];
  otpToken: Scalars['String']['output'];
};

/** Snapshot of a single policy clause captured at time of consent */
export type ConsentPolicySnapshot = {
  __typename?: 'ConsentPolicySnapshot';
  key: PolicyKey;
  policyId: Scalars['ObjectID']['output'];
  policyVersion: Scalars['String']['output'];
};

/** Immutable record that a user accepted all active policies at a point in time. */
export type ConsentRecord = {
  __typename?: 'ConsentRecord';
  _id: Scalars['ObjectID']['output'];
  acceptedAt: Scalars['String']['output'];
  ipAddress?: Maybe<Scalars['String']['output']>;
  isActive: Scalars['Boolean']['output'];
  platform?: Maybe<Scalars['String']['output']>;
  policies: Array<ConsentPolicySnapshot>;
  userId: Scalars['ObjectID']['output'];
};

/** Consultant type definition */
export type Consultant = {
  __typename?: 'Consultant';
  allowOnlineBooking: Scalars['Boolean']['output'];
  allowOnlineDelivery: DeliveryMode;
  bio?: Maybe<Scalars['String']['output']>;
  centers: Array<Center>;
  designation: Designation;
  dob?: Maybe<Scalars['Timestamp']['output']>;
  firstName: Scalars['String']['output'];
  gender: Gender;
  lastName?: Maybe<Scalars['String']['output']>;
  location?: Maybe<Address>;
  organization: Organization;
  profilePicture?: Maybe<Scalars['String']['output']>;
  services: Array<Service>;
  specialization: Specialization;
};

export type ConsultantAvailability = {
  __typename?: 'ConsultantAvailability';
  availableSlots: Array<AvailabilitySlot>;
  consultantDesignation?: Maybe<Scalars['String']['output']>;
  consultantId: Scalars['ObjectID']['output'];
  consultantName: Scalars['String']['output'];
};

export type ConsultantFilterInput = {
  allowOnlineBooking?: InputMaybe<Scalars['Boolean']['input']>;
  allowOnlineDelivery?: InputMaybe<Array<DeliveryMode>>;
  centers?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
};

/**
 * One stint with a consultant: from their first paid appointment until another
 * consultant of the same designation took over (to = null while still current).
 */
export type ConsultantHistoryEntry = {
  __typename?: 'ConsultantHistoryEntry';
  consultant?: Maybe<User>;
  /** Physiotherapist or SNC_Coach */
  designation: Scalars['String']['output'];
  /** Start time of the first paid appointment in this stint */
  from: Scalars['Timestamp']['output'];
  lastAppointment?: Maybe<Scalars['ObjectID']['output']>;
  lastAppointmentAt?: Maybe<Scalars['Timestamp']['output']>;
  /** When the next consultant's stint started; null = current */
  to?: Maybe<Scalars['Timestamp']['output']>;
};

/**
 * Union of optional structured params carried by a control entry.
 * Only BLOCK_DATE_RANGE and BLOCK_TIME_SLOTS use params; all others are parameterless.
 */
export type ControlParams = DateRangeParams | TimeSlotParams;

export type ControlParamsInput = {
  dateRange?: InputMaybe<DateRangeParamsInput>;
  timeSlot?: InputMaybe<TimeSlotParamsInput>;
};

/**
 * All blockable actions in the system.
 * SUSPEND is the master kill-switch — it implies every other block.
 */
export enum ControlType {
  BlockAppointments = 'BLOCK_APPOINTMENTS',
  /** Block cancelling existing appointments. */
  BlockCancel = 'BLOCK_CANCEL',
  BlockCreditUsage = 'BLOCK_CREDIT_USAGE',
  /** Block appointments whose start time falls within a specific date range. */
  BlockDateRange = 'BLOCK_DATE_RANGE',
  BlockEmail = 'BLOCK_EMAIL',
  BlockInvoices = 'BLOCK_INVOICES',
  /** Block Practo / marketplace partner bookings. */
  BlockMarketplace = 'BLOCK_MARKETPLACE',
  BlockOnlineBooking = 'BLOCK_ONLINE_BOOKING',
  BlockPackages = 'BLOCK_PACKAGES',
  /** Suppress in-app / push notifications to the patient. */
  BlockPush = 'BLOCK_PUSH',
  /**
   * Block saving / updating assessment report records.
   * Auto-applied when the patient has not yet accepted consent AND submitted the intake form.
   * Auto-lifted once both prerequisites are satisfied.
   */
  BlockReportUpdates = 'BLOCK_REPORT_UPDATES',
  /** Block rescheduling existing appointments (time change or reschedule flow). */
  BlockReschedule = 'BLOCK_RESCHEDULE',
  /** Block appointments in a recurring weekly time window (e.g. every Tuesday 9–12). */
  BlockTimeSlots = 'BLOCK_TIME_SLOTS',
  BlockTokenBooking = 'BLOCK_TOKEN_BOOKING',
  BlockWhatsapp = 'BLOCK_WHATSAPP',
  Suspend = 'SUSPEND'
}

export type CouponCode = {
  __typename?: 'CouponCode';
  _id: Scalars['ObjectID']['output'];
  batchId?: Maybe<Scalars['String']['output']>;
  campaign: Scalars['ObjectID']['output'];
  campaignVersion: Scalars['Int']['output'];
  code: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  isActive: Scalars['Boolean']['output'];
  maxUses?: Maybe<Scalars['Int']['output']>;
  mode: CodeMode;
  organization: Scalars['ObjectID']['output'];
  /** External user (doctor) who owns this referral code — set instead of ownerPatient. */
  ownerExternalUser?: Maybe<Scalars['ObjectID']['output']>;
  ownerExternalUserDetails?: Maybe<User>;
  ownerPatient?: Maybe<Scalars['ObjectID']['output']>;
  ownerPatientDetails?: Maybe<User>;
  recipientPatient?: Maybe<Scalars['ObjectID']['output']>;
  recipientPatientDetails?: Maybe<User>;
  redemptionCount: Scalars['Int']['output'];
  /** Applied to a booking and not yet paid. Counts toward maxUses. */
  reservedCount: Scalars['Int']['output'];
  source: CodeSource;
  status: CodeStatus;
  updatedAt: Scalars['DateTime']['output'];
  version?: Maybe<Scalars['Int']['output']>;
};

export type CouponCodeFilterInput = {
  mode?: InputMaybe<CodeMode>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<CodeStatus>;
};

export type CouponCommunication = {
  __typename?: 'CouponCommunication';
  actualDiscount?: Maybe<Scalars['Int']['output']>;
  postApplicationMessage?: Maybe<Scalars['String']['output']>;
  preApplicationMessage?: Maybe<Scalars['String']['output']>;
};

export type CouponQuote = {
  __typename?: 'CouponQuote';
  /** Exact value or quantity the patient receives, for the "applied" message. */
  benefitSummary?: Maybe<Scalars['String']['output']>;
  discountPaise: Scalars['Float']['output'];
  mechanism: BenefitMechanism;
  netPaise?: Maybe<Scalars['Float']['output']>;
  originalPaise?: Maybe<Scalars['Float']['output']>;
};

export type CouponReservationResult = {
  __typename?: 'CouponReservationResult';
  /** What the patient receives — state this in the "coupon applied" message. */
  benefitSummary?: Maybe<Scalars['String']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  ok: Scalars['Boolean']['output'];
  rejectReason?: Maybe<RejectReason>;
  usage?: Maybe<CouponUsage>;
};

/**
 * One patient's journey with one code — capture, hold, redeem, reward — as a
 * single append-only record. First declared here (M3) because this is the
 * first submodule that exposes it over the API; M4/M5/M6 reuse this type.
 */
export type CouponUsage = {
  __typename?: 'CouponUsage';
  _id: Scalars['ObjectID']['output'];
  appointment?: Maybe<Scalars['ObjectID']['output']>;
  campaign: Scalars['ObjectID']['output'];
  center?: Maybe<Scalars['ObjectID']['output']>;
  code: Scalars['String']['output'];
  committedAt?: Maybe<Scalars['DateTime']['output']>;
  couponCode: Scalars['ObjectID']['output'];
  createdAt: Scalars['DateTime']['output'];
  expiresAt?: Maybe<Scalars['DateTime']['output']>;
  invoice?: Maybe<Scalars['ObjectID']['output']>;
  patient?: Maybe<Scalars['ObjectID']['output']>;
  quote?: Maybe<CouponUsageQuote>;
  rejectReason?: Maybe<RejectReason>;
  releasedAt?: Maybe<Scalars['DateTime']['output']>;
  reservedAt?: Maybe<Scalars['DateTime']['output']>;
  reversedAt?: Maybe<Scalars['DateTime']['output']>;
  service?: Maybe<Scalars['ObjectID']['output']>;
  status: UsageStatus;
  updatedAt: Scalars['DateTime']['output'];
};

export type CouponUsageQuote = {
  __typename?: 'CouponUsageQuote';
  /** Exact value or quantity the patient receives, e.g. "₹500 future credit…". */
  benefitSummary?: Maybe<Scalars['String']['output']>;
  discountPaise?: Maybe<Scalars['Float']['output']>;
  netPaise?: Maybe<Scalars['Float']['output']>;
  originalPaise?: Maybe<Scalars['Float']['output']>;
  /** The ₹100 booking token — always this value, never discounted. */
  tokenPaise: Scalars['Float']['output'];
};

export type CouponValidationResult = {
  __typename?: 'CouponValidationResult';
  campaign?: Maybe<Campaign>;
  communication?: Maybe<CouponCommunication>;
  couponCode?: Maybe<CouponCode>;
  message?: Maybe<Scalars['String']['output']>;
  quote?: Maybe<CouponQuote>;
  rejectReason?: Maybe<RejectReason>;
  valid: Scalars['Boolean']['output'];
};

export type CreateAdvanceInput = {
  center: Scalars['ObjectID']['input'];
  /**
   * Only relevant when items[0].type is REFUND or CREDIT with creditType=REFUND.
   * true  (default) → create a Credit document so the refund amount lands in the
   *                    patient wallet and can be used for future invoices.
   * false           → record the refund as a payment + ledger entry only (e.g. the
   *                    money was returned via bank transfer / cash). Nothing is added
   *                    to the wallet balance.
   */
  createCredit?: InputMaybe<Scalars['Boolean']['input']>;
  createdAt?: InputMaybe<Scalars['Timestamp']['input']>;
  footer?: InputMaybe<Scalars['String']['input']>;
  items?: InputMaybe<Array<CreateAdvanceItemInput>>;
  notes?: InputMaybe<Scalars['String']['input']>;
  /**
   * Required when createCredit is false. The _id of the original advance being
   * refunded. Used to write the DEBIT ledger entry that zeroes out the original
   * advance balance.
   */
  originalAdvanceId?: InputMaybe<Scalars['ObjectID']['input']>;
  patient: Scalars['ObjectID']['input'];
  payment: CreateAdvancePaymentInput;
  total: Scalars['Float']['input'];
};

export type CreateAdvanceItemInput = {
  amount: Scalars['Float']['input'];
  associatedPatients?: InputMaybe<Array<AssociatedPatientsInput>>;
  creditType?: InputMaybe<CreditType>;
  description?: InputMaybe<Scalars['String']['input']>;
  item?: InputMaybe<Scalars['ObjectID']['input']>;
  tokenData?: InputMaybe<TokenDataInput>;
  type: AdvanceType;
  validTill: Scalars['Timestamp']['input'];
};

export type CreateAdvancePaymentInput = {
  /** For single payment (backward compatibility) */
  payment?: InputMaybe<CreatePaymentInput>;
  /** For multiple payments (e.g. credit + cash split) */
  payments?: InputMaybe<Array<CreatePaymentInput>>;
};

export type CreateAdvancePaymentLinkInput = {
  /**
   * The full advance/package purchase, exactly as it would be sent to
   * Mutation.createAdvance. Nothing is created yet — no Advance, Payment, or
   * ledger entry — until the patient actually pays; this payload is stored
   * and replayed through createAdvance for the first time once the link is paid.
   */
  advance: CreateAdvanceInput;
  /** Have Razorpay email the link to the patient. Defaults to true. */
  notifyByEmail?: InputMaybe<Scalars['Boolean']['input']>;
  /** Have Razorpay SMS the link to the patient. Defaults to false. */
  notifyBySms?: InputMaybe<Scalars['Boolean']['input']>;
  /**
   * Optional preferred-timing slot for this package, exactly as it would be
   * sent to Mutation.createPreferredTiming. Like `advance`, nothing is created
   * until the link is paid — it is created alongside the Advance so an
   * abandoned or retried link never leaves an orphaned slot behind.
   */
  preferredTiming?: InputMaybe<CreatePreferredTimingInput>;
  /** Previous link this one retries, if the caller cancelled it first. */
  retryOfPaymentLinkId?: InputMaybe<Scalars['ObjectID']['input']>;
};

/** Agent Report Input Types and Mutations */
export type CreateAgentReportInput = {
  appointment: Scalars['ObjectID']['input'];
  assessment?: InputMaybe<AgentAssessmentInput>;
  center?: InputMaybe<Scalars['ObjectID']['input']>;
  consultant?: InputMaybe<Scalars['ObjectID']['input']>;
  firstAssessment?: InputMaybe<AgentFirstAssessmentInput>;
  organization?: InputMaybe<Scalars['ObjectID']['input']>;
  patient: Scalars['ObjectID']['input'];
  physio?: InputMaybe<Array<InputMaybe<AgentPhysioInput>>>;
  snc?: InputMaybe<Array<InputMaybe<AgentSncInput>>>;
};

export type CreateApiKeyInput = {
  name: Scalars['String']['input'];
  permissions: Array<Scalars['String']['input']>;
};

export type CreateAppointmentEventInput = {
  endTime: Scalars['Timestamp']['input'];
  startTime: Scalars['Timestamp']['input'];
};

/** Input for creating a new appointment */
export type CreateAppointmentInput = {
  category?: InputMaybe<PatientCategory>;
  center: Scalars['ObjectID']['input'];
  consultant?: InputMaybe<Scalars['ObjectID']['input']>;
  event: CreateAppointmentEventInput;
  isPrepaid?: InputMaybe<Scalars['Boolean']['input']>;
  medium: AppointmentMedium;
  meetingLink?: InputMaybe<Scalars['String']['input']>;
  notes?: InputMaybe<Scalars['String']['input']>;
  patient: Scalars['ObjectID']['input'];
  promotion?: InputMaybe<AppointmentPromotionInput>;
  rescheduledFrom?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  status?: InputMaybe<AppointmentStatus>;
  treatment?: InputMaybe<Scalars['ObjectID']['input']>;
  visitType?: InputMaybe<AppointmentVisitType>;
  webTracking?: InputMaybe<WebTrackingInput>;
};

/** Input for updating an appointment */
export type CreateAppointmentWithPackageInput = {
  advanceId: Scalars['ObjectID']['input'];
  category?: InputMaybe<PatientCategory>;
  center: Scalars['ObjectID']['input'];
  consultant?: InputMaybe<Scalars['ObjectID']['input']>;
  event: CreateAppointmentEventInput;
  medium: AppointmentMedium;
  notes?: InputMaybe<Scalars['String']['input']>;
  patient: Scalars['ObjectID']['input'];
  treatment: Scalars['ObjectID']['input'];
};

export type CreateAutomationRuleInput = {
  actions: Array<AutomationRuleActionInput>;
  conditions: Array<AutomationRuleConditionInput>;
  description: Scalars['String']['input'];
  event: RuleEvent;
  name: Scalars['String']['input'];
};

export type CreateAvailabilityEventInput = {
  availabilityStatus: AvailabilityStatus;
  /** End time of the event. */
  endTime: Scalars['Time']['input'];
  isAvailable: Scalars['Boolean']['input'];
  /** Start time of the event. */
  startTime: Scalars['Time']['input'];
};

export type CreateCampaignInput = {
  benefit: Scalars['JSON']['input'];
  centers?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  communication?: InputMaybe<CampaignCommunicationInput>;
  description?: InputMaybe<Scalars['String']['input']>;
  distribution: CampaignDistributionInput;
  eligibility: CampaignEligibilityInput;
  endDate?: InputMaybe<Scalars['DateTime']['input']>;
  excludedServices?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  limits?: InputMaybe<CampaignLimitsInput>;
  mechanism: BenefitMechanism;
  name: Scalars['String']['input'];
  notes?: InputMaybe<Scalars['String']['input']>;
  objective: CampaignObjective;
  organizationId: Scalars['ObjectID']['input'];
  partnerNotes?: InputMaybe<Scalars['String']['input']>;
  services?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  slug?: InputMaybe<Scalars['String']['input']>;
  stackingAllowed?: InputMaybe<Scalars['Boolean']['input']>;
  startDate?: InputMaybe<Scalars['DateTime']['input']>;
  termsAndConditions?: InputMaybe<Scalars['String']['input']>;
};

export type CreateCenterInput = {
  address: AddressInput;
  isOnline?: InputMaybe<Scalars['Boolean']['input']>;
  location: Scalars['URL']['input'];
  name: Scalars['String']['input'];
  phone: Scalars['String']['input'];
  posDeviceId?: InputMaybe<Scalars['String']['input']>;
  posDeviceOs?: InputMaybe<PosDeviceOs>;
  posTerminalId?: InputMaybe<Scalars['String']['input']>;
};

export type CreateConsultantInput = {
  allowOnlineBooking?: InputMaybe<Scalars['Boolean']['input']>;
  allowOnlineDelivery?: InputMaybe<DeliveryMode>;
  bio?: InputMaybe<Scalars['String']['input']>;
  centers: Array<Scalars['ObjectID']['input']>;
  designation: Designation;
  dob: Scalars['Timestamp']['input'];
  email: Scalars['String']['input'];
  firstName: Scalars['String']['input'];
  gender: Gender;
  lastName?: InputMaybe<Scalars['String']['input']>;
  location?: InputMaybe<AddressInput>;
  password: Scalars['String']['input'];
  phone: Scalars['String']['input'];
  profilePicture?: InputMaybe<Scalars['String']['input']>;
  services: Array<Scalars['ObjectID']['input']>;
  specialization: Specialization;
};

export type CreateCreditInput = {
  amount: Scalars['Float']['input'];
  center: Scalars['ObjectID']['input'];
  createdAt?: InputMaybe<Scalars['Timestamp']['input']>;
  patient: Scalars['ObjectID']['input'];
  type?: InputMaybe<CreditType>;
  validTill: Scalars['Timestamp']['input'];
};

export type CreateEventInput = {
  /** List of attendees for the event. */
  attendees?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  /** Center where the event takes place (required for consultant schedules). */
  center?: InputMaybe<Scalars['ObjectID']['input']>;
  /** Description of the event. */
  description?: InputMaybe<Scalars['String']['input']>;
  /** Type of the event (e.g., appointment, availability, leave, holiday). */
  eventType: EventType;
  /** The host of the event (can be a center, user, or organization). */
  host: Scalars['ObjectID']['input'];
  /** Type of the host (center, user, or organization). */
  hostType: EventHostType;
  /** Recurrence rule for the event. */
  recurrenceRule?: InputMaybe<RecurrenceInput>;
  /** Title of the event. */
  title: Scalars['String']['input'];
};

export type CreateExternalUserInput = {
  address?: InputMaybe<Scalars['String']['input']>;
  /** Assigned centre(s) — scopes the External user's access. */
  centers: Array<Scalars['ObjectID']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  dob?: InputMaybe<Scalars['Timestamp']['input']>;
  doctorId?: InputMaybe<Scalars['ObjectID']['input']>;
  doctorName?: InputMaybe<Scalars['String']['input']>;
  email: Scalars['String']['input'];
  externalType: ExternalType;
  firstName: Scalars['String']['input'];
  gender?: InputMaybe<Gender>;
  internalNotes?: InputMaybe<Scalars['String']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  licenseNo?: InputMaybe<Scalars['String']['input']>;
  linkedPatients?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  organisationName?: InputMaybe<Scalars['String']['input']>;
  /** Admin-set temporary password. The user is forced to change it on first login. */
  password: Scalars['String']['input'];
  phone: Scalars['String']['input'];
  profilePicture?: InputMaybe<Scalars['String']['input']>;
  specialisation?: InputMaybe<Scalars['String']['input']>;
  yearsOfExperience?: InputMaybe<Scalars['Int']['input']>;
};

export type CreateGoalAchievementInput = {
  achievement: Scalars['Float']['input'];
  notes?: InputMaybe<Scalars['String']['input']>;
  updatedDate: Scalars['Timestamp']['input'];
};

export type CreateGoalSetFromAssessmentInput = {
  assessmentId: Scalars['ObjectID']['input'];
  name: Scalars['String']['input'];
  patient: Scalars['ObjectID']['input'];
  selectedObjectiveGoals: Array<ObjectiveGoalInput>;
  selectedSubjectiveGoals: Array<SubjectiveGoalInput>;
};

export type CreateGoalSetInput = {
  goals?: InputMaybe<Array<CreateGoalsInput>>;
  isFromAssessment?: InputMaybe<Scalars['Boolean']['input']>;
  name: Scalars['String']['input'];
  parentGoalSetId?: InputMaybe<Scalars['ObjectID']['input']>;
  patient: Scalars['ObjectID']['input'];
};

export type CreateGoalsInput = {
  assessmentGoalType?: InputMaybe<Scalars['String']['input']>;
  category: GoalCategory;
  customExerciseName?: InputMaybe<Scalars['String']['input']>;
  exercise?: InputMaybe<Scalars['ObjectID']['input']>;
  isFromAssessment?: InputMaybe<Scalars['Boolean']['input']>;
  isReverseProgress?: InputMaybe<Scalars['Boolean']['input']>;
  maxTarget?: InputMaybe<Scalars['Float']['input']>;
  minTarget?: InputMaybe<Scalars['Float']['input']>;
  name: Scalars['String']['input'];
  notes?: InputMaybe<Scalars['String']['input']>;
  parentGoalId?: InputMaybe<Scalars['ObjectID']['input']>;
  priority?: InputMaybe<Scalars['Int']['input']>;
  targetDate: Scalars['Timestamp']['input'];
  unit?: InputMaybe<Scalars['String']['input']>;
};

export type CreateInvoiceInput = {
  amount: Scalars['Float']['input'];
  applyToken?: InputMaybe<Scalars['Boolean']['input']>;
  appointment?: InputMaybe<Scalars['ObjectID']['input']>;
  center: Scalars['ObjectID']['input'];
  createdAt?: InputMaybe<Scalars['Timestamp']['input']>;
  dueDate: Scalars['Timestamp']['input'];
  footer?: InputMaybe<Scalars['String']['input']>;
  /** Mark this invoice as a cancellation fee (generated from NOT_ALLOWED cancellation) */
  isCancellationFee?: InputMaybe<Scalars['Boolean']['input']>;
  items?: InputMaybe<Array<CreateInvoiceItemInput>>;
  notes?: InputMaybe<Scalars['String']['input']>;
  patient?: InputMaybe<Scalars['ObjectID']['input']>;
  payment?: InputMaybe<PaymentFieldInput>;
  promotion?: InputMaybe<InvoicePromotionInput>;
  /**
   * Use one free session from a redeemed coupon (PromotionalSession.usageId)
   * for the matching service line — that line is invoiced at zero.
   */
  promotionalSessionUsageId?: InputMaybe<Scalars['ObjectID']['input']>;
  staff?: InputMaybe<Scalars['ObjectID']['input']>;
  subheading?: InputMaybe<Scalars['String']['input']>;
  tokenAdvanceId?: InputMaybe<Scalars['ObjectID']['input']>;
};

export type CreateInvoiceItemInput = {
  amount: Scalars['Float']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  discount?: InputMaybe<Scalars['Float']['input']>;
  item: Scalars['ObjectID']['input'];
  price: Scalars['Float']['input'];
  quantity: Scalars['Int']['input'];
};

export type CreateInvoicePaymentLinkInput = {
  /**
   * Amount to collect in rupees. Defaults to the invoice's outstanding balance,
   * and may not exceed it.
   */
  amount?: InputMaybe<Scalars['Float']['input']>;
  invoiceId: Scalars['ObjectID']['input'];
  /** Have Razorpay email the link to the patient. Defaults to true. */
  notifyByEmail?: InputMaybe<Scalars['Boolean']['input']>;
  /** Have Razorpay SMS the link to the patient. Defaults to false. */
  notifyBySms?: InputMaybe<Scalars['Boolean']['input']>;
  /** Previous link this one retries, if the caller cancelled it first. */
  retryOfPaymentLinkId?: InputMaybe<Scalars['ObjectID']['input']>;
};

export type CreateLedgerInput = {
  amount: Scalars['Float']['input'];
  center: Scalars['ObjectID']['input'];
  patient: Scalars['ObjectID']['input'];
  type: TransactionType;
};

/** Input for creating a new message template */
export type CreateMessageTemplateInput = {
  content: Scalars['String']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  isDefault?: InputMaybe<Scalars['Boolean']['input']>;
  name: Scalars['String']['input'];
  placeholders?: InputMaybe<Array<Scalars['String']['input']>>;
  type: MessageTemplateType;
};

export type CreateMultiBookingInput = {
  centerId?: InputMaybe<Scalars['ObjectID']['input']>;
  consultantId?: InputMaybe<Scalars['ObjectID']['input']>;
  medium?: InputMaybe<AppointmentMedium>;
  patientId: Scalars['ObjectID']['input'];
  preferredTimingDaysOfWeek?: InputMaybe<Array<Scalars['Int']['input']>>;
  preferredTimingEndDate?: InputMaybe<Scalars['Timestamp']['input']>;
  preferredTimingEndTime?: InputMaybe<Scalars['Int']['input']>;
  preferredTimingId?: InputMaybe<Scalars['ObjectID']['input']>;
  preferredTimingStartDate?: InputMaybe<Scalars['Timestamp']['input']>;
  preferredTimingStartTime?: InputMaybe<Scalars['Int']['input']>;
  saveAsPreferredTiming?: InputMaybe<Scalars['Boolean']['input']>;
  selectedSlots: Array<MultiBookingSlotInput>;
  serviceId?: InputMaybe<Scalars['ObjectID']['input']>;
};

export type CreateOrderInput = {
  amount: Scalars['Float']['input'];
  appointment?: InputMaybe<Scalars['ObjectID']['input']>;
  center: Scalars['ObjectID']['input'];
  currency: Scalars['String']['input'];
  packageId?: InputMaybe<Scalars['ObjectID']['input']>;
  patient: Scalars['ObjectID']['input'];
  serviceId?: InputMaybe<Scalars['ObjectID']['input']>;
  tokenAmount?: InputMaybe<Scalars['Float']['input']>;
  type: PaymentType;
};

export type CreateOrganizationInput = {
  address: AddressInput;
  brandName: Scalars['String']['input'];
  companyName: Scalars['String']['input'];
  gstNumber: Scalars['String']['input'];
  logo?: InputMaybe<Scalars['URL']['input']>;
  panNumber: Scalars['String']['input'];
  posAppKey?: InputMaybe<Scalars['String']['input']>;
  posEnvironment?: InputMaybe<PosEnvironment>;
  posOrgCode?: InputMaybe<Scalars['String']['input']>;
  posUsername?: InputMaybe<Scalars['String']['input']>;
  socialLinks: Array<Scalars['URL']['input']>;
};

export type CreatePackageInput = {
  centers: Array<Scalars['ObjectID']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  externalName: Scalars['String']['input'];
  isMultiUser: Scalars['Boolean']['input'];
  /** Defaults to true when omitted. */
  isPurchasable?: InputMaybe<Scalars['Boolean']['input']>;
  maxUsers?: InputMaybe<Scalars['Int']['input']>;
  name: Scalars['String']['input'];
  price: Scalars['Float']['input'];
  services: Array<Scalars['ObjectID']['input']>;
  /** Number of sessions included in this package. Null = unlimited. */
  sessionCount?: InputMaybe<Scalars['Int']['input']>;
  /** Price per individual session. Set explicitly for multi-user packages. */
  sessionPrice?: InputMaybe<Scalars['Int']['input']>;
  validity: Scalars['Int']['input'];
};

export type CreatePatientFormInput = {
  content: ReferralFormSncContentInput;
  formType: FormType;
  patientId: Scalars['ObjectID']['input'];
};

export type CreatePatientInput = {
  bio?: InputMaybe<Scalars['String']['input']>;
  category?: InputMaybe<PatientCategory>;
  centers: Array<Scalars['ObjectID']['input']>;
  cohort?: InputMaybe<PatientCohort>;
  consultant?: InputMaybe<Scalars['ObjectID']['input']>;
  dob?: InputMaybe<Scalars['Timestamp']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  firstName: Scalars['String']['input'];
  gender?: InputMaybe<Gender>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  patientType?: InputMaybe<PatientType>;
  phone: Scalars['String']['input'];
  profilePicture?: InputMaybe<Scalars['String']['input']>;
  referral?: InputMaybe<ReferralInput>;
  /** Web attribution tracking data — captured from the booking site at registration time */
  webTracking?: InputMaybe<WebTrackingInput>;
};

export type CreatePaymentInput = {
  amount: Scalars['Float']['input'];
  center?: InputMaybe<Scalars['ObjectID']['input']>;
  createdAt?: InputMaybe<Scalars['Timestamp']['input']>;
  mode: PaymentMode;
  notes?: InputMaybe<Scalars['String']['input']>;
  razorpayPaymentId?: InputMaybe<Scalars['String']['input']>;
  source?: InputMaybe<Scalars['ObjectID']['input']>;
  status?: InputMaybe<PaymentStatus>;
  subSource?: InputMaybe<Scalars['ObjectID']['input']>;
  transactionId?: InputMaybe<Scalars['String']['input']>;
};

export type CreatePreferredTimingInput = {
  /** Optional preferred center IDs */
  centers?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  /** Optional preferred consultant ID (legacy single consultant support) */
  consultant?: InputMaybe<Scalars['ObjectID']['input']>;
  /** Optional preferred consultant IDs (supports multiple consultant selection) */
  consultants?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  /** Optional designation preference (e.g., "SNC", "Physio") */
  designation?: InputMaybe<Scalars['String']['input']>;
  /** End time in HHMM format (e.g., 900 for 9:00 AM) */
  endTime: Scalars['Time']['input'];
  /** Optional explicit expiry timestamp (milliseconds) */
  expiresAt?: InputMaybe<Scalars['Timestamp']['input']>;
  /** Priority for ordering preferences */
  priority?: InputMaybe<PreferredTimingPriority>;
  /** Recurrence rule for recurring preferences */
  recurrenceRule?: InputMaybe<RecurrenceInput>;
  /** Start time in HHMM format (e.g., 700 for 7:00 AM) */
  startTime: Scalars['Time']['input'];
};

export type CreateReceiptInput = {
  center: Scalars['ObjectID']['input'];
  patient: Scalars['ObjectID']['input'];
  payment?: InputMaybe<Scalars['ObjectID']['input']>;
};

export type CreateRoleInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  permissions: Array<PermissionInput>;
  scopeId: Scalars['ObjectID']['input'];
  scopeType: ScopeType;
};

export type CreateRuleInput = {
  appliedAfterDate?: InputMaybe<Scalars['Timestamp']['input']>;
  conditions: Scalars['JSON']['input'];
  description: Scalars['String']['input'];
  /** Last IST day this rule raises new alerts (inclusive). Alerts raised earlier stay until resolved. */
  endDate?: InputMaybe<Scalars['Timestamp']['input']>;
  priority: Scalars['Int']['input'];
  relatedTab?: InputMaybe<Scalars['String']['input']>;
  ruleName: Scalars['String']['input'];
  severity: RuleSeverity;
  /** First IST day this rule raises new alerts (inclusive). Null = no start limit. */
  startDate?: InputMaybe<Scalars['Timestamp']['input']>;
};

export type CreateServiceInput = {
  allowOnlineBooking?: InputMaybe<Scalars['Boolean']['input']>;
  allowOnlineDelivery?: InputMaybe<Scalars['Boolean']['input']>;
  centers?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  description?: InputMaybe<Scalars['String']['input']>;
  doneBy?: InputMaybe<Array<Designation>>;
  duration: Scalars['Int']['input'];
  externalName: Scalars['String']['input'];
  isNewUserService?: InputMaybe<Scalars['Boolean']['input']>;
  isPrePaid?: InputMaybe<Scalars['Boolean']['input']>;
  /** Defaults to true when omitted. */
  isPurchasable?: InputMaybe<Scalars['Boolean']['input']>;
  name: Scalars['String']['input'];
  price: Scalars['Float']['input'];
  tokenAmount?: InputMaybe<Scalars['Float']['input']>;
};

export type CreateShortLinkInput = {
  centerId?: InputMaybe<Scalars['ObjectID']['input']>;
  /** Optional ISO-8601 expiry. Defaults to 30d (onboarding), 90d (consent), or 365d (advance/invoice receipt). */
  expiresAt?: InputMaybe<Scalars['Timestamp']['input']>;
  longUrl: Scalars['String']['input'];
  patientId?: InputMaybe<Scalars['ObjectID']['input']>;
  type: ShortLinkType;
};

export type CreateStaffInput = {
  centers: Array<Scalars['ObjectID']['input']>;
  email: Scalars['String']['input'];
  firstName: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  password: Scalars['String']['input'];
  phone: Scalars['String']['input'];
  profilePicture?: InputMaybe<Scalars['String']['input']>;
};

export type CreateTokenAdvanceInput = {
  centerId: Scalars['ObjectID']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  patientId: Scalars['ObjectID']['input'];
  payment: CreatePaymentInput;
  tokenAmount: Scalars['Float']['input'];
};

export type CreateTokenInput = {
  centers: Array<Scalars['ObjectID']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  validityDays: Scalars['Int']['input'];
};

export type Credit = {
  __typename?: 'Credit';
  _id: Scalars['ObjectID']['output'];
  amount: Scalars['Float']['output'];
  center?: Maybe<Center>;
  createdAt: Scalars['Timestamp']['output'];
  currentBalance?: Maybe<Scalars['Float']['output']>;
  isActive: Scalars['Boolean']['output'];
  organization: Organization;
  patient?: Maybe<User>;
  seqNo: Scalars['String']['output'];
  type?: Maybe<CreditType>;
  updatedAt: Scalars['Timestamp']['output'];
  validTill: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

export type CreditFilter = {
  centers?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  organization?: InputMaybe<Scalars['ObjectID']['input']>;
  patient?: InputMaybe<Scalars['ObjectID']['input']>;
};

export enum CreditTarget {
  Patient = 'PATIENT',
  Referrer = 'REFERRER'
}

export enum CreditType {
  FirstAssessment = 'FIRST_ASSESSMENT',
  HappyHour = 'HAPPY_HOUR',
  Promotion = 'PROMOTION',
  Referral = 'REFERRAL',
  Refund = 'REFUND'
}

export type Criticality = {
  __typename?: 'Criticality';
  score?: Maybe<Scalars['Float']['output']>;
  status?: Maybe<Scalars['String']['output']>;
};

export type CsatRatingResult = {
  __typename?: 'CsatRatingResult';
  /** Average of all star-rating questions (1–5 scale) */
  average: Scalars['Float']['output'];
  /** Number of questions that had a numeric answer */
  questionCount: Scalars['Int']['output'];
  /** When the patient submitted the CSAT form */
  receivedAt: Scalars['Timestamp']['output'];
};

export type CursorPaginationInfo = {
  __typename?: 'CursorPaginationInfo';
  hasNext: Scalars['Boolean']['output'];
  hasPrevious: Scalars['Boolean']['output'];
  limit: Scalars['Int']['output'];
  nextCursor?: Maybe<Scalars['String']['output']>;
  prevCursor?: Maybe<Scalars['String']['output']>;
};

export type CursorPaginationInput = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  direction?: InputMaybe<PaginationDirection>;
  limit?: InputMaybe<Scalars['Int']['input']>;
};

/** Customer information form submitted by patients */
export type CustomerInfo = {
  __typename?: 'CustomerInfo';
  _id: Scalars['ObjectID']['output'];
  attachments: Array<Scalars['String']['output']>;
  createdAt: Scalars['Timestamp']['output'];
  current_section: Scalars['String']['output'];
  formId: Scalars['String']['output'];
  form_data: Scalars['JSON']['output'];
  timestamp: Scalars['String']['output'];
  title: Scalars['String']['output'];
  updatedAt: Scalars['Timestamp']['output'];
  userId: Scalars['ObjectID']['output'];
};

export type DataRow = {
  _id: Scalars['ObjectID']['output'];
  createdAt: Scalars['Timestamp']['output'];
  isActive: Scalars['Boolean']['output'];
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

export enum DataType {
  Bilateral = 'BILATERAL',
  PositiveNegative = 'POSITIVE_NEGATIVE',
  SingleUnit = 'SINGLE_UNIT',
  Unilateral = 'UNILATERAL'
}

/** Extra params for BLOCK_DATE_RANGE — the window during which appointments are blocked. */
export type DateRangeParams = {
  __typename?: 'DateRangeParams';
  /** Epoch ms — start of the blocked window (inclusive). */
  fromDate: Scalars['Timestamp']['output'];
  /** Epoch ms — end of the blocked window (inclusive). */
  toDate: Scalars['Timestamp']['output'];
};

export type DateRangeParamsInput = {
  fromDate: Scalars['Timestamp']['input'];
  toDate: Scalars['Timestamp']['input'];
};

export type DecisionChangingMissingData = {
  __typename?: 'DecisionChangingMissingData';
  category: Scalars['String']['output'];
  impact_if_positive?: Maybe<Scalars['String']['output']>;
  missing_tests?: Maybe<Array<Scalars['String']['output']>>;
};

export enum DeliveryMode {
  Both = 'BOTH',
  Offline = 'OFFLINE',
  Online = 'ONLINE'
}

export enum Designation {
  OrthopaedicDoctor = 'Orthopaedic_Doctor',
  Physiotherapist = 'Physiotherapist',
  SncCoach = 'SNC_Coach',
  SportsMassageTherapist = 'Sports_Massage_Therapist'
}

export type DeviceToken = {
  __typename?: 'DeviceToken';
  _id: Scalars['ObjectID']['output'];
  center: Center;
  createdAt: Scalars['Timestamp']['output'];
  deviceId: Scalars['String']['output'];
  isActive: Scalars['Boolean']['output'];
  /** Start of the current open app session; null when no session is open. */
  loginTime?: Maybe<Scalars['Timestamp']['output']>;
  patient: User;
  platform: PushPlatform;
  /** When the last completed app session ended. */
  sessionEndedAt?: Maybe<Scalars['Timestamp']['output']>;
  /** Duration in milliseconds of the last completed app session. */
  sessionTime?: Maybe<Scalars['Float']['output']>;
  token: Scalars['String']['output'];
  updatedAt: Scalars['Timestamp']['output'];
};

export type DiagnosticSufficiency = {
  __typename?: 'DiagnosticSufficiency';
  driver_systems?: Maybe<Array<DriverSystem>>;
  is_sufficient: Scalars['Boolean']['output'];
  sufficiency_answer?: Maybe<Scalars['String']['output']>;
  why_not_sufficient?: Maybe<Scalars['String']['output']>;
};

export type DifferentialDiagnosis = {
  __typename?: 'DifferentialDiagnosis';
  diagnosis: Scalars['String']['output'];
  directional_impact?: Maybe<Scalars['String']['output']>;
  fits_because?: Maybe<Array<Scalars['String']['output']>>;
  included_reason?: Maybe<Scalars['String']['output']>;
  tier: Scalars['Int']['output'];
  tier_label: Scalars['String']['output'];
};

export enum DifficultyLevel {
  Easy = 'EASY',
  Hard = 'HARD',
  Moderate = 'MODERATE',
  VeryEasy = 'VERY_EASY',
  VeryHard = 'VERY_HARD'
}

export type DocumentRecord = {
  __typename?: 'DocumentRecord';
  details?: Maybe<Scalars['String']['output']>;
  document?: Maybe<Scalars['String']['output']>;
  documentName?: Maybe<Scalars['String']['output']>;
};

export type DocumentRecordInput = {
  details?: InputMaybe<Scalars['String']['input']>;
  document?: InputMaybe<Scalars['String']['input']>;
  documentName?: InputMaybe<Scalars['String']['input']>;
};

export enum DocumentType {
  BodyChart = 'BODY_CHART',
  Logo = 'LOGO',
  Other = 'OTHER',
  PatientUpload = 'PATIENT_UPLOAD',
  ProfilePic = 'PROFILE_PIC'
}

export type DriverSystem = {
  __typename?: 'DriverSystem';
  driver: Scalars['String']['output'];
  evidence_present: Scalars['String']['output'];
  rehab_direction_impact?: Maybe<Scalars['String']['output']>;
};

export type DuplicateGoalModificationInput = {
  maxTarget?: InputMaybe<Scalars['Float']['input']>;
  minTarget?: InputMaybe<Scalars['Float']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  sourceGoalId: Scalars['ObjectID']['input'];
  targetDate?: InputMaybe<Scalars['Timestamp']['input']>;
};

export type DuplicateGoalSetInput = {
  goalModifications?: InputMaybe<Array<DuplicateGoalModificationInput>>;
  name: Scalars['String']['input'];
  sourceGoalSetId: Scalars['ObjectID']['input'];
};

export enum EligibilityRule {
  All = 'ALL',
  FirstCompletedVisit = 'FIRST_COMPLETED_VISIT',
  FirstPaidAssessment = 'FIRST_PAID_ASSESSMENT',
  HadPackageBefore = 'HAD_PACKAGE_BEFORE',
  ImportedCohort = 'IMPORTED_COHORT',
  LapsedPatient = 'LAPSED_PATIENT',
  SelectedPatientIds = 'SELECTED_PATIENT_IDS'
}

export type EmailResponse = {
  __typename?: 'EmailResponse';
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type EndAppSessionInput = {
  deviceId: Scalars['String']['input'];
  /** Optional client-supplied end time (ISO / epoch ms) for offline flush. */
  endedAt?: InputMaybe<Scalars['Timestamp']['input']>;
};

export type Event = AppointmentEvent | AvailabilityEvent;

/** Filtering criteria for fetching events. */
export type EventFilter = {
  appointmentFilter?: InputMaybe<AppointmentFilter>;
  attendees?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  center?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  endDate?: InputMaybe<Scalars['Timestamp']['input']>;
  eventType?: InputMaybe<EventType>;
  host?: InputMaybe<Scalars['ObjectID']['input']>;
  hostType?: InputMaybe<EventHostType>;
  recurrenceActiveOnDate?: InputMaybe<Scalars['Timestamp']['input']>;
  startDate?: InputMaybe<Scalars['Timestamp']['input']>;
};

export type EventHost = Center | Organization | User;

export enum EventHostType {
  Center = 'CENTER',
  Organization = 'ORGANIZATION',
  User = 'USER'
}

export type EventPagination = {
  __typename?: 'EventPagination';
  hasNext: Scalars['Boolean']['output'];
  hasPrevious: Scalars['Boolean']['output'];
  limit: Scalars['Int']['output'];
  nextCursor?: Maybe<Scalars['String']['output']>;
  prevCursor?: Maybe<Scalars['String']['output']>;
};

export enum EventSortField {
  CreatedAt = 'CREATED_AT',
  StartTime = 'START_TIME'
}

export type EventSortInput = {
  field: EventSortField;
  order?: InputMaybe<SortOrder>;
};

export enum EventType {
  Appointment = 'APPOINTMENT',
  Availability = 'AVAILABILITY'
}

export type Exercise = DataRow & {
  __typename?: 'Exercise';
  _id: Scalars['ObjectID']['output'];
  createdAt: Scalars['Timestamp']['output'];
  description: Scalars['String']['output'];
  exerciseConfig: Array<ExerciseConfig>;
  exerciseDiffLevel?: Maybe<DifficultyLevel>;
  exerciseId: Scalars['Int']['output'];
  exerciseResistanceLevel?: Maybe<ResistanceLevel>;
  exerciseStabilityFactor?: Maybe<StabilityFactor>;
  exerciseTimePerRep: Scalars['Int']['output'];
  exerciseTypes: Array<ExerciseType>;
  groupId: Scalars['String']['output'];
  isActive: Scalars['Boolean']['output'];
  joints: Array<JointMovement>;
  majorAxis?: Maybe<Scalars['String']['output']>;
  media: Media;
  muscleGroups: Array<MuscleGroup>;
  name: Scalars['String']['output'];
  numberOfReps: Scalars['Int']['output'];
  numberOfSets: Scalars['Int']['output'];
  sensorMovement: Array<SensorBodyTag>;
  sensorsBodyType?: Maybe<SensorBodyType>;
  sensorsRequired: Array<SensorBodyTag>;
  startPosition?: Maybe<Scalars['String']['output']>;
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

export enum ExerciseConfig {
  Altering = 'ALTERING',
  Lag = 'LAG',
  Lower = 'LOWER',
  Measurable = 'MEASURABLE',
  NonMeasurable = 'NON_MEASURABLE',
  Upper = 'UPPER'
}

export type ExerciseFilter = {
  exerciseConfig?: InputMaybe<Array<ExerciseConfig>>;
  exerciseDiffLevel?: InputMaybe<DifficultyLevel>;
  exerciseResistanceLevel?: InputMaybe<ResistanceLevel>;
  exerciseStabilityFactor?: InputMaybe<StabilityFactor>;
  exerciseTypes?: InputMaybe<Array<ExerciseType>>;
  groupId?: InputMaybe<Scalars['String']['input']>;
  joints?: InputMaybe<Array<JointMovement>>;
  muscleGroups?: InputMaybe<Array<MuscleGroup>>;
  sensorMovement?: InputMaybe<Array<SensorBodyTag>>;
  sensorsBodyType?: InputMaybe<SensorBodyType>;
  sensorsRequired?: InputMaybe<Array<SensorBodyTag>>;
  startPosition?: InputMaybe<Scalars['String']['input']>;
};

export type ExerciseSets = {
  __typename?: 'ExerciseSets';
  load?: Maybe<Scalars['String']['output']>;
  repetitions?: Maybe<Scalars['Int']['output']>;
  unit?: Maybe<Scalars['String']['output']>;
};

export type ExerciseSetsInput = {
  load?: InputMaybe<Scalars['String']['input']>;
  repetitions?: InputMaybe<Scalars['Int']['input']>;
  unit?: InputMaybe<Scalars['String']['input']>;
};

export enum ExerciseType {
  Agility = 'AGILITY',
  Balance = 'BALANCE',
  Coordination = 'COORDINATION',
  Strength = 'STRENGTH',
  Stretch = 'STRETCH'
}

export type ExportAdvancesAsPdfResponse = {
  __typename?: 'ExportAdvancesAsPDFResponse';
  errors?: Maybe<Array<Scalars['String']['output']>>;
  pdfUrl: Scalars['String']['output'];
};

export type ExportInvoicesAsPdfResponse = {
  __typename?: 'ExportInvoicesAsPDFResponse';
  errors?: Maybe<Array<Scalars['String']['output']>>;
  pdfUrl: Scalars['String']['output'];
};

export type ExportValdDataAsPdfResponse = {
  __typename?: 'ExportValdDataAsPDFResponse';
  errors?: Maybe<Array<Scalars['String']['output']>>;
  pdfUrl: Scalars['String']['output'];
};

export type ExtendPackageValidityItemInput = {
  advanceId: Scalars['ObjectID']['input'];
  newValidTill: Scalars['Timestamp']['input'];
  /** Free-text note stored on the audit log entry — why this was extended. */
  reason?: InputMaybe<Scalars['String']['input']>;
};

export type ExtendPackageValidityResult = {
  __typename?: 'ExtendPackageValidityResult';
  advanceId: Scalars['ObjectID']['output'];
  error?: Maybe<Scalars['String']['output']>;
  newValidTill?: Maybe<Scalars['Timestamp']['output']>;
  previousValidTill?: Maybe<Scalars['Timestamp']['output']>;
  success: Scalars['Boolean']['output'];
};

/**
 * External user profile (Phase 1).
 * An External user is created by an Admin and represents an outside
 * collaborator such as a referring doctor/GP or a gym trainer.
 */
export type External = {
  __typename?: 'External';
  address?: Maybe<Scalars['String']['output']>;
  centers: Array<Center>;
  city?: Maybe<Scalars['String']['output']>;
  dob?: Maybe<Scalars['Timestamp']['output']>;
  doctorId?: Maybe<Scalars['ObjectID']['output']>;
  doctorName?: Maybe<Scalars['String']['output']>;
  externalType: ExternalType;
  firstName: Scalars['String']['output'];
  gender?: Maybe<Gender>;
  internalNotes?: Maybe<Scalars['String']['output']>;
  lastName?: Maybe<Scalars['String']['output']>;
  licenseNo?: Maybe<Scalars['String']['output']>;
  linkedPatients?: Maybe<Array<Scalars['ObjectID']['output']>>;
  /** True until the user changes the admin-set temporary password on first login. */
  mustChangePassword: Scalars['Boolean']['output'];
  organisationName?: Maybe<Scalars['String']['output']>;
  organization: Organization;
  profilePicture?: Maybe<Scalars['String']['output']>;
  specialisation?: Maybe<Scalars['String']['output']>;
  yearsOfExperience?: Maybe<Scalars['Int']['output']>;
};

/** Sub-category for EXTERNAL users. More types added in Phase 2. */
export enum ExternalType {
  Academics = 'ACADEMICS',
  Consultant = 'CONSULTANT',
  Corporate = 'CORPORATE',
  Doctor = 'DOCTOR',
  GymTrainer = 'GYM_TRAINER',
  Influencer = 'INFLUENCER',
  Partnership = 'PARTNERSHIP',
  ReferringDoctorGp = 'REFERRING_DOCTOR_GP',
  RunClub = 'RUN_CLUB'
}

export type File = DataRow & {
  __typename?: 'File';
  _id: Scalars['ObjectID']['output'];
  createdAt: Scalars['Timestamp']['output'];
  details?: Maybe<Scalars['String']['output']>;
  documentType: DocumentType;
  encoding: Scalars['String']['output'];
  filename: Scalars['String']['output'];
  isActive: Scalars['Boolean']['output'];
  mimetype: Scalars['String']['output'];
  name?: Maybe<Scalars['String']['output']>;
  owner: FileOwner;
  ownerType: FileOwnerType;
  size: Scalars['Int']['output'];
  updatedAt: Scalars['Timestamp']['output'];
  url: Scalars['String']['output'];
  version: Scalars['Int']['output'];
};

export type FileFilterInput = {
  documentType?: InputMaybe<DocumentType>;
  ownerId?: InputMaybe<Scalars['ObjectID']['input']>;
  ownerType?: InputMaybe<FileOwnerType>;
};

export type FileOwner = Center | Organization | User;

export enum FileOwnerType {
  Center = 'CENTER',
  Organization = 'ORGANIZATION',
  User = 'USER'
}

export type FileUpdateInput = {
  details?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

export type FileUploadInput = {
  details?: InputMaybe<Scalars['String']['input']>;
  documentType: DocumentType;
  file: Scalars['Upload']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
  ownerId: Scalars['ObjectID']['input'];
  ownerType: FileOwnerType;
};

/** First Assessment Data Status */
export type FirstAssessmentDataStatus = {
  __typename?: 'FirstAssessmentDataStatus';
  filledSections: Array<Scalars['String']['output']>;
  isFilled: Scalars['Boolean']['output'];
  missingSections: Array<Scalars['String']['output']>;
};

export enum FlagStatus {
  Active = 'ACTIVE',
  Resolved = 'RESOLVED'
}

export enum FormType {
  ReferralFormSnc = 'REFERRAL_FORM_SNC'
}

export type GrocInput = {
  value?: InputMaybe<GrocRating>;
};

/**
 * Global Rating of Change — approved 7-point scale (Session-Feedback-TwoColumn
 * mockup). Conceptually +3 (very much improved) to -3 (very much worse).
 */
export enum GrocRating {
  MuchImproved = 'MUCH_IMPROVED',
  MuchWorse = 'MUCH_WORSE',
  NoChange = 'NO_CHANGE',
  SlightlyImproved = 'SLIGHTLY_IMPROVED',
  SlightlyWorse = 'SLIGHTLY_WORSE',
  VeryMuchImproved = 'VERY_MUCH_IMPROVED',
  VeryMuchWorse = 'VERY_MUCH_WORSE'
}

export type GrocRecord = {
  __typename?: 'GROCRecord';
  value?: Maybe<GrocRating>;
};

export enum Gender {
  Female = 'FEMALE',
  Male = 'MALE'
}

export type GenerateCouponCodesInput = {
  campaignId: Scalars['ObjectID']['input'];
  count?: InputMaybe<Scalars['Int']['input']>;
  customCode?: InputMaybe<Scalars['String']['input']>;
  maxUses?: InputMaybe<Scalars['Int']['input']>;
  mode: CodeMode;
  /** Owner for referrer-owned codes when the referrer is an external user (doctor). Use instead of ownerPatientId. */
  ownerExternalUserId?: InputMaybe<Scalars['ObjectID']['input']>;
  ownerPatientId?: InputMaybe<Scalars['ObjectID']['input']>;
  prefix?: InputMaybe<Scalars['String']['input']>;
  recipientPatientId?: InputMaybe<Scalars['ObjectID']['input']>;
};

export type GenerateOnboardingLinkInput = {
  assessmentType?: InputMaybe<Scalars['String']['input']>;
  centerId?: InputMaybe<Scalars['ObjectID']['input']>;
  consultantId?: InputMaybe<Scalars['ObjectID']['input']>;
  consultantType?: InputMaybe<Scalars['String']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  packageId?: InputMaybe<Scalars['String']['input']>;
  partialAmount?: InputMaybe<Scalars['String']['input']>;
  patientId?: InputMaybe<Scalars['ObjectID']['input']>;
  paymentType?: InputMaybe<Scalars['String']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
  serviceId?: InputMaybe<Scalars['ObjectID']['input']>;
  slotDate?: InputMaybe<Scalars['String']['input']>;
  slotEnd?: InputMaybe<Scalars['Timestamp']['input']>;
  slotStart?: InputMaybe<Scalars['Timestamp']['input']>;
};

export type GenerateShareLinkInput = {
  /** Channel to share on */
  channel: Scalars['String']['input'];
  /** Referral code to share */
  code: Scalars['String']['input'];
};

export type GetAvailableCouponsInput = {
  centerId: Scalars['ObjectID']['input'];
  patientId: Scalars['ObjectID']['input'];
  serviceId?: InputMaybe<Scalars['ObjectID']['input']>;
};

export type GetAvailableSlotsInput = {
  center: Scalars['ObjectID']['input'];
  date: Scalars['Timestamp']['input'];
  duration: Scalars['Int']['input'];
  host: Scalars['ObjectID']['input'];
  hostType: EventHostType;
};

export type GetPatientStatsInput = {
  month?: InputMaybe<Scalars['String']['input']>;
  patientId: Scalars['ObjectID']['input'];
};

export type GetStatsInput = {
  centers: Array<Scalars['ObjectID']['input']>;
};

export type Goal = DataRow & {
  __typename?: 'Goal';
  _id: Scalars['ObjectID']['output'];
  achievements?: Maybe<Array<GoalAchievement>>;
  adjustmentReason?: Maybe<Scalars['String']['output']>;
  assessmentGoalType?: Maybe<AssessmentGoalType>;
  category: GoalCategory;
  createdAt: Scalars['Timestamp']['output'];
  customExerciseName?: Maybe<Scalars['String']['output']>;
  exercise?: Maybe<Exercise>;
  isActive: Scalars['Boolean']['output'];
  isFromAssessment: Scalars['Boolean']['output'];
  isReverseProgress?: Maybe<Scalars['Boolean']['output']>;
  maxTarget?: Maybe<Scalars['Float']['output']>;
  minTarget?: Maybe<Scalars['Float']['output']>;
  name: Scalars['String']['output'];
  needsAdjustment?: Maybe<Scalars['Boolean']['output']>;
  notes?: Maybe<Scalars['String']['output']>;
  parentGoalId?: Maybe<Scalars['ObjectID']['output']>;
  priority?: Maybe<Scalars['Int']['output']>;
  progress?: Maybe<Scalars['Float']['output']>;
  status: GoalStatus;
  suggestedMaxTarget?: Maybe<Scalars['Float']['output']>;
  suggestedMinTarget?: Maybe<Scalars['Float']['output']>;
  targetDate: Scalars['Timestamp']['output'];
  unit?: Maybe<Scalars['String']['output']>;
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

export type GoalAchievement = {
  __typename?: 'GoalAchievement';
  achievement: Scalars['Float']['output'];
  notes?: Maybe<Scalars['String']['output']>;
  updatedDate: Scalars['Timestamp']['output'];
};

export type GoalAchievementWithSource = {
  __typename?: 'GoalAchievementWithSource';
  achievement: GoalAchievement;
  isFromCurrentGoal: Scalars['Boolean']['output'];
  sourceGoalId: Scalars['ObjectID']['output'];
  sourceGoalName: Scalars['String']['output'];
};

export enum GoalCategory {
  Duration = 'DURATION',
  Endurance = 'ENDURANCE',
  Functional = 'FUNCTIONAL',
  Hold = 'HOLD',
  MovementEfficiency = 'MOVEMENT_EFFICIENCY',
  MuscleFlexibility = 'MUSCLE_FLEXIBILITY',
  Pain = 'PAIN',
  Rom = 'ROM',
  RsiMod = 'RSI_MOD',
  Snc = 'SNC',
  Stability = 'STABILITY',
  Strength = 'STRENGTH'
}

export type GoalSet = DataRow & {
  __typename?: 'GoalSet';
  _id: Scalars['ObjectID']['output'];
  createdAt: Scalars['Timestamp']['output'];
  goals: Array<Goal>;
  isActive: Scalars['Boolean']['output'];
  isFromAssessment: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  parentGoalSetId?: Maybe<Scalars['ObjectID']['output']>;
  patient: User;
  sourceAssessmentId?: Maybe<Scalars['ObjectID']['output']>;
  status: GoalStatus;
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

export enum GoalStatus {
  Completed = 'COMPLETED',
  InProgress = 'IN_PROGRESS',
  NotStarted = 'NOT_STARTED'
}

export enum GoalUnit {
  Cms = 'CMS',
  Custom = 'CUSTOM',
  Decimals = 'DECIMALS',
  Degree = 'DEGREE',
  Degrees = 'DEGREES',
  Mms = 'MMS',
  Na = 'NA',
  Newton = 'NEWTON',
  Pain = 'PAIN',
  Percentage = 'PERCENTAGE',
  Percentile = 'PERCENTILE',
  Ratio = 'RATIO',
  ScaleOn_5 = 'SCALE_ON_5',
  ScaleOn_10 = 'SCALE_ON_10',
  Seconds = 'SECONDS',
  Sessions = 'SESSIONS'
}

export type GoalWithHistory = {
  __typename?: 'GoalWithHistory';
  goal: Goal;
  lineageAchievements: Array<GoalAchievementWithSource>;
  ownAchievements: Array<GoalAchievement>;
};

export type GoalsDataStatus = {
  __typename?: 'GoalsDataStatus';
  activeGoalSets: Scalars['Int']['output'];
  activeGoals: Scalars['Int']['output'];
  isFilled: Scalars['Boolean']['output'];
  totalGoalSets: Scalars['Int']['output'];
  totalGoals: Scalars['Int']['output'];
};

export type ImportCodeItemInput = {
  code: Scalars['String']['input'];
  maxUses?: InputMaybe<Scalars['Int']['input']>;
  /** A string, not ObjectID, so a mistyped ID is reported per row instead of rejecting the whole file. */
  recipientPatientId?: InputMaybe<Scalars['String']['input']>;
};

export type ImportCouponCodesInput = {
  campaignId: Scalars['ObjectID']['input'];
  codes: Array<ImportCodeItemInput>;
  mode: CodeMode;
};

export type ImportCouponCodesResult = {
  __typename?: 'ImportCouponCodesResult';
  codes: Array<CouponCode>;
  errors?: Maybe<Array<Scalars['String']['output']>>;
  failedCount: Scalars['Int']['output'];
  importedCount: Scalars['Int']['output'];
};

export type InAppNotification = {
  __typename?: 'InAppNotification';
  _id: Scalars['ObjectID']['output'];
  body: Scalars['String']['output'];
  createdAt: Scalars['Timestamp']['output'];
  data?: Maybe<Scalars['JSON']['output']>;
  isRead: Scalars['Boolean']['output'];
  patient: Scalars['ObjectID']['output'];
  title: Scalars['String']['output'];
  type: Scalars['String']['output'];
  updatedAt: Scalars['Timestamp']['output'];
};

export type InitiatePosTransactionInput = {
  /** If this payment is creating an advance, provide the advance ID */
  advanceId?: InputMaybe<Scalars['ObjectID']['input']>;
  amount: Scalars['Float']['input'];
  centerId: Scalars['ObjectID']['input'];
  /** Ignored for routing. The terminal is always the centre's posDeviceId. */
  deviceId?: InputMaybe<Scalars['String']['input']>;
  /**
   * Optional merchant-side reference — included in the Ezetap request as
   * externalRefNumber so it appears on the POS receipt
   */
  externalRefNumber?: InputMaybe<Scalars['String']['input']>;
  /**
   * Client-generated key (e.g. a UUID). Reuse the same key across automatic
   * retries of the same charge attempt — a repeated call with the same key
   * returns the existing record instead of pushing a second charge to the
   * terminal. Generate a new key when the user deliberately retries after a
   * FAILED / CANCELLED / TIMEOUT transaction.
   */
  idempotencyKey?: InputMaybe<Scalars['String']['input']>;
  /** If this payment is settling an invoice, provide the invoice ID */
  invoiceId?: InputMaybe<Scalars['ObjectID']['input']>;
  notes?: InputMaybe<Scalars['String']['input']>;
  patientId: Scalars['ObjectID']['input'];
  /**
   * For a package/advance purchase: the full CreateAdvanceInput payload,
   * exactly as it would be sent to Mutation.createAdvance. Nothing is created
   * yet — no Advance, Payment, or ledger entry — until the charge is captured;
   * this payload is stored and replayed through createAdvance for the first
   * time once the terminal confirms SUCCESS. Mirrors
   * CreateAdvancePaymentLinkInput.advance.
   */
  pendingAdvanceInput?: InputMaybe<CreateAdvanceInput>;
  /** Optional preferred-timing slot for this package, exactly as it would be sent to Mutation.createPreferredTiming. */
  pendingPreferredTimingInput?: InputMaybe<CreatePreferredTimingInput>;
  posPaymentMode: PosPaymentMode;
  /** If this is a user-initiated retry of a failed/cancelled/timed-out charge, the prior transaction's ID (audit only) */
  retryOfTransactionId?: InputMaybe<Scalars['ObjectID']['input']>;
};

export type Invoice = DataRow & {
  __typename?: 'Invoice';
  _id: Scalars['ObjectID']['output'];
  amount: Scalars['Float']['output'];
  appointment?: Maybe<Appointment>;
  center: Center;
  createdAt: Scalars['Timestamp']['output'];
  dueDate: Scalars['Timestamp']['output'];
  footer?: Maybe<Scalars['String']['output']>;
  isActive: Scalars['Boolean']['output'];
  /** Whether this invoice was generated from a NOT_ALLOWED cancellation */
  isCancellationFee?: Maybe<Scalars['Boolean']['output']>;
  items: Array<InvoiceItem>;
  notes?: Maybe<Scalars['String']['output']>;
  organization: Organization;
  patient: User;
  payment?: Maybe<PaymentField>;
  pdfUrl?: Maybe<Scalars['String']['output']>;
  promotion?: Maybe<InvoicePromotion>;
  seqNo?: Maybe<Scalars['String']['output']>;
  staff?: Maybe<User>;
  status: InvoiceStatus;
  subheading?: Maybe<Scalars['String']['output']>;
  subtotal?: Maybe<Scalars['Float']['output']>;
  tokenAdvance?: Maybe<Advance>;
  tokenDiscount?: Maybe<Scalars['Float']['output']>;
  total: Scalars['Float']['output'];
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
  waivedAt?: Maybe<Scalars['Timestamp']['output']>;
  waivedBy?: Maybe<User>;
  waiverNotes?: Maybe<Scalars['String']['output']>;
  /** Waiver details — only present when the invoice has been waived */
  waiverReason?: Maybe<WaiverReason>;
};

export type InvoiceFilter = {
  center?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  createdAt?: InputMaybe<Scalars['Timestamp']['input']>;
  createdAtFrom?: InputMaybe<Scalars['Timestamp']['input']>;
  createdAtTo?: InputMaybe<Scalars['Timestamp']['input']>;
  organization?: InputMaybe<Scalars['ObjectID']['input']>;
  patient?: InputMaybe<Scalars['ObjectID']['input']>;
  /** Each invoice's reconciliation status — the same live lookup behind its row icon, not a stored field. */
  reconStatus?: InputMaybe<Array<ReconciliationRowStatus>>;
  staff?: InputMaybe<Scalars['ObjectID']['input']>;
  status?: InputMaybe<InvoiceStatus>;
};

export type InvoiceItem = {
  __typename?: 'InvoiceItem';
  amount: Scalars['Float']['output'];
  description?: Maybe<Scalars['String']['output']>;
  discount?: Maybe<Scalars['Float']['output']>;
  item: Service;
  price: Scalars['Float']['output'];
  quantity: Scalars['Int']['output'];
};

/**
 * Live status of the latest payment link on an invoice.
 * The dashboard subscribes to this while it waits for the patient to pay.
 */
export type InvoicePaymentWatch = {
  __typename?: 'InvoicePaymentWatch';
  amount?: Maybe<Scalars['Float']['output']>;
  invoiceId: Scalars['ObjectID']['output'];
  /**
   * True when Razorpay captured this link after the invoice was already settled
   * another way. The money needs a refund in Razorpay.
   */
  needsReconciliation?: Maybe<Scalars['Boolean']['output']>;
  shortUrl?: Maybe<Scalars['String']['output']>;
  status: PaymentLinkStatus;
};

export type InvoicePromotion = {
  __typename?: 'InvoicePromotion';
  code?: Maybe<Scalars['String']['output']>;
  discountPaise?: Maybe<Scalars['Int']['output']>;
  netAmount?: Maybe<Scalars['Float']['output']>;
  originalAmount?: Maybe<Scalars['Float']['output']>;
  redemptionId?: Maybe<Scalars['ObjectID']['output']>;
};

export type InvoicePromotionInput = {
  code: Scalars['String']['input'];
  discountPaise: Scalars['Int']['input'];
  netAmount?: InputMaybe<Scalars['Float']['input']>;
  originalAmount?: InputMaybe<Scalars['Float']['input']>;
  redemptionId?: InputMaybe<Scalars['ObjectID']['input']>;
};

export enum InvoiceSortField {
  CreatedAt = 'CREATED_AT',
  SeqNo = 'SEQ_NO',
  UpdatedAt = 'UPDATED_AT'
}

export type InvoiceSortInput = {
  field: InvoiceSortField;
  order?: InputMaybe<SortOrder>;
};

export enum InvoiceStatus {
  CancellationFeePaid = 'CANCELLATION_FEE_PAID',
  Cancelled = 'CANCELLED',
  Paid = 'PAID',
  Pending = 'PENDING',
  Waived = 'WAIVED'
}

export type ItemsInput = {
  associatedPatients?: InputMaybe<Array<InputMaybe<AssociatedPatientsInput>>>;
  item?: InputMaybe<Scalars['ObjectID']['input']>;
};

export enum JointMovement {
  AnkleDorsiflexion = 'ANKLE_DORSIFLEXION',
  AnkleEversion = 'ANKLE_EVERSION',
  AnkleExtensionFlexion = 'ANKLE_EXTENSION_FLEXION',
  AnkleInversion = 'ANKLE_INVERSION',
  AnklePlantarflexion = 'ANKLE_PLANTARFLEXION',
  AnklePlantarDorsiflexion = 'ANKLE_PLANTAR_DORSIFLEXION',
  AnkleStability = 'ANKLE_STABILITY',
  BackAbductionAdduction = 'BACK_ABDUCTION_ADDUCTION',
  BackExtensionFlexion = 'BACK_EXTENSION_FLEXION',
  BackRoation = 'BACK_ROATION',
  CervicalFlexion = 'CERVICAL_FLEXION',
  CervicalLateralFlexion = 'CERVICAL_LATERAL_FLEXION',
  CervicalRotation = 'CERVICAL_ROTATION',
  CervicalSpineExtension = 'CERVICAL_SPINE_EXTENSION',
  CervicalSpineFlexion = 'CERVICAL_SPINE_FLEXION',
  CervicalSpineLateralFlexion = 'CERVICAL_SPINE_LATERAL_FLEXION',
  CervicalStabilization = 'CERVICAL_STABILIZATION',
  CoreBackExtensionFlexion = 'CORE_BACK_EXTENSION_FLEXION',
  CoreFlexion = 'CORE_FLEXION',
  CoreRotation = 'CORE_ROTATION',
  CoreStability = 'CORE_STABILITY',
  CoreStabilization = 'CORE_STABILIZATION',
  ElbowExtension = 'ELBOW_EXTENSION',
  ElbowFlexion = 'ELBOW_FLEXION',
  ElbowFlexionExtension = 'ELBOW_FLEXION_EXTENSION',
  ElbowStabilization = 'ELBOW_STABILIZATION',
  FingerAbduction = 'FINGER_ABDUCTION',
  FingerExtension = 'FINGER_EXTENSION',
  FingerFlexion = 'FINGER_FLEXION',
  ForearmFlexibility = 'FOREARM_FLEXIBILITY',
  ForearmPronation = 'FOREARM_PRONATION',
  ForearmSupination = 'FOREARM_SUPINATION',
  Gluteals = 'GLUTEALS',
  GripStrength = 'GRIP_STRENGTH',
  Hands = 'HANDS',
  HipAbduction = 'HIP_ABDUCTION',
  HipAdduction = 'HIP_ADDUCTION',
  HipAdductionAbduction = 'HIP_ADDUCTION_ABDUCTION',
  HipExtension = 'HIP_EXTENSION',
  HipExtensionFlexion = 'HIP_EXTENSION_FLEXION',
  HipExternalRotation = 'HIP_EXTERNAL_ROTATION',
  HipFlexion = 'HIP_FLEXION',
  HipFlexionExtension = 'HIP_FLEXION_EXTENSION',
  HipInternalExternalRotation = 'HIP_INTERNAL_EXTERNAL_ROTATION',
  HipInternalRotation = 'HIP_INTERNAL_ROTATION',
  HipRotation = 'HIP_ROTATION',
  HipStabilization = 'HIP_STABILIZATION',
  KneeExtension = 'KNEE_EXTENSION',
  KneeExtensionFlexion = 'KNEE_EXTENSION_FLEXION',
  KneeFlexion = 'KNEE_FLEXION',
  KneeFlexionExtension = 'KNEE_FLEXION_EXTENSION',
  KneeStabilization = 'KNEE_STABILIZATION',
  NeckAbductionAdduction = 'NECK_ABDUCTION_ADDUCTION',
  NeckExtensionFlexion = 'NECK_EXTENSION_FLEXION',
  NeckRotation = 'NECK_ROTATION',
  PelvicStabilization = 'PELVIC_STABILIZATION',
  RibCageStabilization = 'RIB_CAGE_STABILIZATION',
  ScapularElevation = 'SCAPULAR_ELEVATION',
  ScapularProtraction = 'SCAPULAR_PROTRACTION',
  ScapularRetraction = 'SCAPULAR_RETRACTION',
  ScapulaDepression = 'SCAPULA_DEPRESSION',
  ScapulaElevation = 'SCAPULA_ELEVATION',
  ScapulaRetraction = 'SCAPULA_RETRACTION',
  ScapulaUpwardRotation = 'SCAPULA_UPWARD_ROTATION',
  ShoulderAbduction = 'SHOULDER_ABDUCTION',
  ShoulderAbductionAdduction = 'SHOULDER_ABDUCTION_ADDUCTION',
  ShoulderAdduction = 'SHOULDER_ADDUCTION',
  ShoulderElevation = 'SHOULDER_ELEVATION',
  ShoulderExtension = 'SHOULDER_EXTENSION',
  ShoulderExternal = 'SHOULDER_EXTERNAL',
  ShoulderExternalRotation = 'SHOULDER_EXTERNAL_ROTATION',
  ShoulderFlexion = 'SHOULDER_FLEXION',
  ShoulderFlexionExtension = 'SHOULDER_FLEXION_EXTENSION',
  ShoulderHorizontal = 'SHOULDER_HORIZONTAL',
  ShoulderHorizontalAbduction = 'SHOULDER_HORIZONTAL_ABDUCTION',
  ShoulderHorizontalAdduction = 'SHOULDER_HORIZONTAL_ADDUCTION',
  ShoulderInternal = 'SHOULDER_INTERNAL',
  ShoulderInternalRotation = 'SHOULDER_INTERNAL_ROTATION',
  ShoulderMobilization = 'SHOULDER_MOBILIZATION',
  ShoulderProtraction = 'SHOULDER_PROTRACTION',
  ShoulderRetraction = 'SHOULDER_RETRACTION',
  ShoulderRotation = 'SHOULDER_ROTATION',
  ShoulderStabilization = 'SHOULDER_STABILIZATION',
  SpineExtension = 'SPINE_EXTENSION',
  SpineFlexion = 'SPINE_FLEXION',
  SpineLateral = 'SPINE_LATERAL',
  SpineLateralFlexion = 'SPINE_LATERAL_FLEXION',
  SpineRotation = 'SPINE_ROTATION',
  SpineStabilization = 'SPINE_STABILIZATION',
  ThumbOpposition = 'THUMB_OPPOSITION',
  ToeAbduction = 'TOE_ABDUCTION',
  ToeExtension = 'TOE_EXTENSION',
  ToeFlexion = 'TOE_FLEXION',
  ToeStabilization = 'TOE_STABILIZATION',
  TrunkExtensionFlexion = 'TRUNK_EXTENSION_FLEXION',
  TrunkFlexion = 'TRUNK_FLEXION',
  TrunkRotation = 'TRUNK_ROTATION',
  WristExtension = 'WRIST_EXTENSION',
  WristFlexibility = 'WRIST_FLEXIBILITY',
  WristFlexion = 'WRIST_FLEXION',
  WristPronation = 'WRIST_PRONATION',
  WristRadial = 'WRIST_RADIAL',
  WristRadialDeviation = 'WRIST_RADIAL_DEVIATION',
  WristRotation = 'WRIST_ROTATION',
  WristStabilization = 'WRIST_STABILIZATION',
  WristSupination = 'WRIST_SUPINATION',
  WristUlnar = 'WRIST_ULNAR',
  WristUlnarDeviation = 'WRIST_ULNAR_DEVIATION'
}

export type Ledger = DataRow & {
  __typename?: 'Ledger';
  _id: Scalars['ObjectID']['output'];
  amount: Scalars['Float']['output'];
  balance: Scalars['Float']['output'];
  center: Center;
  createdAt: Scalars['Timestamp']['output'];
  isActive: Scalars['Boolean']['output'];
  organization: Organization;
  patient: User;
  source: Source;
  sourceType: Scalars['String']['output'];
  subSource?: Maybe<SubSource>;
  type: TransactionType;
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

export type LiftAllControlsOfTypeInput = {
  patientId: Scalars['ObjectID']['input'];
  type: ControlType;
};

export type LiftPatientControlInput = {
  /** The _id of the specific control entry to remove. */
  controlId: Scalars['ObjectID']['input'];
  patientId: Scalars['ObjectID']['input'];
};

export type LoginAfterRegistrationInput = {
  /** postVerifyToken issued by verifyEmailOTPForRegistration */
  token: Scalars['String']['input'];
  /** ID of the freshly-created user record */
  userId: Scalars['ObjectID']['input'];
};

export type LoginInput = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type Match = {
  __typename?: 'Match';
  _id: Scalars['ObjectID']['output'];
  associatedOutputId: Array<Scalars['String']['output']>;
  associatedRunscribeId: Array<Scalars['String']['output']>;
  associatedValdId: Array<Scalars['String']['output']>;
  createdAt: Scalars['Timestamp']['output'];
  dateOfBirth?: Maybe<Scalars['String']['output']>;
  isActive: Scalars['Boolean']['output'];
  lastRecordedUtc?: Maybe<Scalars['Timestamp']['output']>;
  outputFullName?: Maybe<Scalars['String']['output']>;
  runscribeFullName?: Maybe<Scalars['String']['output']>;
  savedResponse?: Maybe<MatchResponse>;
  sex?: Maybe<Scalars['String']['output']>;
  stanceFullName?: Maybe<Scalars['String']['output']>;
  stanceId: Scalars['String']['output'];
  updatedAt: Scalars['Timestamp']['output'];
  valdFullName?: Maybe<Scalars['String']['output']>;
  valdSyncId?: Maybe<Scalars['String']['output']>;
  version: Scalars['Int']['output'];
};

export type MatchFilter = {
  outputFullName?: InputMaybe<Scalars['String']['input']>;
  runscribeFullName?: InputMaybe<Scalars['String']['input']>;
  stanceId?: InputMaybe<Scalars['String']['input']>;
  valdFullName?: InputMaybe<Scalars['String']['input']>;
};

export type MatchResponse = {
  __typename?: 'MatchResponse';
  data?: Maybe<Scalars['JSON']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  success?: Maybe<Scalars['String']['output']>;
};

export type MatchResponseInput = {
  data?: InputMaybe<Scalars['JSON']['input']>;
  message?: InputMaybe<Scalars['String']['input']>;
  success?: InputMaybe<Scalars['String']['input']>;
};

export type Media = {
  __typename?: 'Media';
  image: Scalars['String']['output'];
  media_hash: Scalars['String']['output'];
  previewGif: Scalars['String']['output'];
  startPositionImage: Scalars['String']['output'];
  video: Scalars['String']['output'];
};

/** Message Template for WhatsApp/SMS */
export type MessageTemplate = DataRow & {
  __typename?: 'MessageTemplate';
  _id: Scalars['ObjectID']['output'];
  content: Scalars['String']['output'];
  createdAt: Scalars['Timestamp']['output'];
  description?: Maybe<Scalars['String']['output']>;
  isActive: Scalars['Boolean']['output'];
  isDefault: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  organization: Organization;
  placeholders?: Maybe<Array<Scalars['String']['output']>>;
  seqNo: Scalars['String']['output'];
  type: MessageTemplateType;
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

export type MessageTemplateFilter = {
  isDefault?: InputMaybe<Scalars['Boolean']['input']>;
  organization?: InputMaybe<Scalars['ObjectID']['input']>;
  type?: InputMaybe<MessageTemplateType>;
};

export enum MessageTemplateType {
  AdvanceReceipt = 'ADVANCE_RECEIPT',
  AppointmentCancellation = 'APPOINTMENT_CANCELLATION',
  AppointmentConfirmation = 'APPOINTMENT_CONFIRMATION',
  AppointmentConfirmationCa = 'APPOINTMENT_CONFIRMATION_CA',
  AppointmentReminder = 'APPOINTMENT_REMINDER',
  AppointmentReminderFirstVisit = 'APPOINTMENT_REMINDER_FIRST_VISIT',
  FirstSessionFeedback = 'FIRST_SESSION_FEEDBACK',
  FirstVisitCreditExpiryReminder = 'FIRST_VISIT_CREDIT_EXPIRY_REMINDER',
  FirstVisitCreditIssuance = 'FIRST_VISIT_CREDIT_ISSUANCE',
  HappyHourCreditIssuance = 'HAPPY_HOUR_CREDIT_ISSUANCE',
  IntakeFormReminder = 'INTAKE_FORM_REMINDER',
  Invoice = 'INVOICE',
  InvoiceReceipt = 'INVOICE_RECEIPT',
  PackageExpiryReminder = 'PACKAGE_EXPIRY_REMINDER',
  PaymentLink = 'PAYMENT_LINK',
  PlanValidityEnding = 'PLAN_VALIDITY_ENDING',
  RetentionDay0 = 'RETENTION_DAY0',
  RetentionDay1 = 'RETENTION_DAY1',
  RetentionDay3 = 'RETENTION_DAY3',
  RetentionDay7 = 'RETENTION_DAY7',
  Waitlist = 'WAITLIST'
}

export type MetricDetail = {
  __typename?: 'MetricDetail';
  description: Scalars['String']['output'];
  displayFormat: Scalars['String']['output'];
  graphType?: Maybe<Scalars['String']['output']>;
  hasLeftRight?: Maybe<Scalars['Boolean']['output']>;
  hasPercentChange?: Maybe<Scalars['Boolean']['output']>;
  key: Scalars['String']['output'];
  name: Scalars['String']['output'];
  showOnDesktop?: Maybe<Scalars['Boolean']['output']>;
  showOnMobile?: Maybe<Scalars['Boolean']['output']>;
  unit: Scalars['String']['output'];
};

export type MultiBookingFailure = {
  __typename?: 'MultiBookingFailure';
  date: Scalars['String']['output'];
  reason: Scalars['String']['output'];
};

export type MultiBookingResult = {
  __typename?: 'MultiBookingResult';
  batchId: Scalars['ObjectID']['output'];
  createdAppointments: Array<Appointment>;
  failures: Array<MultiBookingFailure>;
  totalCreated: Scalars['Int']['output'];
  totalFailed: Scalars['Int']['output'];
  totalRequested: Scalars['Int']['output'];
};

export type MultiBookingScanInput = {
  centerIds: Array<Scalars['ObjectID']['input']>;
  consultantIds?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  daysOfWeek: Array<Scalars['Int']['input']>;
  designation?: InputMaybe<Scalars['String']['input']>;
  endTime: Scalars['Int']['input'];
  patientId: Scalars['ObjectID']['input'];
  startDate?: InputMaybe<Scalars['Timestamp']['input']>;
  startTime: Scalars['Int']['input'];
};

export type MultiBookingScanResult = {
  __typename?: 'MultiBookingScanResult';
  availableCount: Scalars['Int']['output'];
  candidates: Array<MultiBookingSlotCandidate>;
  totalDaysScanned: Scalars['Int']['output'];
  unavailableCount: Scalars['Int']['output'];
};

export type MultiBookingSlotCandidate = {
  __typename?: 'MultiBookingSlotCandidate';
  consultantId?: Maybe<Scalars['ObjectID']['output']>;
  consultantName?: Maybe<Scalars['String']['output']>;
  date: Scalars['String']['output'];
  dateTimestamp: Scalars['Timestamp']['output'];
  endTime: Scalars['Timestamp']['output'];
  endTimeHHMM: Scalars['Int']['output'];
  isAvailable: Scalars['Boolean']['output'];
  startTime: Scalars['Timestamp']['output'];
  startTimeHHMM: Scalars['Int']['output'];
  unavailabilityReason?: Maybe<Scalars['String']['output']>;
};

export type MultiBookingSlotInput = {
  consultantId?: InputMaybe<Scalars['ObjectID']['input']>;
  date: Scalars['String']['input'];
  endTime: Scalars['Timestamp']['input'];
  startTime: Scalars['Timestamp']['input'];
};

export enum MuscleGroup {
  Adductors = 'ADDUCTORS',
  BicepsBrachii = 'BICEPS_BRACHII',
  Clavicle = 'CLAVICLE',
  Coracobrachialis = 'CORACOBRACHIALIS',
  Deltoid = 'DELTOID',
  Extensors = 'EXTENSORS',
  Flexors = 'FLEXORS',
  Gluteals = 'GLUTEALS',
  Hamstrings = 'HAMSTRINGS',
  Infraspinatus = 'INFRASPINATUS',
  LatissimusDorsi = 'LATISSIMUS_DORSI',
  LevatorScapula = 'LEVATOR_SCAPULA',
  PectoralisMajor = 'PECTORALIS_MAJOR',
  Quadriceps = 'QUADRICEPS',
  Rhomboid = 'RHOMBOID',
  Sartorius = 'SARTORIUS',
  SceratusAnterior = 'SCERATUS_ANTERIOR',
  Subclavius = 'SUBCLAVIUS',
  Subscapularis = 'SUBSCAPULARIS',
  Supraspinatus = 'SUPRASPINATUS',
  TeresMajor = 'TERES_MAJOR',
  TeresMinor = 'TERES_MINOR',
  Trapezius = 'TRAPEZIUS',
  Upperbody = 'UPPERBODY'
}

export type Mutation = {
  __typename?: 'Mutation';
  _empty?: Maybe<Scalars['String']['output']>;
  /** For patients with no email on file: save the email then send OTP. */
  addConsentEmail: ConsentOtpChallenge;
  addDocumentRecord?: Maybe<Array<DocumentRecord>>;
  addObjectiveAssessmentRecord: ObjectiveAssessmentRecord;
  /** Add patient to additional organization */
  addPatientToOrganization: User;
  addPlanRecord: PlanRecord;
  addProvisionalRecord: ProvisionalRecord;
  addRPERecord: RpeRecord;
  addRecommendationRecord?: Maybe<Array<RecommendationRecord>>;
  /** Add records to a report */
  addRecords: AddRecordsResult;
  addSubjectiveRecord: SubjectiveRecord;
  /**
   * Reserves the benefit against a booking, atomically, so two requests
   * racing for the last slot or the last of the budget can't both win.
   * Returns a reservation with an expiry; re-calling with the same code on
   * the same booking is idempotent.
   */
  applyCoupon: CouponReservationResult;
  /** Apply a control restriction to a patient. Admin only. */
  applyPatientControl: Array<PatientControl>;
  /** Approve an account deletion request (sets target user isActive: false). */
  approveAccountDeletionRequest: AccountDeletionRequest;
  /** Match: reserve existing posting(s) against the capture. Creates no payment, no ledger row; channel and status unchanged. */
  approveReconciliationMatch: ReconciliationActionResult;
  archiveCampaign: Campaign;
  assignCouponCode: CouponCode;
  /** Create or update permissions for a user in a specific scope */
  assignPermissions: UserPermissions;
  /** Create or update permissions for a user in a specific scope */
  assignRole: UserPermissions;
  /** Attach: settle an unpaid invoice (or retry a payment link / POS attempt) with the money already captured. No new charge. */
  attachReconciliationCapture: ReconciliationActionResult;
  /** Cancel an unpaid link so it can no longer be paid. */
  cancelPaymentLink: PaymentLink;
  /** Cancel a pending POS transaction via the Ezetap Cancel API. */
  cancelPosTransaction: PosTransaction;
  /**
   * Step 2: Poll Ezetap for the current transaction status and update the DB.
   * Automatically creates a Payment record when status reaches SUCCESS.
   */
  checkPosTransactionStatus: PosTransaction;
  /** clear consultant and center caches (temporary fix for center tagging revert) */
  clearConsultantCaches: Scalars['Boolean']['output'];
  createAdvance: Advance;
  /**
   * Create a Razorpay Payment Link for a package/advance purchase bought with
   * Pay-by-Link mode. Nothing is created yet — no Advance, Payment, or ledger
   * entry — until the patient actually pays; poll or subscribe to
   * advancePaymentWatch/advancePaymentUpdated (keyed by this link's _id) to
   * find out when the Advance has been created.
   */
  createAdvancePaymentLink: PaymentLink;
  /**
   * Requires a signed-in clinician. Refused for an API key, for an account that may not use the agent, and
   * for an appointment that is not this patient's or is at a center the clinician cannot access.
   */
  createAgentHandoff: AgentHandoff;
  createAgentReport: AgentReport;
  createApiKey: ApiKeyResponse;
  /** Create a new appointment */
  createAppointment: Appointment;
  /** Create appointment with package payment */
  createAppointmentWithPackage: Appointment;
  createAutomationRule: AutomationRule;
  /** Create a new availability event. */
  createAvailabilityEvent: AvailabilityEvent;
  createCampaign: Campaign;
  /** Create a new center */
  createCenter: Center;
  createConsultant: User;
  createCredit: Credit;
  /** Create a new External user (Admin only). */
  createExternalUser: User;
  /** create a goal-set */
  createGoalSet: GoalSet;
  /** Create goalset from assessment data with selected goals */
  createGoalSetFromAssessment: GoalSet;
  /** create a goal */
  createGoals: Array<Goal>;
  createInvoice: Invoice;
  /**
   * Create a Razorpay Payment Link for an invoice's outstanding balance.
   * Reuses an existing unpaid link for the same amount rather than issuing a
   * duplicate, so the patient is never sent two links for one invoice.
   */
  createInvoicePaymentLink: PaymentLink;
  createLedger: Ledger;
  /** Create a new message template */
  createMessageTemplate: MessageTemplate;
  createMultiBooking: MultiBookingResult;
  /** Create a new ObjectiveCollection entry */
  createObjectiveCollectionEntry: ObjectiveCollectionEntry;
  createOrder: Order;
  /** Create a new organization */
  createOrganization: Organization;
  /** Create a package */
  createPackage: Package;
  /** Create a new patient */
  createPatient: User;
  /** Create a new patient form */
  createPatientForm: PatientForm;
  createPatientSupportConversation: SupportChatConversation;
  createPayment: Payment;
  /**
   * Create a new preferred timing slot
   * Access Control: Only FRONT_DESK or ADMIN roles allowed (Phase-1)
   */
  createPreferredTiming: PreferredTimingSlot;
  createReceipt: Receipt;
  /** Create a new role */
  createRole: Role;
  createRule: Rule;
  /** Create a service */
  createService: Service;
  /** Persist a long URL and return a short redirect URL under /r/:code. */
  createShortLink: ShortLink;
  /** Create a new staff */
  createStaff: User;
  /** Create token definition */
  createToken: Token;
  /** Create token advance for a patient (used when invoice is paid) */
  createTokenAdvance: TokenAdvanceResult;
  deleteAdvance: Advance;
  /** Delete an appointment */
  deleteAppointment: Appointment;
  deleteAutomationRule: Scalars['Boolean']['output'];
  /** Delete an availability event. */
  deleteAvailabilityEvent: Scalars['Boolean']['output'];
  /** Delete a center */
  deleteCenter: Center;
  /** Delete an event (soft delete or remove permanently). */
  deleteEvent: Scalars['Boolean']['output'];
  /** Delete a file by id */
  deleteFile: Scalars['Boolean']['output'];
  /** Delete a goal from a goal set */
  deleteGoal: GoalSet;
  /** Delete a goal set permanently */
  deleteGoalSet: GoalSet;
  deleteInvoice: Invoice;
  /** Delete a match record */
  deleteMatch: Scalars['Boolean']['output'];
  /** Delete a message template */
  deleteMessageTemplate: MessageTemplate;
  deleteObjectiveAssessmentRecord: Scalars['Boolean']['output'];
  /** Delete an ObjectiveCollection entry */
  deleteObjectiveCollectionEntry: Scalars['Boolean']['output'];
  /** Delete an organization */
  deleteOrganization: Organization;
  /** Delete a package */
  deletePackage: Package;
  /** Delete a patient form */
  deletePatientForm: PatientForm;
  /** Delete a preferred timing slot (soft delete) */
  deletePreferredTiming: Scalars['Boolean']['output'];
  /** Discard this browser's draft for a report. */
  deleteReportDraft: Scalars['Boolean']['output'];
  /** Delete a role */
  deleteRole: Role;
  deleteRule: Scalars['Boolean']['output'];
  /** Delete a service */
  deleteService: Service;
  /** Delete token definition */
  deleteToken: Token;
  /** delete a user by id */
  deleteUser: Scalars['Boolean']['output'];
  /** Deregister a device token on logout. */
  deregisterDeviceToken: Scalars['Boolean']['output'];
  /** Duplicate entire goalset with all goals */
  duplicateGoalSet: GoalSet;
  /** End the open app session and store sessionTime (login → close duration in ms). */
  endAppSession?: Maybe<DeviceToken>;
  exportAdvancesAsPDF: ExportAdvancesAsPdfResponse;
  exportInvoicesAsPDF: ExportInvoicesAsPdfResponse;
  /** Export VALD data as PDF */
  exportValdDataAsPDF: ExportValdDataAsPdfResponse;
  /**
   * Admin-only. Extends (or shortens) one or more PACKAGE advances' validTill —
   * the audited, app-mediated replacement for a direct database edit. Accepts
   * an array so a single-advance fix and a bulk correction use the same
   * mutation; one failing item does not block the others. Each extension is
   * automatically reconciled against the package-expiry reminder tier state
   * (no WhatsApp message is sent for the extension itself — see
   * ~/modules/package/expiry-reminder/tier-reconciler.ts).
   */
  extendPackageValidity: Array<ExtendPackageValidityResult>;
  /**
   * Generate a shareable consent link for a patient (staff use only).
   * Returns a URL: consent.stance.health/[patientId]
   */
  generateConsentLink: Scalars['String']['output'];
  generateCouponCodes: Array<CouponCode>;
  generateOnboardingLink: OnboardingLink;
  /** Generate a shareable link with UTM parameters for a referral code */
  generateShareLink: ShareLink;
  /** Get a list of available slots for a given host. */
  getAvailableSlots: Array<Maybe<TimeSlot>>;
  handleRazorpayWebhook: WebhookResponse;
  importCouponCodes: ImportCouponCodesResult;
  /**
   * Auto-send OTP to the patient's email on page load. Returns masked email + token.
   * Public — no auth needed.
   */
  initiateConsentOTP: ConsentOtpChallenge;
  /**
   * Step 1: Persist a PosTransaction record in the DB (status=INITIATED),
   * then call the Ezetap Start Pay API to push the request to the POS device.
   * Returns immediately — the frontend should poll checkPosTransactionStatus.
   */
  initiatePosTransaction: PosTransaction;
  /** Remove all controls of a given type for a patient. Admin only. */
  liftAllPatientControlsOfType: Array<PatientControl>;
  /** Remove a specific control entry by its _id. Admin only. */
  liftPatientControl: Array<PatientControl>;
  /** Lock a slot to prevent concurrent booking */
  lockSlot: SlotLock;
  /**
   * Admin-only: record that the audit log was exported (the export is itself
   * audited as an EXPORT event — PRD §8.6 / decision D5). The client performs the
   * actual CSV/PDF download; this records who/when/how-many.
   */
  logAuditLogExport: Scalars['Boolean']['output'];
  login: AuthenticatedSession;
  /**
   * Exchange a post-verify token (issued by verifyEmailOTPForRegistration) plus the
   * newly-created user's ID for an AuthenticatedSession. Lets the app sign a brand-new
   * user in immediately after createPatient, without re-prompting them for an OTP.
   */
  loginAfterRegistration: AuthenticatedSession;
  logout: Session;
  /** Mark all notifications as read for the authenticated patient. */
  markAllNotificationsAsRead: Scalars['Boolean']['output'];
  /** Mark a single notification as read. */
  markNotificationAsRead: Scalars['Boolean']['output'];
  markSupportChatRead: Scalars['Boolean']['output'];
  /**
   * Mark a single inbound message as read by advancing lastOpenedAt to that
   * message's receivedAt (watermark never moves backwards).
   */
  markWhatsAppInboundMessageRead: Scalars['Boolean']['output'];
  /**
   * Read all — set lastOpenedAt = now for the current user (staff or consultant).
   * Clears the inbound unread badge.
   */
  markWhatsAppMessagesOpened: Scalars['Boolean']['output'];
  /**
   * Pause an active package advance. Calculates remaining days and stores
   * a pause record. The advance must contain a PACKAGE item that has not
   * yet expired.
   */
  pauseAdvance: PauseHistory;
  pauseCampaign: Campaign;
  pong: Ping;
  publishCampaign: Campaign;
  /** Admin: publish a new or updated policy clause. */
  publishPolicy: Policy;
  /** Re-activate a deactivated user account (sets target user isActive: true). */
  reactivateAccount: User;
  /**
   * Record that a patient has accepted all currently active policies.
   * Called at the end of the onboarding consent screen.
   */
  recordConsent: ConsentRecord;
  /** Investigate / repair: record a note and flag for finance. No financial change. */
  recordReconciliationNote: ReconciliationActionResult;
  refreshAllAlerts: RefreshResult;
  refreshPatientAlerts?: Maybe<PatientAlert>;
  /**
   * Refresh the local Razorpay cache. Without a range: only payments Razorpay
   * created since the newest one already cached (the scheduler re-syncs today
   * and yesterday every 3 hours). With a range: re-syncs those whole IST
   * days (backfill).
   */
  refreshRazorpayPayments: RazorpayPaymentSyncResult;
  refreshToken: Scalars['String']['output'];
  /** Register or update a device FCM token for the authenticated patient. */
  registerDeviceToken: DeviceToken;
  /** Reject an account deletion request. */
  rejectAccountDeletionRequest: AccountDeletionRequest;
  /** Releases a held reservation. The count goes back; the history stays. */
  removeCoupon?: Maybe<CouponUsage>;
  /** Submit an account deletion request for the authenticated user. */
  requestAccountDeletion: AccountDeletionRequest;
  /** Re-send an unpaid link over Razorpay's email or SMS. */
  resendPaymentLink: Scalars['Boolean']['output'];
  /** Reset a user's password (sends OTP and resets password) */
  resetPassword: Scalars['Boolean']['output'];
  /**
   * Complete a "forgot password" flow: verify the OTP issued by
   * sendPasswordResetOTP and set a new password. Does NOT sign the user in.
   */
  resetPasswordWithOTP: Scalars['Boolean']['output'];
  resolveAlert?: Maybe<PatientAlert>;
  /** Resolve a capture with no billing record: create an advance from it, or keep it unresolved. */
  resolveUnmatchedCapture: ReconciliationActionResult;
  /**
   * Resume a paused advance. This marks the pause as ended but does NOT
   * restore validity on the original advance. The remaining days are still
   * available as carryover for the next package purchase.
   */
  resumeAdvance: PauseHistory;
  resumeCampaign: Campaign;
  /** Log out from all sessions except the current one */
  revokeAllOtherSessions: Scalars['Int']['output'];
  /** Log out from a specific session */
  revokeSession: Scalars['Boolean']['output'];
  /** (Re)computes reconciliation cases for the range. Read-only toward invoices and payments; safe to repeat. */
  runReconciliationScan: ReconciliationScanResult;
  sendAppointmentEmail: EmailResponse;
  sendConsultantMeetInvite: EmailResponse;
  /** Send OTP to the given Email and Returns an OtpChallenge as Response */
  sendEmailOTP: OtpChallenge;
  /** Send OTP to new email for email change (doesn't require user to exist with that email) */
  sendEmailOTPForEmailChange: OtpChallenge;
  /** Send OTP to email for new user registration (doesn't require user to exist) */
  sendEmailOTPForRegistration: OtpChallenge;
  /**
   * Send an intake_form_reminder WhatsApp message to the patient via Interakt API.
   * Returns true if the message was sent successfully.
   */
  sendIntakeFormReminder: Scalars['Boolean']['output'];
  /** Send OTP to the given Phone Number and Returns an OtpChallenge as Response */
  sendOTP: OtpChallenge;
  /**
   * Begin a "forgot password" flow. `identifier` is the account's email or phone.
   * The OTP is sent to the account's email, falling back to its phone (SMS) when
   * the account has no email on file. Returns a PasswordResetChallenge.
   */
  sendPasswordResetOTP: PasswordResetChallenge;
  /**
   * Begin a "forgot password" flow for the currently authenticated user. The
   * account is resolved from the session, not from a client-supplied identifier,
   * so it keeps working even if the user's email was just removed and only a
   * phone remains. The OTP is sent to the account's email, falling back to its
   * phone (SMS). Used by the in-app Settings → Password flow.
   */
  sendPasswordResetOTPForCurrentUser: PasswordResetChallenge;
  sendPatientSupportMessage: Scalars['Boolean']['output'];
  /**
   * Send a plan_validity_ending WhatsApp message to the patient via Interakt API.
   * Notifies the patient that their package is about to expire.
   * Returns true if the message was sent successfully.
   */
  sendPlanValidityReminder: Scalars['Boolean']['output'];
  sendSupportChatReply: Scalars['Boolean']['output'];
  setCampaignActive: Campaign;
  setCouponCodeActive: CouponCode;
  setCouponCodeStatus: CouponCode;
  /** Make this the organization's app Refer-a-Friend program (unsets any other), or unset it. */
  setDefaultReferralCampaign: Campaign;
  setSupportChatConversationStatus: Scalars['Boolean']['output'];
  /** Mark the start of an app session on an existing device token (sets loginTime). */
  startAppSession?: Maybe<DeviceToken>;
  submitUserFeedback: EmailResponse;
  toggleAutomationRule: AutomationRule;
  toggleRule: Rule;
  /**
   * Manually trigger the first-session CSAT WhatsApp flow for a patient.
   * Sends the first_session_feedback_form template. Returns true if the send
   * was attempted (does NOT guarantee delivery — Interakt is async).
   */
  triggerCsatSurvey: Scalars['Boolean']['output'];
  /**
   * Convenience for the patient profile page, which has no appointment context
   * handy: resolves the patient's most recent FOLLOW_UP + PAID appointment and
   * sends the NPS request for it. Fails if no eligible appointment exists.
   */
  triggerLatestNpsScoreRequest: Scalars['Boolean']['output'];
  /**
   * Manually trigger the NPS score request (nps_test_12_nov) for a FOLLOW_UP
   * appointment. Resolves the appointment's own center to push
   * google_review_link, and records the logged-in user as triggeredBy.
   * Returns true if the send was attempted (does NOT guarantee delivery).
   */
  triggerNpsScoreRequest: Scalars['Boolean']['output'];
  triggerPaymentReconciliation: ReconciliationResponse;
  /** Unlock a slot */
  unlockSlot: Scalars['Boolean']['output'];
  updateAdvance: Advance;
  updateAgentReport: AgentReport;
  /** Update an appointment */
  updateAppointment: Appointment;
  updateAutomationRule: AutomationRule;
  /** Update an availability event. */
  updateAvailabilityEvent: AvailabilityEvent;
  updateCampaign: Campaign;
  /** Update a center */
  updateCenter: Center;
  updateConsultant: User;
  /** Update an existing External user (Admin only). */
  updateExternalUser: User;
  /** Update a file by id */
  updateFile: File;
  /** update a goal-set */
  updateGoalSet: GoalSet;
  updateInvoice: Invoice;
  /** Update a message template */
  updateMessageTemplate: MessageTemplate;
  /** Update notification status (e.g., SENT -> ACCEPTED/DECLINED) */
  updateNotificationStatus: WaitlistNotificationLog;
  updateObjectiveAssessmentRecord?: Maybe<ObjectiveAssessmentRecord>;
  /** Update an ObjectiveCollection entry */
  updateObjectiveCollectionEntry?: Maybe<ObjectiveCollectionEntry>;
  updateOrder: Order;
  /** Update an organization */
  updateOrganization: Organization;
  /** Update a package */
  updatePackage: Package;
  /** Update a user's password (requires current password) */
  updatePassword: Scalars['Boolean']['output'];
  /** Update an existing patient */
  updatePatient: User;
  /** Update an existing patient form */
  updatePatientForm: PatientForm;
  updatePatientRecommendations: User;
  /** Turn automated WhatsApp on or off for a patient. Admin only. */
  updatePatientSendMessage: User;
  /** Update an existing preferred timing slot */
  updatePreferredTiming: PreferredTimingSlot;
  /** Update records of a report */
  updateRecords: AddRecordsResult;
  /** Update isAssessment flag on a report */
  updateReportIsAssessment: Report;
  /** Update a role */
  updateRole: Role;
  /** Update actions for a specific role+resource */
  updateRolePermission: RolePermission;
  updateRule: Rule;
  /** Update a service */
  updateService: Service;
  /** Update staff */
  updateStaff: User;
  /**
   * Toggle whether a role can edit patients whose current status is `status`.
   * Only ADMIN users can call this. ADMIN role itself cannot be modified.
   */
  updateStatusEditPermission: StatusEditPermission;
  /** Update token definition */
  updateToken: Token;
  /**
   * Create a new package advance for a larger package, move unused balances,
   * and credit the session-price gap on sessions already used.
   */
  upgradeAdvancePackage: Advance;
  uploadFile: File;
  /** Create or update a match record */
  upsertMatch: Match;
  /** Create or update this browser's draft for a report. */
  upsertReportDraft: ReportDraft;
  /** Verify the consent OTP without requiring the frontend to know the real email. */
  verifyConsentOTP: Scalars['Boolean']['output'];
  verifyEmailOTP: AuthenticatedSession;
  /** Verify OTP and update email (validates OTP and updates user's email in database) */
  verifyEmailOTPAndUpdateEmail: AuthenticatedSession;
  /**
   * Verify OTP for new user registration (doesn't require user to exist, just validates OTP).
   * Returns a short-lived postVerifyToken the client uses with loginAfterRegistration
   * once the patient record has been created.
   */
  verifyEmailOTPForRegistration: RegistrationOtpVerification;
  verifyOTP: AuthenticatedSession;
  verifyPayment: WebhookResponse;
  /**
   * Waive a cancellation-fee invoice. Allowed only for CENTER_HEAD and ADMIN roles.
   * Records a permanent audit trail with who waived, when, and why.
   * Does NOT change the appointment status.
   */
  waiveInvoice: Invoice;
};


export type MutationAddConsentEmailArgs = {
  email: Scalars['String']['input'];
  patientId: Scalars['ObjectID']['input'];
};


export type MutationAddDocumentRecordArgs = {
  input?: InputMaybe<Array<DocumentRecordInput>>;
};


export type MutationAddObjectiveAssessmentRecordArgs = {
  input: ObjectiveAssessmentInput;
};


export type MutationAddPatientToOrganizationArgs = {
  centerIds: Array<Scalars['ObjectID']['input']>;
  organizationId: Scalars['ObjectID']['input'];
  patientId: Scalars['ObjectID']['input'];
};


export type MutationAddPlanRecordArgs = {
  input: PlanRecordInput;
};


export type MutationAddProvisionalRecordArgs = {
  input: ProvisionalInput;
};


export type MutationAddRpeRecordArgs = {
  input: RpeInput;
};


export type MutationAddRecommendationRecordArgs = {
  input?: InputMaybe<Array<RecommendationRecordInput>>;
};


export type MutationAddRecordsArgs = {
  input: RecordsInput;
  reportId: Scalars['ObjectID']['input'];
};


export type MutationAddSubjectiveRecordArgs = {
  input: SubjectiveInput;
};


export type MutationApplyCouponArgs = {
  input: ApplyCouponInput;
};


export type MutationApplyPatientControlArgs = {
  input: ApplyPatientControlInput;
};


export type MutationApproveAccountDeletionRequestArgs = {
  requestId: Scalars['ObjectID']['input'];
};


export type MutationApproveReconciliationMatchArgs = {
  input: ApproveReconciliationMatchInput;
};


export type MutationArchiveCampaignArgs = {
  id: Scalars['ObjectID']['input'];
};


export type MutationAssignCouponCodeArgs = {
  input: AssignCouponCodeInput;
};


export type MutationAssignPermissionsArgs = {
  input: AssignPermissionInput;
};


export type MutationAssignRoleArgs = {
  input: AssignUserRoleInput;
};


export type MutationAttachReconciliationCaptureArgs = {
  input: AttachReconciliationCaptureInput;
};


export type MutationCancelPaymentLinkArgs = {
  paymentLinkId: Scalars['ObjectID']['input'];
};


export type MutationCancelPosTransactionArgs = {
  posTransactionId: Scalars['ObjectID']['input'];
};


export type MutationCheckPosTransactionStatusArgs = {
  posTransactionId: Scalars['ObjectID']['input'];
};


export type MutationCreateAdvanceArgs = {
  input: CreateAdvanceInput;
};


export type MutationCreateAdvancePaymentLinkArgs = {
  input: CreateAdvancePaymentLinkInput;
};


export type MutationCreateAgentHandoffArgs = {
  appointmentId: Scalars['ObjectID']['input'];
  patientId: Scalars['ObjectID']['input'];
};


export type MutationCreateAgentReportArgs = {
  input: CreateAgentReportInput;
};


export type MutationCreateApiKeyArgs = {
  input: CreateApiKeyInput;
};


export type MutationCreateAppointmentArgs = {
  input: CreateAppointmentInput;
};


export type MutationCreateAppointmentWithPackageArgs = {
  input: CreateAppointmentWithPackageInput;
};


export type MutationCreateAutomationRuleArgs = {
  input: CreateAutomationRuleInput;
};


export type MutationCreateAvailabilityEventArgs = {
  availability: CreateAvailabilityEventInput;
  event: CreateEventInput;
};


export type MutationCreateCampaignArgs = {
  input: CreateCampaignInput;
};


export type MutationCreateCenterArgs = {
  input: CreateCenterInput;
};


export type MutationCreateConsultantArgs = {
  input: CreateConsultantInput;
};


export type MutationCreateCreditArgs = {
  input: CreateCreditInput;
};


export type MutationCreateExternalUserArgs = {
  input: CreateExternalUserInput;
};


export type MutationCreateGoalSetArgs = {
  input: CreateGoalSetInput;
};


export type MutationCreateGoalSetFromAssessmentArgs = {
  input: CreateGoalSetFromAssessmentInput;
};


export type MutationCreateGoalsArgs = {
  goalSetId: Scalars['ObjectID']['input'];
  input: Array<CreateGoalsInput>;
};


export type MutationCreateInvoiceArgs = {
  input: CreateInvoiceInput;
};


export type MutationCreateInvoicePaymentLinkArgs = {
  input: CreateInvoicePaymentLinkInput;
};


export type MutationCreateLedgerArgs = {
  input: CreateLedgerInput;
};


export type MutationCreateMessageTemplateArgs = {
  input: CreateMessageTemplateInput;
};


export type MutationCreateMultiBookingArgs = {
  input: CreateMultiBookingInput;
};


export type MutationCreateObjectiveCollectionEntryArgs = {
  input: ObjectiveCollectionEntryInput;
};


export type MutationCreateOrderArgs = {
  input: CreateOrderInput;
};


export type MutationCreateOrganizationArgs = {
  input: CreateOrganizationInput;
};


export type MutationCreatePackageArgs = {
  input: CreatePackageInput;
};


export type MutationCreatePatientArgs = {
  input: CreatePatientInput;
};


export type MutationCreatePatientFormArgs = {
  input: CreatePatientFormInput;
};


export type MutationCreatePaymentArgs = {
  input: CreatePaymentInput;
};


export type MutationCreatePreferredTimingArgs = {
  input: CreatePreferredTimingInput;
  organizationId: Scalars['ObjectID']['input'];
  userId: Scalars['ObjectID']['input'];
};


export type MutationCreateReceiptArgs = {
  input: CreateReceiptInput;
};


export type MutationCreateRoleArgs = {
  input: CreateRoleInput;
};


export type MutationCreateRuleArgs = {
  input: CreateRuleInput;
};


export type MutationCreateServiceArgs = {
  input: CreateServiceInput;
};


export type MutationCreateShortLinkArgs = {
  input: CreateShortLinkInput;
};


export type MutationCreateStaffArgs = {
  input: CreateStaffInput;
};


export type MutationCreateTokenArgs = {
  input: CreateTokenInput;
};


export type MutationCreateTokenAdvanceArgs = {
  input: CreateTokenAdvanceInput;
};


export type MutationDeleteAdvanceArgs = {
  id: Scalars['ObjectID']['input'];
};


export type MutationDeleteAppointmentArgs = {
  id: Scalars['ObjectID']['input'];
};


export type MutationDeleteAutomationRuleArgs = {
  id: Scalars['ObjectID']['input'];
};


export type MutationDeleteAvailabilityEventArgs = {
  id: Scalars['ObjectID']['input'];
};


export type MutationDeleteCenterArgs = {
  id: Scalars['ObjectID']['input'];
};


export type MutationDeleteEventArgs = {
  id: Scalars['ObjectID']['input'];
};


export type MutationDeleteFileArgs = {
  id: Scalars['ObjectID']['input'];
};


export type MutationDeleteGoalArgs = {
  goalId: Scalars['ObjectID']['input'];
  goalSetId: Scalars['ObjectID']['input'];
};


export type MutationDeleteGoalSetArgs = {
  goalSetId: Scalars['ObjectID']['input'];
};


export type MutationDeleteInvoiceArgs = {
  id: Scalars['ObjectID']['input'];
};


export type MutationDeleteMatchArgs = {
  id: Scalars['ObjectID']['input'];
};


export type MutationDeleteMessageTemplateArgs = {
  id: Scalars['ObjectID']['input'];
};


export type MutationDeleteObjectiveAssessmentRecordArgs = {
  id: Scalars['ObjectID']['input'];
};


export type MutationDeleteObjectiveCollectionEntryArgs = {
  id: Scalars['ObjectID']['input'];
};


export type MutationDeleteOrganizationArgs = {
  id: Scalars['ObjectID']['input'];
};


export type MutationDeletePackageArgs = {
  id: Scalars['ObjectID']['input'];
};


export type MutationDeletePatientFormArgs = {
  id: Scalars['ObjectID']['input'];
};


export type MutationDeletePreferredTimingArgs = {
  id: Scalars['ObjectID']['input'];
};


export type MutationDeleteReportDraftArgs = {
  clientId: Scalars['String']['input'];
  reportId: Scalars['ObjectID']['input'];
};


export type MutationDeleteRoleArgs = {
  id: Scalars['ObjectID']['input'];
};


export type MutationDeleteRuleArgs = {
  seqNo: Scalars['String']['input'];
};


export type MutationDeleteServiceArgs = {
  id: Scalars['ObjectID']['input'];
};


export type MutationDeleteTokenArgs = {
  id: Scalars['ObjectID']['input'];
};


export type MutationDeleteUserArgs = {
  userId: Scalars['ObjectID']['input'];
};


export type MutationDeregisterDeviceTokenArgs = {
  deviceId: Scalars['String']['input'];
};


export type MutationDuplicateGoalSetArgs = {
  input: DuplicateGoalSetInput;
};


export type MutationEndAppSessionArgs = {
  input: EndAppSessionInput;
};


export type MutationExportAdvancesAsPdfArgs = {
  advanceIds: Array<Scalars['ObjectID']['input']>;
};


export type MutationExportInvoicesAsPdfArgs = {
  invoiceIds: Array<Scalars['ObjectID']['input']>;
};


export type MutationExportValdDataAsPdfArgs = {
  deviceType?: InputMaybe<Scalars['String']['input']>;
  matchId: Scalars['ObjectID']['input'];
};


export type MutationExtendPackageValidityArgs = {
  items: Array<ExtendPackageValidityItemInput>;
};


export type MutationGenerateConsentLinkArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type MutationGenerateCouponCodesArgs = {
  input: GenerateCouponCodesInput;
};


export type MutationGenerateOnboardingLinkArgs = {
  input: GenerateOnboardingLinkInput;
};


export type MutationGenerateShareLinkArgs = {
  input: GenerateShareLinkInput;
};


export type MutationGetAvailableSlotsArgs = {
  input: GetAvailableSlotsInput;
};


export type MutationHandleRazorpayWebhookArgs = {
  payload: Scalars['JSON']['input'];
  signature: Scalars['String']['input'];
};


export type MutationImportCouponCodesArgs = {
  input: ImportCouponCodesInput;
};


export type MutationInitiateConsentOtpArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type MutationInitiatePosTransactionArgs = {
  input: InitiatePosTransactionInput;
};


export type MutationLiftAllPatientControlsOfTypeArgs = {
  input: LiftAllControlsOfTypeInput;
};


export type MutationLiftPatientControlArgs = {
  input: LiftPatientControlInput;
};


export type MutationLockSlotArgs = {
  center: Scalars['ObjectID']['input'];
  slotEnd: Scalars['Timestamp']['input'];
  slotStart: Scalars['Timestamp']['input'];
};


export type MutationLogAuditLogExportArgs = {
  format: Scalars['String']['input'];
  rowCount: Scalars['Int']['input'];
};


export type MutationLoginArgs = {
  input: LoginInput;
};


export type MutationLoginAfterRegistrationArgs = {
  input: LoginAfterRegistrationInput;
};


export type MutationMarkNotificationAsReadArgs = {
  id: Scalars['ObjectID']['input'];
};


export type MutationMarkSupportChatReadArgs = {
  conversationId: Scalars['String']['input'];
};


export type MutationMarkWhatsAppInboundMessageReadArgs = {
  inboundMessageId: Scalars['ObjectID']['input'];
  patientId: Scalars['ObjectID']['input'];
};


export type MutationMarkWhatsAppMessagesOpenedArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type MutationPauseAdvanceArgs = {
  input: PauseAdvanceInput;
};


export type MutationPauseCampaignArgs = {
  id: Scalars['ObjectID']['input'];
};


export type MutationPongArgs = {
  input: PongInput;
};


export type MutationPublishCampaignArgs = {
  id: Scalars['ObjectID']['input'];
};


export type MutationPublishPolicyArgs = {
  input: PublishPolicyInput;
};


export type MutationReactivateAccountArgs = {
  requestId?: InputMaybe<Scalars['ObjectID']['input']>;
  userId: Scalars['ObjectID']['input'];
};


export type MutationRecordConsentArgs = {
  input: RecordConsentInput;
};


export type MutationRecordReconciliationNoteArgs = {
  input: RecordReconciliationNoteInput;
};


export type MutationRefreshPatientAlertsArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type MutationRefreshRazorpayPaymentsArgs = {
  fromDate?: InputMaybe<Scalars['Timestamp']['input']>;
  toDate?: InputMaybe<Scalars['Timestamp']['input']>;
};


export type MutationRefreshTokenArgs = {
  token: Scalars['String']['input'];
};


export type MutationRegisterDeviceTokenArgs = {
  input: RegisterDeviceTokenInput;
};


export type MutationRejectAccountDeletionRequestArgs = {
  reason?: InputMaybe<Scalars['String']['input']>;
  requestId: Scalars['ObjectID']['input'];
};


export type MutationRemoveCouponArgs = {
  usageId: Scalars['ObjectID']['input'];
};


export type MutationRequestAccountDeletionArgs = {
  reason?: InputMaybe<Scalars['String']['input']>;
};


export type MutationResendPaymentLinkArgs = {
  medium: Scalars['String']['input'];
  paymentLinkId: Scalars['ObjectID']['input'];
};


export type MutationResetPasswordArgs = {
  input: ResetPasswordInput;
};


export type MutationResetPasswordWithOtpArgs = {
  input: ResetPasswordWithOtpInput;
};


export type MutationResolveAlertArgs = {
  patientId: Scalars['ObjectID']['input'];
  ruleSeqNo: Scalars['String']['input'];
};


export type MutationResolveUnmatchedCaptureArgs = {
  input: ResolveUnmatchedCaptureInput;
};


export type MutationResumeAdvanceArgs = {
  pauseId: Scalars['ObjectID']['input'];
};


export type MutationResumeCampaignArgs = {
  id: Scalars['ObjectID']['input'];
};


export type MutationRevokeSessionArgs = {
  sessionId: Scalars['ObjectID']['input'];
};


export type MutationRunReconciliationScanArgs = {
  fromDate: Scalars['Timestamp']['input'];
  toDate: Scalars['Timestamp']['input'];
};


export type MutationSendAppointmentEmailArgs = {
  input: SendAppointmentEmailInput;
};


export type MutationSendConsultantMeetInviteArgs = {
  input: SendConsultantMeetInviteInput;
};


export type MutationSendEmailOtpArgs = {
  email: Scalars['String']['input'];
};


export type MutationSendEmailOtpForEmailChangeArgs = {
  email: Scalars['String']['input'];
};


export type MutationSendEmailOtpForRegistrationArgs = {
  email: Scalars['String']['input'];
};


export type MutationSendIntakeFormReminderArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type MutationSendOtpArgs = {
  phone: Scalars['String']['input'];
};


export type MutationSendPasswordResetOtpArgs = {
  identifier: Scalars['String']['input'];
};


export type MutationSendPatientSupportMessageArgs = {
  content: Scalars['String']['input'];
  conversationId: Scalars['String']['input'];
};


export type MutationSendPlanValidityReminderArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type MutationSendSupportChatReplyArgs = {
  content: Scalars['String']['input'];
  conversationId: Scalars['String']['input'];
};


export type MutationSetCampaignActiveArgs = {
  id: Scalars['ObjectID']['input'];
  isActive: Scalars['Boolean']['input'];
};


export type MutationSetCouponCodeActiveArgs = {
  id: Scalars['ObjectID']['input'];
  isActive: Scalars['Boolean']['input'];
};


export type MutationSetCouponCodeStatusArgs = {
  id: Scalars['ObjectID']['input'];
  status: CodeStatus;
};


export type MutationSetDefaultReferralCampaignArgs = {
  id: Scalars['ObjectID']['input'];
  isDefault: Scalars['Boolean']['input'];
};


export type MutationSetSupportChatConversationStatusArgs = {
  conversationId: Scalars['String']['input'];
  status: Scalars['String']['input'];
};


export type MutationStartAppSessionArgs = {
  deviceId: Scalars['String']['input'];
};


export type MutationSubmitUserFeedbackArgs = {
  input: SubmitUserFeedbackInput;
};


export type MutationToggleAutomationRuleArgs = {
  id: Scalars['ObjectID']['input'];
};


export type MutationToggleRuleArgs = {
  seqNo: Scalars['String']['input'];
};


export type MutationTriggerCsatSurveyArgs = {
  appointmentId?: InputMaybe<Scalars['ObjectID']['input']>;
  patientId: Scalars['ObjectID']['input'];
};


export type MutationTriggerLatestNpsScoreRequestArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type MutationTriggerNpsScoreRequestArgs = {
  appointmentId: Scalars['ObjectID']['input'];
  patientId: Scalars['ObjectID']['input'];
};


export type MutationUnlockSlotArgs = {
  lockId: Scalars['ObjectID']['input'];
};


export type MutationUpdateAdvanceArgs = {
  id: Scalars['ObjectID']['input'];
  input: UpdateAdvanceInput;
};


export type MutationUpdateAgentReportArgs = {
  appointmentId: Scalars['ObjectID']['input'];
  input: UpdateAgentReportInput;
};


export type MutationUpdateAppointmentArgs = {
  id: Scalars['ObjectID']['input'];
  input: UpdateAppointmentInput;
};


export type MutationUpdateAutomationRuleArgs = {
  id: Scalars['ObjectID']['input'];
  input: UpdateAutomationRuleInput;
};


export type MutationUpdateAvailabilityEventArgs = {
  availability?: InputMaybe<UpdateAvailabilityEventInput>;
  event?: InputMaybe<UpdateEventInput>;
  id: Scalars['ObjectID']['input'];
};


export type MutationUpdateCampaignArgs = {
  id: Scalars['ObjectID']['input'];
  input: UpdateCampaignInput;
};


export type MutationUpdateCenterArgs = {
  id: Scalars['ObjectID']['input'];
  input: UpdateCenterInput;
};


export type MutationUpdateConsultantArgs = {
  id: Scalars['ObjectID']['input'];
  input: UpdateConsultantInput;
};


export type MutationUpdateExternalUserArgs = {
  id: Scalars['ObjectID']['input'];
  input: UpdateExternalUserInput;
};


export type MutationUpdateFileArgs = {
  id: Scalars['ObjectID']['input'];
  input: FileUpdateInput;
};


export type MutationUpdateGoalSetArgs = {
  goalSetId: Scalars['ObjectID']['input'];
  input: UpdateGoalSetInput;
};


export type MutationUpdateInvoiceArgs = {
  id: Scalars['ObjectID']['input'];
  input: UpdateInvoiceInput;
};


export type MutationUpdateMessageTemplateArgs = {
  id: Scalars['ObjectID']['input'];
  input: UpdateMessageTemplateInput;
};


export type MutationUpdateNotificationStatusArgs = {
  notes?: InputMaybe<Scalars['String']['input']>;
  notificationId: Scalars['ObjectID']['input'];
  status: NotificationStatus;
};


export type MutationUpdateObjectiveAssessmentRecordArgs = {
  id: Scalars['ObjectID']['input'];
  input: ObjectiveAssessmentInput;
};


export type MutationUpdateObjectiveCollectionEntryArgs = {
  id: Scalars['ObjectID']['input'];
  input: ObjectiveCollectionEntryInput;
};


export type MutationUpdateOrderArgs = {
  orderId: Scalars['ObjectID']['input'];
};


export type MutationUpdateOrganizationArgs = {
  id: Scalars['ObjectID']['input'];
  input: UpdateOrganizationInput;
};


export type MutationUpdatePackageArgs = {
  id: Scalars['ObjectID']['input'];
  input: UpdatePackageInput;
};


export type MutationUpdatePasswordArgs = {
  input: UpdatePasswordInput;
};


export type MutationUpdatePatientArgs = {
  id: Scalars['ObjectID']['input'];
  input: UpdatePatient;
};


export type MutationUpdatePatientFormArgs = {
  id: Scalars['ObjectID']['input'];
  input: UpdatePatientFormInput;
};


export type MutationUpdatePatientRecommendationsArgs = {
  items: Array<RecommendationRecordInput2>;
  patientId: Scalars['ObjectID']['input'];
};


export type MutationUpdatePatientSendMessageArgs = {
  patientId: Scalars['ObjectID']['input'];
  sendMessage: Scalars['Boolean']['input'];
};


export type MutationUpdatePreferredTimingArgs = {
  id: Scalars['ObjectID']['input'];
  input: UpdatePreferredTimingInput;
};


export type MutationUpdateRecordsArgs = {
  input: RecordsInput;
  reportId: Scalars['ObjectID']['input'];
};


export type MutationUpdateReportIsAssessmentArgs = {
  isAssessment: Scalars['Boolean']['input'];
  reportId: Scalars['ObjectID']['input'];
};


export type MutationUpdateRoleArgs = {
  id: Scalars['ObjectID']['input'];
  input: UpdateRoleInput;
};


export type MutationUpdateRolePermissionArgs = {
  input: UpdateRolePermissionInput;
  resource: Resource;
  role: Scalars['String']['input'];
};


export type MutationUpdateRuleArgs = {
  input: UpdateRuleInput;
  seqNo: Scalars['String']['input'];
};


export type MutationUpdateServiceArgs = {
  id: Scalars['ObjectID']['input'];
  input: UpdateServiceInput;
};


export type MutationUpdateStaffArgs = {
  id: Scalars['ObjectID']['input'];
  input: UpdateStaffInput;
};


export type MutationUpdateStatusEditPermissionArgs = {
  canEdit: Scalars['Boolean']['input'];
  role: Scalars['String']['input'];
  status: PatientStatus;
};


export type MutationUpdateTokenArgs = {
  id: Scalars['ObjectID']['input'];
  input: UpdateTokenInput;
};


export type MutationUpgradeAdvancePackageArgs = {
  advanceId: Scalars['ObjectID']['input'];
  input: UpgradeAdvancePackageInput;
};


export type MutationUploadFileArgs = {
  input: FileUploadInput;
};


export type MutationUpsertMatchArgs = {
  input: UpsertMatchInput;
};


export type MutationUpsertReportDraftArgs = {
  clientId: Scalars['String']['input'];
  formSource?: InputMaybe<Scalars['String']['input']>;
  input: RecordsInput;
  patientId?: InputMaybe<Scalars['ObjectID']['input']>;
  reportId: Scalars['ObjectID']['input'];
};


export type MutationVerifyConsentOtpArgs = {
  otp: Scalars['String']['input'];
  otpToken: Scalars['String']['input'];
};


export type MutationVerifyEmailOtpArgs = {
  input: VerifyEmailOtpInput;
};


export type MutationVerifyEmailOtpAndUpdateEmailArgs = {
  input: VerifyEmailChangeInput;
};


export type MutationVerifyEmailOtpForRegistrationArgs = {
  input: VerifyEmailOtpInput;
};


export type MutationVerifyOtpArgs = {
  input: VerifyOtpInput;
};


export type MutationVerifyPaymentArgs = {
  orderId: Scalars['ObjectID']['input'];
  razorpayPaymentId: Scalars['String']['input'];
};


export type MutationWaiveInvoiceArgs = {
  id: Scalars['ObjectID']['input'];
  input: WaiveInvoiceInput;
};

export type NprsInput = {
  value?: InputMaybe<Scalars['Int']['input']>;
};

/** Numeric Pain Rating Scale (0 = no pain, 10 = worst pain). */
export type NprsRecord = {
  __typename?: 'NPRSRecord';
  value?: Maybe<Scalars['Int']['output']>;
};

export type NewSummary = {
  __typename?: 'NewSummary';
  _id: Scalars['ObjectID']['output'];
  clinicalMetadata?: Maybe<ClinicalMetadata>;
  createdAt?: Maybe<Scalars['Timestamp']['output']>;
  criticality?: Maybe<Criticality>;
  generatedDate?: Maybe<Scalars['String']['output']>;
  patient: User;
  patientName?: Maybe<Scalars['String']['output']>;
  sections?: Maybe<Scalars['JSON']['output']>;
  unverifiedReasons?: Maybe<Array<Scalars['String']['output']>>;
  updatedAt?: Maybe<Scalars['Timestamp']['output']>;
  verificationStatus?: Maybe<Scalars['String']['output']>;
};

export type NotificationFeedResponse = {
  __typename?: 'NotificationFeedResponse';
  notifications: Array<InAppNotification>;
  unreadCount: Scalars['Int']['output'];
};

export enum NotificationStatus {
  Accepted = 'ACCEPTED',
  Declined = 'DECLINED',
  Expired = 'EXPIRED',
  Pending = 'PENDING',
  Sent = 'SENT'
}

export type NpsRatingResult = {
  __typename?: 'NpsRatingResult';
  /**
   * Patient's lifetime weighted average across every genuine NPS reply they've
   * given (not just the latest one). Weighted average using bucket midpoints
   * (1-3 → 2, 4-6 → 5, 7-8 → 7.5, 9-10 → 9.5). Stored on the patient record,
   * kept fresh on every new reply — not recomputed on each read.
   */
  average?: Maybe<Scalars['Float']['output']>;
  /** Lower bound of range, as a number — for sort/filter/colour-coding only, not for display as "the score". */
  lowerBound: Scalars['Int']['output'];
  /**
   * The exact range the patient replied with, e.g. "1 - 3" or "9 - 10".
   * Not a single number — the template's reply options are ranges, not
   * individual scores, so this is shown as-is rather than collapsed into one.
   */
  range: Scalars['String']['output'];
  /** When the patient submitted their score */
  receivedAt: Scalars['Timestamp']['output'];
  /** How many genuine NPS replies this average is based on. */
  responseCount: Scalars['Int']['output'];
};

/**
 * Org-wide NPS average for one completed Monday-Sunday IST week, computed
 * from genuine score replies (see WhatsAppOutboundMessage.purpose
 * NPS_SCORE_REQUEST). Weighted average uses each reply range's midpoint
 * (1-3 → 2, 4-6 → 5, 7-8 → 7.5, 9-10 → 9.5).
 */
export type NpsWeeklySnapshot = {
  __typename?: 'NpsWeeklySnapshot';
  _id: Scalars['ObjectID']['output'];
  /** Weighted average, null when totalResponses is 0 */
  average?: Maybe<Scalars['Float']['output']>;
  /** Count of responses per bucket, e.g. { "1-3": 5, "4-6": 15, "7-8": 30, "9-10": 50 } */
  bucketCounts: Scalars['JSON']['output'];
  /** Patient id per bucket, one entry per response — e.g. { "1-3": ["..."], "9-10": ["...", "..."] }. Lets you trace who's behind a bucket count, not just the number. */
  bucketPatients: Scalars['JSON']['output'];
  computedAt: Scalars['Timestamp']['output'];
  totalResponses: Scalars['Int']['output'];
  weekEnd: Scalars['Timestamp']['output'];
  weekStart: Scalars['Timestamp']['output'];
};

export type ObjectiveAssessmentInput = {
  tests: Array<InputMaybe<ObjectiveTestInput>>;
};

export type ObjectiveAssessmentRecord = {
  __typename?: 'ObjectiveAssessmentRecord';
  tests?: Maybe<Array<Maybe<ObjectiveTest>>>;
};

export type ObjectiveCollectionEntry = {
  __typename?: 'ObjectiveCollectionEntry';
  _id: Scalars['ObjectID']['output'];
  calculationType?: Maybe<Scalars['String']['output']>;
  category?: Maybe<TestCategory>;
  createdAt?: Maybe<Scalars['Timestamp']['output']>;
  dataType?: Maybe<Scalars['String']['output']>;
  /** Only verified tests are offered in the Test Name dropdown. */
  isVerified?: Maybe<Scalars['Boolean']['output']>;
  normativeRangeMax?: Maybe<Scalars['Float']['output']>;
  normativeRangeMin?: Maybe<Scalars['Float']['output']>;
  testDetail?: Maybe<Scalars['String']['output']>;
  testName?: Maybe<Scalars['String']['output']>;
  textForNormativeData?: Maybe<Scalars['String']['output']>;
  unitName?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['Timestamp']['output']>;
};

export type ObjectiveCollectionEntryInput = {
  calculationType: Scalars['String']['input'];
  category?: InputMaybe<TestCategory>;
  dataType: Scalars['String']['input'];
  isVerified?: InputMaybe<Scalars['Boolean']['input']>;
  normativeRangeMax: Scalars['Float']['input'];
  normativeRangeMin: Scalars['Float']['input'];
  testDetail: Scalars['String']['input'];
  testName: Scalars['String']['input'];
  textForNormativeData: Scalars['String']['input'];
  unitName: Scalars['String']['input'];
};

export type ObjectiveGoalInput = {
  goalCategory: Scalars['String']['input'];
  goalName: Scalars['String']['input'];
  priority: Scalars['Int']['input'];
  targetDate: Scalars['Timestamp']['input'];
  unitName: Scalars['String']['input'];
  value: Scalars['Float']['input'];
};

export type ObjectiveGoalRecord = {
  __typename?: 'ObjectiveGoalRecord';
  goalCategory?: Maybe<Scalars['String']['output']>;
  goalName?: Maybe<Scalars['String']['output']>;
  targetDate?: Maybe<Scalars['Timestamp']['output']>;
  unitName?: Maybe<Scalars['String']['output']>;
  value?: Maybe<Scalars['Float']['output']>;
};

export type ObjectiveGoalRecordInput = {
  goalCategory?: InputMaybe<Scalars['String']['input']>;
  goalName?: InputMaybe<Scalars['String']['input']>;
  targetDate?: InputMaybe<Scalars['Timestamp']['input']>;
  unitName?: InputMaybe<Scalars['String']['input']>;
  value?: InputMaybe<Scalars['Float']['input']>;
};

export type ObjectiveTest = {
  __typename?: 'ObjectiveTest';
  calculationType?: Maybe<CalculationType>;
  category?: Maybe<TestCategory>;
  comments?: Maybe<Scalars['String']['output']>;
  dataType?: Maybe<Scalars['String']['output']>;
  exerciseId?: Maybe<Scalars['String']['output']>;
  left?: Maybe<Scalars['Float']['output']>;
  leftPositiveNegative?: Maybe<PositiveNegativeValue>;
  objectId?: Maybe<Scalars['ObjectID']['output']>;
  positiveNegative?: Maybe<PositiveNegativeValue>;
  right?: Maybe<Scalars['Float']['output']>;
  rightPositiveNegative?: Maybe<PositiveNegativeValue>;
  testDetail?: Maybe<Scalars['String']['output']>;
  testName?: Maybe<Scalars['String']['output']>;
  textForNormativeData?: Maybe<Scalars['String']['output']>;
  unitName?: Maybe<Scalars['String']['output']>;
  value?: Maybe<Scalars['Float']['output']>;
};

export type ObjectiveTestInput = {
  calculationType?: InputMaybe<CalculationType>;
  category?: InputMaybe<TestCategory>;
  comments?: InputMaybe<Scalars['String']['input']>;
  dataType?: InputMaybe<Scalars['String']['input']>;
  exerciseId?: InputMaybe<Scalars['String']['input']>;
  left?: InputMaybe<Scalars['Float']['input']>;
  leftPositiveNegative?: InputMaybe<PositiveNegativeValue>;
  objectId?: InputMaybe<Scalars['ObjectID']['input']>;
  positiveNegative?: InputMaybe<PositiveNegativeValue>;
  right?: InputMaybe<Scalars['Float']['input']>;
  rightPositiveNegative?: InputMaybe<PositiveNegativeValue>;
  testDetail?: InputMaybe<Scalars['String']['input']>;
  testName?: InputMaybe<Scalars['String']['input']>;
  textForNormativeData?: InputMaybe<Scalars['String']['input']>;
  unitName?: InputMaybe<Scalars['String']['input']>;
  value?: InputMaybe<Scalars['Float']['input']>;
};

export type OnboardingData = {
  __typename?: 'OnboardingData';
  centerId: Scalars['String']['output'];
  consultantId?: Maybe<Scalars['String']['output']>;
  isReturningUser: Scalars['Boolean']['output'];
  patient?: Maybe<User>;
  serviceId?: Maybe<Scalars['String']['output']>;
  slotEnd: Scalars['Timestamp']['output'];
  slotStart: Scalars['Timestamp']['output'];
};

export type OnboardingLink = {
  __typename?: 'OnboardingLink';
  url: Scalars['String']['output'];
};

export type Order = DataRow & {
  __typename?: 'Order';
  _id: Scalars['ObjectID']['output'];
  advance?: Maybe<Advance>;
  amount: Scalars['Float']['output'];
  center: Center;
  createdAt: Scalars['Timestamp']['output'];
  currency: Scalars['String']['output'];
  invoice?: Maybe<Invoice>;
  isActive: Scalars['Boolean']['output'];
  organization: Organization;
  package?: Maybe<Package>;
  patient: User;
  payment?: Maybe<Payment>;
  razorpayOrderId: Scalars['String']['output'];
  status: OrderStatus;
  type: PaymentType;
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

export enum OrderStatus {
  Attempted = 'ATTEMPTED',
  Created = 'CREATED',
  Paid = 'PAID'
}

export type Organization = DataRow & {
  __typename?: 'Organization';
  _id: Scalars['ObjectID']['output'];
  address: Address;
  brandName: Scalars['String']['output'];
  companyName: Scalars['String']['output'];
  createdAt: Scalars['Timestamp']['output'];
  gstNumber: Scalars['String']['output'];
  isActive: Scalars['Boolean']['output'];
  logo?: Maybe<Scalars['URL']['output']>;
  panNumber: Scalars['String']['output'];
  /** Ezetap merchant appKey — shared by all centres under this org. */
  posAppKey?: Maybe<Scalars['String']['output']>;
  /**
   * Demo vs Live Ezetap environment. Flip this when going production.
   * DEMO → https://demo.ezetap.com · LIVE → https://www.ezetap.com
   */
  posEnvironment?: Maybe<PosEnvironment>;
  /** Merchant's Ezetap orgCode — included in POS requests when set. */
  posOrgCode?: Maybe<Scalars['String']['output']>;
  /** Ezetap API User ID — shared by all centres under this org. NOT the terminal TID. */
  posUsername?: Maybe<Scalars['String']['output']>;
  socialLinks: Array<Scalars['URL']['output']>;
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

export type OrganizationAvailabilityInput = {
  designation?: InputMaybe<Scalars['String']['input']>;
  endDate: Scalars['Timestamp']['input'];
  organizationId: Scalars['ObjectID']['input'];
  /** When set, returns no slots if this patient is blocked from booking. */
  patientId?: InputMaybe<Scalars['ObjectID']['input']>;
  serviceDuration: Scalars['Int']['input'];
  startDate: Scalars['Timestamp']['input'];
};

/**
 * Returned by every send* OTP mutation. Carries the verification token plus
 * expiry metadata so the client can show a real countdown and disable input
 * once the OTP is no longer accepted by the server.
 */
export type OtpChallenge = {
  __typename?: 'OtpChallenge';
  /** Unix epoch (ms) at which the OTP becomes invalid server-side. */
  expiresAt: Scalars['Timestamp']['output'];
  /** Seconds from now until the OTP expires (mirror of expiresAt for convenience). */
  expiresIn: Scalars['Int']['output'];
  /** Opaque token to be passed back to the matching verify* mutation. */
  token: Scalars['String']['output'];
};

/** Channel an OTP was delivered over. */
export enum OtpChannel {
  Email = 'EMAIL',
  Sms = 'SMS'
}

export type OverlapInfo = {
  __typename?: 'OverlapInfo';
  conflictingDays?: Maybe<Array<Scalars['Timestamp']['output']>>;
  existingTiming: PreferredTimingSlot;
  existingTimingId: Scalars['ObjectID']['output'];
  overlapType: OverlapType;
};

export type OverlapResult = {
  __typename?: 'OverlapResult';
  hasOverlap: Scalars['Boolean']['output'];
  overlaps: Array<OverlapInfo>;
  suggestion?: Maybe<OverlapSuggestion>;
};

export enum OverlapSuggestion {
  ConvertToRecurring = 'CONVERT_TO_RECURRING',
  Merge = 'MERGE',
  Modify = 'MODIFY'
}

export enum OverlapType {
  Full = 'FULL',
  Partial = 'PARTIAL'
}

export type Package = DataRow & {
  __typename?: 'Package';
  _id: Scalars['ObjectID']['output'];
  centers: Array<Center>;
  createdAt: Scalars['Timestamp']['output'];
  description?: Maybe<Scalars['String']['output']>;
  externalName: Scalars['String']['output'];
  isActive: Scalars['Boolean']['output'];
  isMultiUser: Scalars['Boolean']['output'];
  /** When false, package stays usable for existing buyers but is hidden from new-sale pickers. Defaults to true when unset. */
  isPurchasable?: Maybe<Scalars['Boolean']['output']>;
  maxUsers?: Maybe<Scalars['Int']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  organization: Organization;
  price: Scalars['Float']['output'];
  seqNo: Scalars['String']['output'];
  services: Array<Service>;
  /** Number of sessions included in this package. Null = unlimited. */
  sessionCount?: Maybe<Scalars['Int']['output']>;
  /** Price per single session (price ÷ sessionCount). Null if sessionCount is not set. */
  sessionPrice?: Maybe<Scalars['Int']['output']>;
  updatedAt: Scalars['Timestamp']['output'];
  validity: Scalars['Int']['output'];
  version: Scalars['Int']['output'];
};

/**
 * One PackageLedger document per patient-advance pair.
 * Root fields show the current session state; history[] contains all transactions.
 */
export type PackageLedger = DataRow & {
  __typename?: 'PackageLedger';
  _id: Scalars['ObjectID']['output'];
  /** The PACKAGE advance that granted these sessions */
  advance: Advance;
  center: Center;
  createdAt: Scalars['Timestamp']['output'];
  /** Full transaction history (CREDIT / DEBIT / CANCEL), oldest first */
  history: Array<SessionHistoryEntry>;
  isActive: Scalars['Boolean']['output'];
  organization: Organization;
  /** The package definition */
  package: Package;
  /** Denormalized package name for display */
  packageName: Scalars['String']['output'];
  /** The patient these sessions belong to */
  patient: User;
  /** Whether this patient is the package owner or an associated user */
  patientRole: PackageLedgerPatientRole;
  seqNo: Scalars['String']['output'];
  /** Current remaining sessions */
  sessionBalance: Scalars['Int']['output'];
  /** Total sessions granted to this patient for this advance */
  sessions: Scalars['Int']['output'];
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

/** Role of the patient in a PackageLedger document. */
export enum PackageLedgerPatientRole {
  /** A patient associated to the advance by the owner */
  AssociatedUser = 'ASSOCIATED_USER',
  /** The patient who purchased the advance */
  PackageOwner = 'PACKAGE_OWNER'
}

export type PackageUpgradePerson = {
  __typename?: 'PackageUpgradePerson';
  patientId: Scalars['ObjectID']['output'];
  role: Scalars['String']['output'];
  rupeeBalance: Scalars['Float']['output'];
  rupeesMoved: Scalars['Float']['output'];
  sessionsGranted: Scalars['Int']['output'];
  sessionsLeft: Scalars['Int']['output'];
  sessionsOnNewAdvance: Scalars['Int']['output'];
  sessionsUsed: Scalars['Int']['output'];
};

export type PackageUpgradeQuote = {
  __typename?: 'PackageUpgradeQuote';
  allowed: Scalars['Boolean']['output'];
  amountDue: Scalars['Float']['output'];
  code?: Maybe<Scalars['String']['output']>;
  /** Cost of sessionsPending at the new session price. */
  idealBalance: Scalars['Float']['output'];
  message?: Maybe<Scalars['String']['output']>;
  newPackagePrice: Scalars['Float']['output'];
  newSessionCount: Scalars['Int']['output'];
  newSessionPrice: Scalars['Float']['output'];
  oldPackagePrice: Scalars['Float']['output'];
  oldSessionCount: Scalars['Int']['output'];
  oldSessionPrice: Scalars['Float']['output'];
  people: Array<PackageUpgradePerson>;
  rateCredit: Scalars['Float']['output'];
  /** Sessions that will be granted on the new advance. */
  sessionsPending: Scalars['Int']['output'];
  totalConsumed: Scalars['Int']['output'];
  transferredBalances: Scalars['Float']['output'];
};

export type PaginatedAdvances = {
  __typename?: 'PaginatedAdvances';
  data: Array<AdvanceWithBalance>;
  pagination: CursorPaginationInfo;
};

export type PaginatedEvents = {
  __typename?: 'PaginatedEvents';
  data: Array<Event>;
  pagination: EventPagination;
};

export type PaginatedInvoices = PaginatedResponse & {
  __typename?: 'PaginatedInvoices';
  data: Array<Invoice>;
  pagination: CursorPaginationInfo;
};

export type PaginatedPatientAdvanceSummaries = {
  __typename?: 'PaginatedPatientAdvanceSummaries';
  data: Array<PatientAdvanceSummary>;
  pagination: CursorPaginationInfo;
};

export type PaginatedResponse = {
  data: Array<DataRow>;
  pagination: CursorPaginationInfo;
};

export type PaginatedUsers = PaginatedResponse & {
  __typename?: 'PaginatedUsers';
  data: Array<User>;
  pagination: CursorPaginationInfo;
};

export enum PaginationDirection {
  Backward = 'BACKWARD',
  Forward = 'FORWARD'
}

/**
 * Returned by sendPasswordResetOTP. Like OtpChallenge, but also tells the client
 * which channel the OTP was sent over and a masked destination so the UI can say
 * e.g. "We sent a code to j***@example.com".
 */
export type PasswordResetChallenge = {
  __typename?: 'PasswordResetChallenge';
  /** Whether the OTP was emailed or sent over SMS. */
  channel: OtpChannel;
  /** Unix epoch (ms) at which the OTP becomes invalid server-side. */
  expiresAt: Scalars['Timestamp']['output'];
  /** Seconds from now until the OTP expires (mirror of expiresAt for convenience). */
  expiresIn: Scalars['Int']['output'];
  /** Masked destination the OTP was sent to (e.g. j***@example.com / *****1234). */
  sentTo: Scalars['String']['output'];
  /** Opaque token to be passed back to resetPasswordWithOTP. */
  token: Scalars['String']['output'];
};

export type Patient = {
  __typename?: 'Patient';
  additionalOrganizations?: Maybe<Array<AdditionalOrganization>>;
  bio?: Maybe<Scalars['String']['output']>;
  category?: Maybe<PatientCategory>;
  centers: Array<Center>;
  cohort?: Maybe<PatientCohort>;
  /** Whether the patient has accepted the current Stance consent policy */
  consentAccepted?: Maybe<Scalars['Boolean']['output']>;
  /** Epoch ms timestamp of when consent was last accepted */
  consentAcceptedAt?: Maybe<Scalars['Timestamp']['output']>;
  /** Semver policy version they last accepted e.g. '1.0.0' */
  consentPolicyVersion?: Maybe<Scalars['String']['output']>;
  consultant?: Maybe<User>;
  /** Every physio / S&C consultant the patient has had, one entry per stint, oldest first */
  consultantHistory?: Maybe<Array<ConsultantHistoryEntry>>;
  dob?: Maybe<Scalars['Timestamp']['output']>;
  firstName: Scalars['String']['output'];
  gender: Gender;
  lastName?: Maybe<Scalars['String']['output']>;
  organization: Organization;
  patientType?: Maybe<PatientType>;
  /** Epoch ms when this patient was paused */
  pausedAt?: Maybe<Scalars['Timestamp']['output']>;
  /** Current physiotherapist: consultant of the most recently paid physio appointment */
  primaryPhysio?: Maybe<User>;
  /** Current S&C coach: consultant of the most recently paid S&C appointment */
  primarySNC?: Maybe<User>;
  profilePicture?: Maybe<Scalars['String']['output']>;
  /** Latest recommendations synced from the most recent report */
  recommendations?: Maybe<Array<Maybe<RecommendationSnapshot>>>;
  referral?: Maybe<Referral>;
  /** Epoch ms scheduled resume date — stored when transitioning to PAUSED */
  scheduledResumeDate?: Maybe<Scalars['Timestamp']['output']>;
  /** When false, automated WhatsApp to this patient is skipped. Missing means on. */
  sendMessage?: Maybe<Scalars['Boolean']['output']>;
  status?: Maybe<PatientStatus>;
  /** Web attribution data stamped at first booking */
  webAnalytics?: Maybe<PatientWebAnalytics>;
};

export type PatientAdvancePackageItem = {
  __typename?: 'PatientAdvancePackageItem';
  amount: Scalars['Float']['output'];
  currentBalance: Scalars['Float']['output'];
  packageId?: Maybe<Scalars['ObjectID']['output']>;
  packageName?: Maybe<Scalars['String']['output']>;
};

export type PatientAdvanceSummary = {
  __typename?: 'PatientAdvanceSummary';
  _id: Scalars['ObjectID']['output'];
  createdAt: Scalars['Timestamp']['output'];
  currentBalance: Scalars['Float']['output'];
  packageItems: Array<PatientAdvancePackageItem>;
  pdfUrl?: Maybe<Scalars['String']['output']>;
  total: Scalars['Float']['output'];
};

export type PatientAlert = {
  __typename?: 'PatientAlert';
  _id: Scalars['ObjectID']['output'];
  alerts: Array<AlertItem>;
  consultant?: Maybe<Scalars['ObjectID']['output']>;
  consultantName?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['Timestamp']['output'];
  patient: Scalars['ObjectID']['output'];
  patientName: Scalars['String']['output'];
  updatedAt: Scalars['Timestamp']['output'];
};

export type PatientAlertFilter = {
  consultantId?: InputMaybe<Scalars['ObjectID']['input']>;
  patientId?: InputMaybe<Scalars['ObjectID']['input']>;
};

export enum PatientCategory {
  Advocate = 'ADVOCATE',
  App = 'APP',
  Advertisement = 'Advertisement',
  Doctor = 'DOCTOR',
  Organic = 'ORGANIC',
  Referral = 'REFERRAL',
  Website = 'WEBSITE'
}

export enum PatientCohort {
  Acute = 'ACUTE',
  Anxious = 'ANXIOUS',
  Chronic = 'CHRONIC',
  FitnessEnthusiasts = 'FITNESS_ENTHUSIASTS',
  Performer = 'PERFORMER',
  Preventive = 'PREVENTIVE',
  ProfessionalAthlete = 'PROFESSIONAL_ATHLETE',
  Surgical = 'SURGICAL'
}

/** A single active control entry on a patient. */
export type PatientControl = {
  __typename?: 'PatientControl';
  _id: Scalars['ObjectID']['output'];
  appliedAt: Scalars['Timestamp']['output'];
  appliedBy: User;
  /** Null means the control never expires automatically. */
  expiresAt?: Maybe<Scalars['Timestamp']['output']>;
  /** Structured params (present for BLOCK_DATE_RANGE and BLOCK_TIME_SLOTS). */
  params?: Maybe<ControlParams>;
  reason: Scalars['String']['output'];
  /** Set when the control was applied by an automation rule. */
  sourceRuleId?: Maybe<Scalars['ObjectID']['output']>;
  type: ControlType;
};

export type PatientExistsResult = {
  __typename?: 'PatientExistsResult';
  currentOrgId?: Maybe<Scalars['ObjectID']['output']>;
  exists: Scalars['Boolean']['output'];
  isInDifferentOrg: Scalars['Boolean']['output'];
  patient?: Maybe<User>;
};

/** Patient Form — polymorphic form document */
export type PatientForm = DataRow & {
  __typename?: 'PatientForm';
  _id: Scalars['ObjectID']['output'];
  center?: Maybe<Center>;
  consultant?: Maybe<User>;
  content: ReferralFormSncContent;
  createdAt: Scalars['Timestamp']['output'];
  formType: FormType;
  isActive: Scalars['Boolean']['output'];
  organization: Organization;
  patient: User;
  seqNo: Scalars['String']['output'];
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

export type PatientGoalEntry = {
  __typename?: 'PatientGoalEntry';
  goal?: Maybe<Scalars['String']['output']>;
  targetDate?: Maybe<Scalars['Timestamp']['output']>;
};

export type PatientGoalEntryInput = {
  goal?: InputMaybe<Scalars['String']['input']>;
  targetDate?: InputMaybe<Scalars['Timestamp']['input']>;
};

export type PatientGoals = {
  __typename?: 'PatientGoals';
  longTermGoals?: Maybe<Array<Maybe<PatientGoalEntry>>>;
  shortTermGoals?: Maybe<Array<Maybe<PatientGoalEntry>>>;
};

export type PatientGoalsInput = {
  longTermGoals?: InputMaybe<Array<InputMaybe<PatientGoalEntryInput>>>;
  shortTermGoals?: InputMaybe<Array<InputMaybe<PatientGoalEntryInput>>>;
};

export type PatientPackageBalance = {
  __typename?: 'PatientPackageBalance';
  _id: Scalars['ObjectID']['output'];
  advance: Scalars['ObjectID']['output'];
  advanceSeqNo?: Maybe<Scalars['String']['output']>;
  advanceType?: Maybe<Scalars['String']['output']>;
  balance: Scalars['Float']['output'];
  balanceUpdatedAt: Scalars['Timestamp']['output'];
  center: Scalars['ObjectID']['output'];
  packageName: Scalars['String']['output'];
  patient: Scalars['ObjectID']['output'];
  sessionBalance?: Maybe<Scalars['Int']['output']>;
  sessions?: Maybe<Scalars['Int']['output']>;
};

export type PatientPhaseAnalysis = {
  __typename?: 'PatientPhaseAnalysis';
  _id: Scalars['ObjectID']['output'];
  assumptionsAndDataGaps?: Maybe<Array<Scalars['String']['output']>>;
  createdAt?: Maybe<Scalars['Timestamp']['output']>;
  generatedDate?: Maybe<Scalars['String']['output']>;
  patient: User;
  patientName?: Maybe<Scalars['String']['output']>;
  phaseMismatchAlerts?: Maybe<Array<Scalars['String']['output']>>;
  phases?: Maybe<Scalars['JSON']['output']>;
  protocolAndGoalShifts?: Maybe<Array<Scalars['String']['output']>>;
  updatedAt?: Maybe<Scalars['Timestamp']['output']>;
};

export type PatientReferralCode = {
  __typename?: 'PatientReferralCode';
  /** Benefit terms description (derived from eligibility rule and validity) */
  benefitTerms: Scalars['String']['output'];
  /** Campaign name */
  campaignName?: Maybe<Scalars['String']['output']>;
  code: Scalars['String']['output'];
  /** Benefit amount for the referee (in rupees) */
  refereeBenefit: Scalars['Float']['output'];
  /** Patient's referral code for sharing */
  referralCode: Scalars['String']['output'];
  /** Benefit amount for the referrer (in rupees) */
  referrerBenefit: Scalars['Float']['output'];
};

export type PatientStats = {
  __typename?: 'PatientStats';
  bookedReportIds: Array<Scalars['String']['output']>;
  cancelledReportIds: Array<Scalars['String']['output']>;
  invoiceGeneratedReportIds: Array<Scalars['String']['output']>;
  paidReportIds: Array<Scalars['String']['output']>;
  rescheduledReportIds: Array<Scalars['String']['output']>;
  totalAllowedCancellations: Scalars['Int']['output'];
  totalAllowedReschedules: Scalars['Int']['output'];
  totalAppointments: Scalars['Int']['output'];
  totalBooked: Scalars['Int']['output'];
  totalCancelledSessions: Scalars['Int']['output'];
  totalComplimentaryCancellations: Scalars['Int']['output'];
  totalInvoiceGenerated: Scalars['Int']['output'];
  totalNotAllowedCancellations: Scalars['Int']['output'];
  totalNotAllowedReschedules: Scalars['Int']['output'];
  totalPaidSessions: Scalars['Int']['output'];
  totalRescheduled: Scalars['Int']['output'];
  totalVisitedSessions: Scalars['Int']['output'];
  visitedReportIds: Array<Scalars['String']['output']>;
};

/**
 * Patient lifecycle status (system codes).
 * ACTIVE is legacy — kept for existing documents until backfill to BOOKED_*.
 */
export enum PatientStatus {
  Active = 'ACTIVE',
  BookedWithoutToken = 'BOOKED_WITHOUT_TOKEN',
  BookedWithToken = 'BOOKED_WITH_TOKEN',
  Discharged = 'DISCHARGED',
  Inactive = 'INACTIVE',
  Lead = 'LEAD',
  Package = 'PACKAGE',
  PackageExpired = 'PACKAGE_EXPIRED',
  Paused = 'PAUSED'
}

/** DB catalog row for a patient status code (label, priority, UI flags). */
export type PatientStatusDefinition = {
  __typename?: 'PatientStatusDefinition';
  allowsManualSet: Scalars['Boolean']['output'];
  code: PatientStatus;
  color?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  isActive: Scalars['Boolean']['output'];
  isSystem: Scalars['Boolean']['output'];
  label: Scalars['String']['output'];
  priority: Scalars['Int']['output'];
  sortOrder: Scalars['Int']['output'];
};

export type PatientSummary = {
  __typename?: 'PatientSummary';
  _id: Scalars['ObjectID']['output'];
  clinicalMetadata?: Maybe<ClinicalMetadata>;
  createdAt?: Maybe<Scalars['Timestamp']['output']>;
  criticality?: Maybe<Criticality>;
  generatedDate?: Maybe<Scalars['String']['output']>;
  patient: User;
  patientName?: Maybe<Scalars['String']['output']>;
  sections?: Maybe<Scalars['JSON']['output']>;
  updatedAt?: Maybe<Scalars['Timestamp']['output']>;
};

export enum PatientType {
  HomePatient = 'Home_Patient',
  OpPatient = 'OP_Patient'
}

/**
 * Web attribution snapshot saved on the patient record at registration or first booking.
 * Provides a single-record view of how this patient was acquired without
 * requiring a join to web_visitors.
 */
export type PatientWebAnalytics = {
  __typename?: 'PatientWebAnalytics';
  /** Stance first-party anonymous visitor ID (permanent per browser) */
  anonymousId?: Maybe<Scalars['String']['output']>;
  /** Creative asset ID */
  assetId?: Maybe<Scalars['String']['output']>;
  /** Full URL of the booking page at the moment the patient registered */
  bookingUrl?: Maybe<Scalars['String']['output']>;
  /** Meta click ID (_fbc cookie) */
  fbc?: Maybe<Scalars['String']['output']>;
  /** Meta browser ID (_fbp cookie) */
  fbp?: Maybe<Scalars['String']['output']>;
  /** First coupon/referral code ever associated with this visitor — set once, never overwritten */
  firstCouponCode?: Maybe<Scalars['String']['output']>;
  /** Epoch ms — when we first saw this browser */
  firstTouchAt?: Maybe<Scalars['Timestamp']['output']>;
  /** Google Ads conversion linker */
  gclAu?: Maybe<Scalars['String']['output']>;
  /** Google click ID (gclid) */
  gclid?: Maybe<Scalars['String']['output']>;
  /** First landing page path the visitor hit on the booking site */
  landingPage?: Maybe<Scalars['String']['output']>;
  /** Most recent coupon touch — overwritten on every new touch, independent of the first-touch code */
  lastCouponCode?: Maybe<Scalars['String']['output']>;
  /** Epoch ms — most recent tracking event */
  lastTouchAt?: Maybe<Scalars['Timestamp']['output']>;
  /** Ad placement */
  placement?: Maybe<Scalars['String']['output']>;
  /** HTTP referrer at registration time */
  referrer?: Maybe<Scalars['String']['output']>;
  /** Coupon present at the moment this patient registered — written once, kept separate from later touches */
  registrationCoupon?: Maybe<Scalars['String']['output']>;
  /** Total unique sessions across all visits */
  totalSessions?: Maybe<Scalars['Int']['output']>;
  /** Total page-loads tracked */
  totalTouchpoints?: Maybe<Scalars['Int']['output']>;
  /** Last-touch UTM ad group */
  utmAdgroup?: Maybe<Scalars['String']['output']>;
  /** Last-touch UTM campaign */
  utmCampaign?: Maybe<Scalars['String']['output']>;
  /** Last-touch UTM content (ad creative variant) */
  utmContent?: Maybe<Scalars['String']['output']>;
  /** Last-touch UTM device */
  utmDevice?: Maybe<Scalars['String']['output']>;
  /** Last-touch UTM keyword match type */
  utmMatchtype?: Maybe<Scalars['String']['output']>;
  /** Last-touch UTM medium (e.g. cpc, organic) */
  utmMedium?: Maybe<Scalars['String']['output']>;
  /** Last-touch UTM network */
  utmNetwork?: Maybe<Scalars['String']['output']>;
  /** Last Stance page before booking, e.g. "/" for home or "/services". */
  utmReferer?: Maybe<Scalars['String']['output']>;
  /** Last-touch UTM source (e.g. google, facebook) */
  utmSource?: Maybe<Scalars['String']['output']>;
  /** Last-touch UTM term (keyword) */
  utmTerm?: Maybe<Scalars['String']['output']>;
};

export type PauseAdvanceInput = {
  /** The advance to pause */
  advanceId: Scalars['ObjectID']['input'];
  /**
   * Optional scheduled date for auto-resume (epoch ms).
   * If not set, the patient must be manually resumed.
   */
  scheduledResumeDate?: InputMaybe<Scalars['Timestamp']['input']>;
};

export type PauseHistory = {
  __typename?: 'PauseHistory';
  _id: Scalars['ObjectID']['output'];
  advance: Advance;
  carriedOverTo?: Maybe<Advance>;
  center: Center;
  createdAt: Scalars['Timestamp']['output'];
  isActive: Scalars['Boolean']['output'];
  organization: Organization;
  patient: User;
  pausedAt: Scalars['Timestamp']['output'];
  remainingDaysAtPause: Scalars['Int']['output'];
  resumedAt?: Maybe<Scalars['Timestamp']['output']>;
  scheduledResumeDate?: Maybe<Scalars['Timestamp']['output']>;
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

export type Payment = DataRow & {
  __typename?: 'Payment';
  _id: Scalars['ObjectID']['output'];
  amount: Scalars['Float']['output'];
  center: Center;
  /** Null for payments created before this field existed. */
  channel?: Maybe<PaymentChannel>;
  createdAt: Scalars['Timestamp']['output'];
  isActive: Scalars['Boolean']['output'];
  mode: PaymentMode;
  notes?: Maybe<Scalars['String']['output']>;
  organization: Organization;
  patient: User;
  razorpayPaymentId?: Maybe<Scalars['String']['output']>;
  source: Source;
  status: PaymentStatus;
  subSource?: Maybe<SubSource>;
  transactionId?: Maybe<Scalars['String']['output']>;
  type: PaymentType;
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

/**
 * How this payment was actually taken — distinct from `mode` (the underlying
 * instrument: CASH/CARD/UPI/etc). A POS card payment and a frontdesk-keyed card
 * payment both have mode=CARD, but only `channel` tells them apart.
 * Server-determined only — never settable via CreatePaymentInput.
 */
export enum PaymentChannel {
  /**
   * The small token/hold payment made while booking an appointment via Razorpay
   * Checkout — from either the mobile app or the web booking widget (both hit
   * the exact same backend order flow, there's no way to tell them apart
   * server-side today). Not a sent Payment Link.
   */
  BookingCheckout = 'BOOKING_CHECKOUT',
  /** Frontdesk/admin directly recorded this payment (Create Invoice, Create Advance, Update Invoice, package upgrade, refunds). */
  Manual = 'MANUAL',
  /** Paid via a Razorpay Payment Link sent to the patient. */
  PaymentLink = 'PAYMENT_LINK',
  /** Paid via a POS/Ezetap card terminal. */
  Pos = 'POS'
}

export type PaymentField = Payment | Payments;

export type PaymentFieldInput = {
  payment?: InputMaybe<CreatePaymentInput>;
  payments?: InputMaybe<Array<CreatePaymentInput>>;
};

/**
 * A Razorpay Payment Link raised against an invoice. The patient opens `shortUrl`
 * and pays; a `payment_link.paid` webhook then settles the invoice.
 */
export type PaymentLink = DataRow & {
  __typename?: 'PaymentLink';
  _id: Scalars['ObjectID']['output'];
  /**
   * Set once a pending package/advance purchase link is paid and the Advance
   * has actually been created. Null while the link is still unpaid — see
   * Mutation.createAdvancePaymentLink.
   */
  advance?: Maybe<Advance>;
  /** Amount requested, in rupees */
  amount: Scalars['Float']['output'];
  /** Amount received so far, in rupees */
  amountPaid?: Maybe<Scalars['Float']['output']>;
  center?: Maybe<Center>;
  createdAt: Scalars['Timestamp']['output'];
  /** Unix ms after which the link stops accepting payment */
  expiresAt?: Maybe<Scalars['Timestamp']['output']>;
  /** Set when this link settles an existing Invoice. */
  invoice?: Maybe<Invoice>;
  isActive: Scalars['Boolean']['output'];
  needsReconciliation?: Maybe<Scalars['Boolean']['output']>;
  /** Channels this link was dispatched on */
  notifiedVia?: Maybe<Array<PaymentLinkChannel>>;
  organization?: Maybe<Organization>;
  patient?: Maybe<User>;
  /** Razorpay payment id once paid, e.g. pay_... */
  razorpayPaymentId?: Maybe<Scalars['String']['output']>;
  /** Razorpay identifier, e.g. plink_ERgihyaAAC0VNW */
  razorpayPaymentLinkId: Scalars['String']['output'];
  /**
   * The previous (cancelled/expired) link this one retries, if any — chains
   * the audit trail across cancel-and-recreate attempts.
   */
  retryOf?: Maybe<PaymentLink>;
  /**
   * Set when the link was paid but the invoice could not be settled — the money
   * is with Razorpay and the record needs manual attention.
   */
  settlementError?: Maybe<Scalars['String']['output']>;
  /** The URL to give the patient */
  shortUrl: Scalars['String']['output'];
  status: PaymentLinkStatus;
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

/** Channel a payment link was delivered on. */
export enum PaymentLinkChannel {
  Email = 'EMAIL',
  Manual = 'MANUAL',
  Sms = 'SMS',
  Whatsapp = 'WHATSAPP'
}

/** Lifecycle of a Razorpay Payment Link. Mirrors Razorpay's own status values. */
export enum PaymentLinkStatus {
  Cancelled = 'CANCELLED',
  Created = 'CREATED',
  Expired = 'EXPIRED',
  Paid = 'PAID',
  PartiallyPaid = 'PARTIALLY_PAID'
}

export enum PaymentMode {
  BankTransfer = 'BANK_TRANSFER',
  Card = 'CARD',
  CardlessEmi = 'CARDLESS_EMI',
  Cash = 'CASH',
  Cod = 'COD',
  Credit = 'CREDIT',
  Emi = 'EMI',
  MultiMode = 'MULTI_MODE',
  Nach = 'NACH',
  Netbanking = 'NETBANKING',
  Offline = 'OFFLINE',
  Package = 'PACKAGE',
  Paylater = 'PAYLATER',
  Paypal = 'PAYPAL',
  Pos = 'POS',
  Razorpay = 'RAZORPAY',
  RazorpayLink = 'RAZORPAY_LINK',
  Token = 'TOKEN',
  Upi = 'UPI',
  UpiQr = 'UPI_QR',
  Wallet = 'WALLET'
}

export enum PaymentStatus {
  Authorized = 'AUTHORIZED',
  Cancelled = 'CANCELLED',
  Captured = 'CAPTURED',
  Failed = 'FAILED',
  Refunded = 'REFUNDED'
}

export enum PaymentType {
  Advance = 'ADVANCE',
  Credit = 'CREDIT',
  Invoice = 'INVOICE'
}

export type Payments = {
  __typename?: 'Payments';
  payments: Array<Payment>;
};

export type PendingDeepLink = {
  __typename?: 'PendingDeepLink';
  url: Scalars['String']['output'];
};

export type PerceivedProgressInput = {
  value?: InputMaybe<PerceivedProgressRating>;
};

/**
 * S&C-only equivalent of GROC — deliberately categorical, not numeric (PRD:
 * "No numerical score for S&C categories"). Approved wording from the
 * Session-Feedback-TwoColumn mockup.
 */
export enum PerceivedProgressRating {
  ConfidentInTheProcess = 'CONFIDENT_IN_THE_PROCESS',
  HappyWithProgress = 'HAPPY_WITH_PROGRESS',
  MaintainingWell = 'MAINTAINING_WELL',
  RegressionOrNewConcerns = 'REGRESSION_OR_NEW_CONCERNS',
  UnsatisfactoryProgress = 'UNSATISFACTORY_PROGRESS',
  UnsureAboutProgress = 'UNSURE_ABOUT_PROGRESS'
}

export type PerceivedProgressRecord = {
  __typename?: 'PerceivedProgressRecord';
  value?: Maybe<PerceivedProgressRating>;
};

/** Permission definition associating actions with a resource */
export type Permission = {
  __typename?: 'Permission';
  action: Array<Action>;
  resource: Resource;
};

export type PermissionInput = {
  action: Array<Action>;
  resource: Resource;
};

export type PhysicalDelta = {
  __typename?: 'PhysicalDelta';
  difference?: Maybe<Scalars['Float']['output']>;
  involved_limb_value?: Maybe<Scalars['Float']['output']>;
  measurement_type?: Maybe<Scalars['String']['output']>;
  percentage_deficit?: Maybe<Scalars['Float']['output']>;
  uninvolved_limb_value?: Maybe<Scalars['Float']['output']>;
};

export type Ping = {
  __typename?: 'Ping';
  environment: Scalars['String']['output'];
  message: Scalars['String']['output'];
  timestamp: Scalars['Int']['output'];
  uptime: Scalars['Float']['output'];
};

export type Plan = {
  __typename?: 'Plan';
  comments?: Maybe<Scalars['String']['output']>;
  duration?: Maybe<PlanDuration>;
  exercise?: Maybe<Scalars['String']['output']>;
  set?: Maybe<Array<Maybe<ExerciseSets>>>;
};

export type PlanDuration = {
  __typename?: 'PlanDuration';
  unit?: Maybe<Scalars['String']['output']>;
  value?: Maybe<Scalars['Int']['output']>;
};

export type PlanDurationInput = {
  unit?: InputMaybe<Scalars['String']['input']>;
  value?: InputMaybe<Scalars['Int']['input']>;
};

export type PlanInput = {
  comments?: InputMaybe<Scalars['String']['input']>;
  duration?: InputMaybe<PlanDurationInput>;
  exercise?: InputMaybe<Scalars['String']['input']>;
  set?: InputMaybe<Array<InputMaybe<ExerciseSetsInput>>>;
};

export type PlanRecord = {
  __typename?: 'PlanRecord';
  advice?: Maybe<Scalars['String']['output']>;
  plans?: Maybe<Array<Maybe<Plan>>>;
};

export type PlanRecordInput = {
  advice?: InputMaybe<Scalars['String']['input']>;
  plans?: InputMaybe<Array<InputMaybe<PlanInput>>>;
};

/** A single consent clause. There are 6 of these (one per PolicyKey). */
export type Policy = {
  __typename?: 'Policy';
  _id: Scalars['ObjectID']['output'];
  isActive: Scalars['Boolean']['output'];
  key: PolicyKey;
  links: Array<PolicyLink>;
  policyVersion: Scalars['String']['output'];
  publishedAt: Scalars['String']['output'];
  text: Scalars['String']['output'];
};

export enum PolicyKey {
  DataCollection = 'data_collection',
  DataSharing = 'data_sharing',
  DoctorDisclaimer = 'doctor_disclaimer',
  MedicalHistoryAccuracy = 'medical_history_accuracy',
  ServiceConsent = 'service_consent',
  TermsAndRefund = 'terms_and_refund'
}

/** A "read more" link attached to a consent clause */
export type PolicyLink = {
  __typename?: 'PolicyLink';
  label: Scalars['String']['output'];
  url: Scalars['String']['output'];
};

export type PolicyLinkInput = {
  label: Scalars['String']['input'];
  url: Scalars['String']['input'];
};

export type PongInput = {
  message: Scalars['String']['input'];
};

/**
 * OS / firmware family of the Ezetap POS terminal.
 * Used to build pushTo.deviceId as "<serial>|ezetap_android" or "|ezetap_ios".
 */
export enum PosDeviceOs {
  Android = 'ANDROID',
  Ios = 'IOS'
}

/** Ezetap API environment for the whole organization. */
export enum PosEnvironment {
  Demo = 'DEMO',
  Live = 'LIVE'
}

/**
 * Payment mode used on the POS device.
 * Maps to Ezetap's `mode` field in the Start Pay API request.
 */
export enum PosPaymentMode {
  Card = 'CARD',
  Cash = 'CASH',
  Emi = 'EMI',
  Nb = 'NB',
  Upi = 'UPI'
}

/**
 * A POS transaction record. Created before the Ezetap API is called so every
 * payment attempt is persisted first, then updated with Ezetap's response.
 */
export type PosTransaction = DataRow & {
  __typename?: 'PosTransaction';
  _id: Scalars['ObjectID']['output'];
  advance?: Maybe<Advance>;
  amount: Scalars['Float']['output'];
  billingError?: Maybe<Scalars['String']['output']>;
  /** Raw JSON from the Cancel API call (for audit) */
  cancelResponse?: Maybe<Scalars['JSON']['output']>;
  center: Center;
  createdAt: Scalars['Timestamp']['output'];
  deviceId: Scalars['String']['output'];
  errorMessage?: Maybe<Scalars['String']['output']>;
  externalRefNumber?: Maybe<Scalars['String']['output']>;
  /** p2pRequestId returned by Ezetap — used for Status / Cancel API calls */
  ezetapRequestId?: Maybe<Scalars['String']['output']>;
  /** Final transaction ID assigned by Ezetap after capture */
  ezetapTxnId?: Maybe<Scalars['String']['output']>;
  /** Raw status string from the last Ezetap Status API response */
  ezetapTxnStatus?: Maybe<Scalars['String']['output']>;
  /** Client-generated key — a repeated call with the same key returns this same record instead of charging again */
  idempotencyKey?: Maybe<Scalars['String']['output']>;
  /** Raw JSON from the Start Pay API response (for audit) */
  initiateResponse?: Maybe<Scalars['JSON']['output']>;
  invoice?: Maybe<Invoice>;
  isActive: Scalars['Boolean']['output'];
  /** True when Ezetap captured the money but billing could not complete — needs manual reconciliation */
  needsReconciliation?: Maybe<Scalars['Boolean']['output']>;
  notes?: Maybe<Scalars['String']['output']>;
  organization: Organization;
  patient: User;
  /** Payment record created once the transaction reaches SUCCESS status */
  payment?: Maybe<Payment>;
  posPaymentMode: PosPaymentMode;
  /**
   * Set when a pending package/advance purchase's Advance was created but its
   * preferred-timing slot could not be. Non-fatal — the package is still granted.
   */
  preferredTimingError?: Maybe<Scalars['String']['output']>;
  /** Razorpay payment IDs a reviewer dismissed for this transaction on the previous Reconciliation screen — never suggested again */
  rejectedRazorpayPaymentIds?: Maybe<Array<Scalars['String']['output']>>;
  /** Prior PosTransaction this one is retrying, if any (audit only) */
  retryOf?: Maybe<PosTransaction>;
  status: PosTransactionStatus;
  /** Raw JSON from the last Status API call (for audit) */
  statusResponse?: Maybe<Scalars['JSON']['output']>;
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

/** Lifecycle state of a POS (Ezetap) transaction. */
export enum PosTransactionStatus {
  Cancelled = 'CANCELLED',
  Failed = 'FAILED',
  Initiated = 'INITIATED',
  Pending = 'PENDING',
  Success = 'SUCCESS',
  Timeout = 'TIMEOUT'
}

export type PositioningSummary = {
  __typename?: 'PositioningSummary';
  additional_data_required?: Maybe<Scalars['String']['output']>;
  competing_drivers?: Maybe<Scalars['String']['output']>;
  probability?: Maybe<Scalars['String']['output']>;
  provisional_bucket?: Maybe<Scalars['String']['output']>;
  sufficiency?: Maybe<Scalars['String']['output']>;
};

export enum PositiveNegativeValue {
  Negative = 'NEGATIVE',
  Positive = 'POSITIVE'
}

export type PreferredTimingHistoryItem = {
  __typename?: 'PreferredTimingHistoryItem';
  _id?: Maybe<Scalars['ObjectID']['output']>;
  centers?: Maybe<Array<Center>>;
  consultant?: Maybe<User>;
  consultants?: Maybe<Array<User>>;
  createdAt: Scalars['Timestamp']['output'];
  designation?: Maybe<Scalars['String']['output']>;
  endTime: Scalars['Time']['output'];
  expiresAt?: Maybe<Scalars['Timestamp']['output']>;
  isActive: Scalars['Boolean']['output'];
  isRecurring: Scalars['Boolean']['output'];
  priority: PreferredTimingPriority;
  recurrenceRule?: Maybe<Recurrence>;
  startTime: Scalars['Time']['output'];
  updatedAt: Scalars['Timestamp']['output'];
};

export enum PreferredTimingPriority {
  High = 'HIGH',
  Low = 'LOW',
  Medium = 'MEDIUM'
}

export type PreferredTimingSlot = DataRow & {
  __typename?: 'PreferredTimingSlot';
  _id: Scalars['ObjectID']['output'];
  /** Optional preferred centers */
  centers?: Maybe<Array<Center>>;
  /** Optional preferred consultant (legacy single consultant support) */
  consultant?: Maybe<User>;
  /** Optional preferred consultants (supports multiple consultant selection) */
  consultants?: Maybe<Array<User>>;
  createdAt: Scalars['Timestamp']['output'];
  /** Optional designation preference (e.g., "SNC", "Physio") */
  designation?: Maybe<Scalars['String']['output']>;
  /** End time in HHMM format (e.g., 900 for 9:00 AM) */
  endTime: Scalars['Time']['output'];
  /**
   * Optional explicit expiry timestamp (milliseconds)
   * One-time: auto-expire after date
   * Recurring: expire via recurrenceRule.endDate
   */
  expiresAt?: Maybe<Scalars['Timestamp']['output']>;
  /**
   * History array of preferred timing slots for this user.
   * Index 0 is the newest slot, older slots increase in index (1, 2, ...).
   */
  history?: Maybe<Array<PreferredTimingHistoryItem>>;
  isActive: Scalars['Boolean']['output'];
  /** Quick flag indicating if this is a recurring preference */
  isRecurring: Scalars['Boolean']['output'];
  /** Organization this preference belongs to */
  organization: Organization;
  /** Priority for ordering preferences */
  priority: PreferredTimingPriority;
  /** Recurrence rule for recurring preferences (same structure as events) */
  recurrenceRule?: Maybe<Recurrence>;
  /** Start time in HHMM format (e.g., 700 for 7:00 AM) */
  startTime: Scalars['Time']['output'];
  updatedAt: Scalars['Timestamp']['output'];
  /** User (Patient) who owns this preferred timing */
  user: User;
  version: Scalars['Int']['output'];
};

export type ProbabilityTier = {
  __typename?: 'ProbabilityTier';
  label: Scalars['String']['output'];
  rationale?: Maybe<Scalars['String']['output']>;
  tier: Scalars['Int']['output'];
};

export type ProfileData = Consultant | External | Patient | Staff;

export type Prognosis = {
  __typename?: 'Prognosis';
  _id: Scalars['ObjectID']['output'];
  baseline_diagnosis?: Maybe<Scalars['String']['output']>;
  clinical_priority?: Maybe<Scalars['String']['output']>;
  created_at?: Maybe<Scalars['Timestamp']['output']>;
  data_gaps?: Maybe<Array<Scalars['String']['output']>>;
  decision_changing_missing_data?: Maybe<Array<DecisionChangingMissingData>>;
  diagnosis_consistency_reasoning?: Maybe<Scalars['String']['output']>;
  diagnostic_sufficiency?: Maybe<DiagnosticSufficiency>;
  differential_complications?: Maybe<Array<Scalars['String']['output']>>;
  differential_diagnoses?: Maybe<Array<DifferentialDiagnosis>>;
  findings_summary?: Maybe<Scalars['String']['output']>;
  first_assessment_date?: Maybe<Scalars['String']['output']>;
  is_diagnosis_consistent?: Maybe<Scalars['Boolean']['output']>;
  missing_data_points?: Maybe<Array<Scalars['String']['output']>>;
  patient_id: User;
  patient_name?: Maybe<Scalars['String']['output']>;
  physical_deltas?: Maybe<Array<PhysicalDelta>>;
  positioning_summary?: Maybe<PositioningSummary>;
  probability_tier?: Maybe<ProbabilityTier>;
  provisional_diagnosis?: Maybe<Scalars['String']['output']>;
  schema_version?: Maybe<Scalars['String']['output']>;
  strength_asymmetries?: Maybe<Array<StrengthAsymmetry>>;
  surgery_date?: Maybe<Scalars['String']['output']>;
  surgery_details?: Maybe<Scalars['String']['output']>;
  updated_at?: Maybe<Scalars['Timestamp']['output']>;
  weeks_post_op?: Maybe<Scalars['Int']['output']>;
  why_not_higher_tier?: Maybe<Scalars['String']['output']>;
};

/**
 * Free sessions a patient earned from a redeemed coupon (bonus sessions or
 * buy-X-get-Y). One entry per redeemed code that still has sessions left.
 */
export type PromotionalSession = {
  __typename?: 'PromotionalSession';
  code: Scalars['String']['output'];
  granted: Scalars['Int']['output'];
  grantedAt?: Maybe<Scalars['DateTime']['output']>;
  remaining: Scalars['Int']['output'];
  serviceId?: Maybe<Scalars['ObjectID']['output']>;
  serviceName?: Maybe<Scalars['String']['output']>;
  /** The coupon usage that granted these sessions — pass it when invoicing. */
  usageId: Scalars['ObjectID']['output'];
};

export type ProvisionalInput = {
  diagnosis?: InputMaybe<Scalars['String']['input']>;
};

export type ProvisionalRecord = {
  __typename?: 'ProvisionalRecord';
  diagnosis?: Maybe<Scalars['String']['output']>;
};

export type PublishPolicyInput = {
  key: PolicyKey;
  links?: InputMaybe<Array<PolicyLinkInput>>;
  policyVersion: Scalars['String']['input'];
  text: Scalars['String']['input'];
};

export enum PushPlatform {
  Android = 'ANDROID',
  Ios = 'IOS'
}

export type Query = {
  __typename?: 'Query';
  _empty?: Maybe<Scalars['String']['output']>;
  /** Fetch account deletion requests for admin review. */
  accountDeletionRequests: AccountDeletionRequestsResult;
  /** Get all 6 active policy clauses — used to render the onboarding consent form */
  activePolicies: Array<Policy>;
  /** Get all active sessions for the current user */
  activeSessions: Array<Session>;
  advance: Advance;
  /**
   * Latest status for a pending package/advance "Pay by Link" purchase. Asks
   * Razorpay while still unpaid, and creates the Advance for the first time if
   * Razorpay already has the money.
   */
  advancePaymentWatch?: Maybe<AdvancePaymentWatch>;
  advances: PaginatedAdvances;
  agentReport: AgentReport;
  /**
   * Unified admin view — every active control across all patients.
   * Optional filters: control type and patient name/phone/seqNo search.
   */
  allActivePatientControls: Array<ActivePatientControl>;
  /** Get all matches with optional filtering */
  allMatches: Array<Match>;
  /**
   * Public (no auth) — used by the mobile app on launch to decide whether to
   * show a native update prompt (App Store / Play Store) for the installed
   * binary. Independent of OTA/JS updates, which are handled client-side via
   * expo-updates and don't need server involvement.
   */
  appVersionInfo: AppVersionInfo;
  /** Get appointment by id */
  appointment: Appointment;
  /** Get appointments by patient id */
  appointments: Array<Appointment>;
  /** Admin-only: a single audit entry by id. */
  auditLogEntry?: Maybe<AuditLogEntry>;
  /** Admin-only: paginated, filtered audit log (date range required). */
  auditLogs: AuditLogPage;
  /** Admin-only: last-24h security event summary (PRD §8.7). */
  auditSecuritySummary: AuditSecuritySummary;
  campaign?: Maybe<Campaign>;
  campaigns: Array<Campaign>;
  /** Get centre by id */
  center: Center;
  /** Get centres */
  centers: Array<Center>;
  checkFirstAssessmentDataFilled: FirstAssessmentDataStatus;
  /** Check if goals are filled for a patient */
  checkGoalsDataFilled: GoalsDataStatus;
  /**
   * Check for overlapping preferred timings
   * Phase 5.1: Returns detailed overlap information
   */
  checkOverlappingTimings: OverlapResult;
  checkPatientByPhone: PatientExistsResult;
  /** Check if report data is filled */
  checkReportDataFilled: ReportDataStatus;
  /** Get full consent history for a user (audit trail) */
  consentHistory: Array<ConsentRecord>;
  /**
   * In-house deferred deep linking (no third-party attribution SDK): returns and
   * clears whatever short link was most recently sent to this phone number over
   * WhatsApp, if the app wasn't installed yet when it was sent. Call this once,
   * right after a fresh login/signup (using the same phone the OTP was verified
   * for) — null means there was nothing pending.
   */
  consumePendingDeepLink?: Maybe<PendingDeepLink>;
  couponCode?: Maybe<CouponCode>;
  couponCodeByCode?: Maybe<CouponCode>;
  couponCodes: Array<CouponCode>;
  /**
   * Returns the averaged star rating from the patient's most recent CSAT flow
   * response (first_session_feedback_form). Averages all numeric 1–5 fields in
   * flowResponse. Returns null if no CSAT response has been received yet.
   */
  csatRating?: Maybe<CsatRatingResult>;
  /**
   * Returns the sentAt timestamp of the most recent FIRST_SESSION_FEEDBACK_FORM
   * WhatsApp message sent to this patient, or null if none has been sent yet.
   * Used to colour the CSAT icon in the appointments list.
   */
  csatSurveySentAt?: Maybe<Scalars['Timestamp']['output']>;
  /** get current session */
  currentSession: AuthenticatedSession;
  /** Get the latest customer info form for a patient */
  customerInfo?: Maybe<CustomerInfo>;
  /** Get all customer info forms for a patient */
  customerInfoList: Array<CustomerInfo>;
  evaluateUserRules: Array<UserFlag>;
  /** Get a specific event by ID. */
  event: Event;
  /** Get a list of events dynamically using filters. */
  events: PaginatedEvents;
  /** Get an exercise using its id */
  exercise: Exercise;
  /** Get list of all exercises */
  exercises: Array<Exercise>;
  /** List and search external users under the organization (Admin only). */
  externalUsers: Array<User>;
  /** Get a file by id */
  file: File;
  /** Get all files */
  files: Array<File>;
  generateAdvancePDFOnDemand: Scalars['String']['output'];
  generateInvoicePDFOnDemand: Scalars['String']['output'];
  /** Regenerate a fresh report PDF on download (same pattern as invoice). */
  generateReportPDFOnDemand: Scalars['String']['output'];
  getActiveCreditsForPatient: Array<Credit>;
  /**
   * Get the active (unresumed, unredeemed) pause for a specific advance.
   * Returns null if the advance is not currently paused.
   */
  getActivePauseForAdvance?: Maybe<PauseHistory>;
  /** Get all tests for dropdown */
  getAllTests: Array<ObjectiveCollectionEntry>;
  getAutomationRule?: Maybe<AutomationRule>;
  getAutomationRules: Array<AutomationRule>;
  /**
   * Fetches all available coupons for a patient at a given center/service.
   * Filters by eligibility, validity dates, and center/service constraints.
   */
  getAvailableCoupons: Array<AvailableCoupon>;
  /** Get the total carryover days available for a patient (unredeemed pauses). */
  getCarryoverSummary: CarryoverSummary;
  /** Get center-level availability for consultants */
  getCenterAvailability: Array<ConsultantAvailability>;
  getCredit?: Maybe<Credit>;
  getCreditBalance: Scalars['Float']['output'];
  getCredits: Array<Credit>;
  getFilteredConsultants: Array<User>;
  /** Fetch in-app notifications for the authenticated patient. */
  getNotifications: NotificationFeedResponse;
  /** Get an ObjectiveAssessmentRecord by ID */
  getObjectiveAssessmentRecord?: Maybe<ObjectiveAssessmentRecord>;
  /** Get ObjectiveAssessmentRecord by report ID */
  getObjectiveAssessmentRecordByReportId?: Maybe<ObjectiveAssessmentRecord>;
  /** Get organization-level availability for online consultants */
  getOrganizationAvailability: Array<ConsultantAvailability>;
  /** Get all pause history records for a specific advance. */
  getPauseHistoryForAdvance: Array<PauseHistory>;
  /** Get all pause records for a patient in the current organization. */
  getPauseHistoryForPatient: Array<PauseHistory>;
  /** Fetch a single POS transaction by its ID */
  getPosTransaction?: Maybe<PosTransaction>;
  /** Fetch a single refund payment by its ID */
  getRefundPayment?: Maybe<RefundPayment>;
  /** Get hardcoded repeat-user slots filtered by breaks/bookings */
  getRepeatUserSlots: Array<ConsultantAvailability>;
  getRule?: Maybe<Rule>;
  getRuleExecutionLogs: Array<RuleExecutionLog>;
  getRules: Array<Rule>;
  /** Get test by ID */
  getTestById?: Maybe<ObjectiveCollectionEntry>;
  /** Get test by name */
  getTestByName?: Maybe<ObjectiveCollectionEntry>;
  /** Fetch only the unread count for badge indicators. */
  getUnreadNotificationCount: Scalars['Int']['output'];
  getUserFlags: Array<UserFlag>;
  /** get a goal */
  goal: Goal;
  /** Get all goals in a goal lineage (parent chain) */
  goalLineage: Array<Goal>;
  /** get a goal-set */
  goalSet: GoalSet;
  /** get all goal-sets for a patient */
  goalSets: Array<GoalSet>;
  /** Get goal with full achievement history (includes parent/child goals) */
  goalWithHistory: GoalWithHistory;
  /** Check whether a user has accepted all currently active policy versions */
  hasUserAcceptedPolicies: Scalars['Boolean']['output'];
  invoice: Invoice;
  /** Payment links raised against an invoice, newest first. */
  invoicePaymentLinks: Array<PaymentLink>;
  /**
   * Latest payment-link status for an invoice. Asks Razorpay when the local
   * record is still unpaid, and settles the invoice if Razorpay already has the money.
   */
  invoicePaymentWatch?: Maybe<InvoicePaymentWatch>;
  invoices: PaginatedInvoices;
  /**
   * Soft check for staff UIs (WhatsApp share, slot pickers).
   * Returns true when the patient is blocked for the given ACTION_BLOCKED_BY key
   * (e.g. APPOINTMENT, WHATSAPP, ONLINE_BOOKING, MARKETPLACE).
   */
  isPatientActionBlocked: Scalars['Boolean']['output'];
  /** Get the most recent consent record for a user */
  latestConsentRecord?: Maybe<ConsentRecord>;
  /**
   * List POS transactions with optional filters.
   * Ordered by createdAt descending.
   */
  listPosTransactions: Array<PosTransaction>;
  /**
   * List refund payments with optional filters.
   * Ordered by createdAt descending.
   */
  listRefundPayments: Array<RefundPayment>;
  /** Get a specific match by ID */
  match: Match;
  /** Get matches by stance ID or by ID */
  matches: Array<Match>;
  /** get current user */
  me: User;
  /** Get message template by id */
  messageTemplate: MessageTemplate;
  /** Get message template by type (returns default or organization-specific) */
  messageTemplateByType?: Maybe<MessageTemplate>;
  /** Get all message templates */
  messageTemplates: Array<MessageTemplate>;
  /** Fetch current account deletion request status for the authenticated user. */
  myAccountDeletionRequest?: Maybe<AccountDeletionRequest>;
  /**
   * The signed-in patient's own available coupons across every centre, with
   * details. The patient is taken from the session, never from the request.
   */
  myAvailableCoupons: AvailableCouponsPage;
  /** Sessions still available to the patient, optionally for one service. */
  myPromotionalSessions: Array<PromotionalSession>;
  myReferralCode?: Maybe<CouponCode>;
  /** Get referral statistics for current patient */
  myReferralStats: ReferralStats;
  /** Earned vs available — deliberately two different numbers. */
  myReferralSummary: ReferralSummary;
  /** Every referral the current patient has made as the referrer, newest first. */
  myReferrals: Array<ReferralConversion>;
  newSummaries?: Maybe<Array<NewSummary>>;
  /**
   * The patient's most recent NPS score reply (any FOLLOW_UP visit), parsed
   * from their WhatsApp response. Returns null if they haven't replied to any
   * NPS request yet. Used by the patient profile's NPS card.
   */
  npsRating?: Maybe<NpsRatingResult>;
  /**
   * The NPS_SCORE_REQUEST outbound row for this specific FOLLOW_UP appointment,
   * or null if the NPS icon hasn't been triggered (manually or by the weekly
   * fallback) for this appointment yet. Scoped to the appointment, not the
   * patient — a patient can have one NPS request per follow-up visit.
   */
  npsScoreRequestStatus?: Maybe<WhatsAppOutboundMessage>;
  /** Most recent weekly NPS snapshots, newest first. */
  npsWeeklySnapshots: Array<NpsWeeklySnapshot>;
  /** Get organization by id */
  organization: Organization;
  /** Get all PackageLedger documents for an advance (one per patient). */
  packageLedgerByAdvance: Array<PackageLedger>;
  /**
   * Get all PackageLedger documents for a patient under a specific package
   * (across multiple advances).
   */
  packageLedgerByPatientAndPackage: Array<PackageLedger>;
  /** Get the PackageLedger document for a specific patient + advance pair. */
  packageLedgerForPatient?: Maybe<PackageLedger>;
  /** Current session balance for a patient on a specific advance. */
  packageSessionBalance: Scalars['Int']['output'];
  /**
   * Get list of packages.
   * purchasableOnly defaults to true (create-advance / sale pickers).
   * Pass false on admin listing pages to include retired SKUs.
   */
  packages: Array<Package>;
  patientAdvanceSummaries: PaginatedPatientAdvanceSummaries;
  patientAlert?: Maybe<PatientAlert>;
  patientAlerts: Array<PatientAlert>;
  patientAppointmentCount: Scalars['Int']['output'];
  patientByPhone?: Maybe<User>;
  /** List all active (non-expired) controls for a patient. Admin only. */
  patientControls: Array<PatientControl>;
  patientExists: Scalars['Boolean']['output'];
  /** Get a single form by ID */
  patientForm?: Maybe<PatientForm>;
  /** Get all forms for a patient */
  patientForms: Array<PatientForm>;
  /** Get forms for a patient filtered by type */
  patientFormsByType: Array<PatientForm>;
  /**
   * Current package and advance balances for one patient.
   * Read from the snapshot written with each ledger entry.
   */
  patientPackageBalances: Array<PatientPackageBalance>;
  patientPhaseAnalyses?: Maybe<Array<PatientPhaseAnalysis>>;
  /** Get current patient's referral info (code and URL for sharing) */
  patientReferralInfo: PatientReferralCode;
  patientStats: PatientStats;
  /** System patient status catalog (labels, priorities, UI flags). */
  patientStatusDefinitions: Array<PatientStatusDefinition>;
  patientSummaries?: Maybe<Array<PatientSummary>>;
  patientSupportConversations: Array<SupportChatConversation>;
  patientSupportMessages: Array<SupportChatMessage>;
  /** Get all permissions of the logged in user */
  permissions: Array<Maybe<UserPermissions>>;
  ping: Ping;
  /** Get a specific active policy by its key */
  policyByKey?: Maybe<Policy>;
  /** Get version history for a specific policy key (admin / audit) */
  policyHistory: Array<Policy>;
  /**
   * Status the dashboard polls while the POS payment screen is open —
   * re-checks Ezetap on every call (same live-recheck pattern as
   * invoicePaymentWatch), not a passive read of the stored status.
   */
  posTransactionWatch: PosTransaction;
  /** Get a preferred timing slot by ID */
  preferredTiming: PreferredTimingSlot;
  /** Get all preferred timing slots for a user */
  preferredTimings: Array<PreferredTimingSlot>;
  /**
   * Read-only quote for moving a package advance onto a larger package.
   * Returns allowed: false and a code when the upgrade cannot be done.
   */
  previewAdvancePackageUpgrade: PackageUpgradeQuote;
  prognoses?: Maybe<Array<Prognosis>>;
  /**
   * Local cache of Razorpay's own payment records (see razorpayPayments
   * sync — daily cron + manual refresh), instead of calling the Razorpay API
   * live on every filter. Defaults to the last 30 days.
   */
  razorpayPayments: Array<RazorpayPayment>;
  /** Modal payload for one Reconcile click — pass billingType + billingId, or caseId. */
  reconciliationContext: ReconciliationContext;
  /** Reconciliation tab: captured gateway transactions and discrepancies, server-side paginated. */
  reconciliationQueue: ReconciliationQueuePage;
  /** Reconciliation status + allowed action for a page of invoices or advances. */
  reconciliationStatuses: Array<ReconciliationBillingStatus>;
  /** The four Billing header cards for a centre scope and inclusive date range. */
  reconciliationSummary: ReconciliationSummary;
  /** Admin-only: full chronological history of one record. */
  recordHistory: Array<AuditLogEntry>;
  /**
   * Patients and consultants in this organization, across every center.
   * The referral picker uses this so a referrer at another center can be chosen.
   */
  referralUsers: PaginatedUsers;
  /** Get a report */
  report: Report;
  /** Fetch this browser's unsaved draft for a report, if any. */
  reportDraft?: Maybe<ReportDraft>;
  /** Get list of reports */
  reports: Array<Report>;
  /** Get a role by id */
  role: Role;
  /** Get all role permissions */
  rolePermissions: Array<RolePermission>;
  /** Get permissions for a specific role */
  rolePermissionsByRole: Array<RolePermission>;
  /** Get all roles */
  roles: Array<Role>;
  scanMultiBookingSlots: MultiBookingScanResult;
  /** Open captures a reviewer can pick by hand in the Match / Attach modal. */
  searchReconciliationCaptures: Array<ReconciliationCaptureSearchResult>;
  /** Search user-timeline reports by service/treatment name, consultant name, or exercise name under plans */
  searchReports: Array<Report>;
  /** Search tests by name */
  searchTests: Array<ObjectiveCollectionEntry>;
  /** Get a service */
  service: Service;
  /** Get a single package */
  servicePackage: Package;
  /**
   * Get list of services.
   * purchasableOnly is currently ignored (isPurchasable filter disabled).
   * Pass false/true either way — all active services are returned.
   * Re-enable filtering later when sales-only service lists are needed.
   *
   * When patientId is provided, filters by isNewUserService using appointment
   * history (not patient status):
   * - TOKEN_PAID / PAID / PRE_PAID / VISITED / INVOICE_GENERATED → repeat services
   * - no appointments, or only BOOKED / CANCELLED / TOKEN_PENDING → new-user services
   */
  services: Array<Service>;
  stats: Stats;
  /**
   * Get all status edit permissions for a specific role.
   * ADMIN always returns canEdit=true for all statuses.
   */
  statusEditPermissions: Array<StatusEditPermission>;
  supportChatConversation: SupportChatConversationDetails;
  supportChatConversations: Array<SupportChatConversation>;
  supportChatConversationsByPatient: Array<SupportChatConversation>;
  supportChatIdentity: SupportChatIdentity;
  supportChatUnreadCount: Scalars['Int']['output'];
  supportChatUnreadCountByPatient: Scalars['Int']['output'];
  /** Get token by ID */
  token: Token;
  /** Get all tokens for centers */
  tokens: Array<Token>;
  /** get user by id */
  user: User;
  /** Get permissions for a user in a specific scope */
  userPermissions: Array<Maybe<UserPermissions>>;
  /** get all users */
  users: PaginatedUsers;
  /** Get VALD exercise data for a patient by stance ID */
  valdData?: Maybe<ValdData>;
  /** Get specific exercise data by name */
  valdExercise?: Maybe<ValdExercise>;
  /** Get exercise metadata (display names and metric details) */
  valdExerciseMetadata: Array<ValdExerciseMetadata>;
  /** Get all exercise names for a patient */
  valdExerciseNames: Array<Scalars['String']['output']>;
  /**
   * Checks a code against live server data — never trusts a discount computed
   * on the client. Safe to call for an unauthenticated visitor on the booking
   * site; an invalid code must never block the page (see Mutation.applyCoupon
   * for the same contract on the write side).
   */
  validateCoupon: CouponValidationResult;
  validateOnboardingToken: OnboardingData;
  /** Admin-only: tamper-evidence check over a date range (PRD §6.3). */
  verifyAuditIntegrity: AuditIntegrityResult;
  /** Get notification history for a user or slot */
  waitlistNotificationHistory: Array<WaitlistNotificationLog>;
  /** Get waitlist queue for a specific slot */
  waitlistQueue: WaitlistQueueEntry;
  /**
   * This viewer's lastOpenedAt cursor for the patient (null if never read).
   * Used by the Messages page to highlight unread inbound rows.
   */
  whatsappConversationLastOpenedAt?: Maybe<Scalars['Timestamp']['output']>;
  /** All inbound WhatsApp messages received from a patient, newest first. */
  whatsappInboundMessages: Array<WhatsAppInboundMessage>;
  /**
   * Inbound-only unread count for the Messages tab badge (per logged-in user —
   * staff or consultant).
   * No read cursor yet → all inbound messages count as unread.
   * With lastOpenedAt → messages with receivedAt after that cursor.
   */
  whatsappInboundUnreadCount: Scalars['Int']['output'];
  /** Batch unread counts for the patients list dashboard. */
  whatsappInboundUnreadCounts: Array<WhatsAppInboundUnreadCountItem>;
  /** All outbound WhatsApp messages sent to a patient, newest first. */
  whatsappOutboundMessages: Array<WhatsAppOutboundMessage>;
};


export type QueryAccountDeletionRequestsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  status?: InputMaybe<AccountDeletionRequestStatus>;
};


export type QueryAdvanceArgs = {
  id: Scalars['ObjectID']['input'];
};


export type QueryAdvancePaymentWatchArgs = {
  paymentLinkId: Scalars['ObjectID']['input'];
};


export type QueryAdvancesArgs = {
  filter: AdvanceFilter;
  pagination?: InputMaybe<CursorPaginationInput>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<AdvanceSortInput>;
};


export type QueryAgentReportArgs = {
  id: Scalars['ObjectID']['input'];
};


export type QueryAllActivePatientControlsArgs = {
  search?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<ControlType>;
};


export type QueryAllMatchesArgs = {
  filter?: InputMaybe<MatchFilter>;
};


export type QueryAppVersionInfoArgs = {
  platform: AppPlatform;
};


export type QueryAppointmentArgs = {
  id: Scalars['ID']['input'];
};


export type QueryAppointmentsArgs = {
  filter: AppointmentFilter;
  search?: InputMaybe<Scalars['String']['input']>;
};


export type QueryAuditLogEntryArgs = {
  id: Scalars['ObjectID']['input'];
};


export type QueryAuditLogsArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  direction?: InputMaybe<AuditPageDirection>;
  filter: AuditLogFilter;
  limit?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCampaignArgs = {
  id: Scalars['ObjectID']['input'];
};


export type QueryCampaignsArgs = {
  filter?: InputMaybe<CampaignFilterInput>;
  organizationId: Scalars['ObjectID']['input'];
};


export type QueryCenterArgs = {
  id: Scalars['ObjectID']['input'];
};


export type QueryCheckFirstAssessmentDataFilledArgs = {
  appointmentId: Scalars['ObjectID']['input'];
};


export type QueryCheckGoalsDataFilledArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type QueryCheckOverlappingTimingsArgs = {
  excludeTimingId?: InputMaybe<Scalars['ObjectID']['input']>;
  input: CreatePreferredTimingInput;
  organizationId: Scalars['ObjectID']['input'];
  userId: Scalars['ObjectID']['input'];
};


export type QueryCheckPatientByPhoneArgs = {
  organizationId: Scalars['ObjectID']['input'];
  phone: Scalars['String']['input'];
};


export type QueryCheckReportDataFilledArgs = {
  reportId: Scalars['ObjectID']['input'];
};


export type QueryConsentHistoryArgs = {
  userId: Scalars['ObjectID']['input'];
};


export type QueryConsumePendingDeepLinkArgs = {
  phone: Scalars['String']['input'];
};


export type QueryCouponCodeArgs = {
  id: Scalars['ObjectID']['input'];
};


export type QueryCouponCodeByCodeArgs = {
  code: Scalars['String']['input'];
};


export type QueryCouponCodesArgs = {
  campaignId: Scalars['ObjectID']['input'];
  filter?: InputMaybe<CouponCodeFilterInput>;
};


export type QueryCsatRatingArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type QueryCsatSurveySentAtArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type QueryCustomerInfoArgs = {
  userId: Scalars['ObjectID']['input'];
};


export type QueryCustomerInfoListArgs = {
  userId: Scalars['ObjectID']['input'];
};


export type QueryEvaluateUserRulesArgs = {
  userId: Scalars['ObjectID']['input'];
};


export type QueryEventArgs = {
  id: Scalars['ObjectID']['input'];
};


export type QueryEventsArgs = {
  filter: EventFilter;
  pagination?: InputMaybe<CursorPaginationInput>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<EventSortInput>;
};


export type QueryExerciseArgs = {
  id: Scalars['ObjectID']['input'];
};


export type QueryExercisesArgs = {
  filter?: InputMaybe<ExerciseFilter>;
  search?: InputMaybe<Scalars['String']['input']>;
};


export type QueryExternalUsersArgs = {
  externalType?: InputMaybe<ExternalType>;
  search?: InputMaybe<Scalars['String']['input']>;
};


export type QueryFileArgs = {
  fileId: Scalars['ObjectID']['input'];
};


export type QueryFilesArgs = {
  filter: FileFilterInput;
};


export type QueryGenerateAdvancePdfOnDemandArgs = {
  advanceId: Scalars['ObjectID']['input'];
};


export type QueryGenerateInvoicePdfOnDemandArgs = {
  invoiceId: Scalars['ObjectID']['input'];
};


export type QueryGenerateReportPdfOnDemandArgs = {
  reportId: Scalars['ObjectID']['input'];
};


export type QueryGetActiveCreditsForPatientArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type QueryGetActivePauseForAdvanceArgs = {
  advanceId: Scalars['ObjectID']['input'];
};


export type QueryGetAutomationRuleArgs = {
  id: Scalars['ObjectID']['input'];
};


export type QueryGetAvailableCouponsArgs = {
  input: GetAvailableCouponsInput;
};


export type QueryGetCarryoverSummaryArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type QueryGetCenterAvailabilityArgs = {
  input: CenterAvailabilityInput;
};


export type QueryGetCreditArgs = {
  id: Scalars['ObjectID']['input'];
};


export type QueryGetCreditBalanceArgs = {
  creditId: Scalars['ObjectID']['input'];
};


export type QueryGetCreditsArgs = {
  filter?: InputMaybe<CreditFilter>;
  search?: InputMaybe<Scalars['String']['input']>;
};


export type QueryGetFilteredConsultantsArgs = {
  filter: ConsultantFilterInput;
};


export type QueryGetNotificationsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryGetObjectiveAssessmentRecordArgs = {
  id: Scalars['ObjectID']['input'];
};


export type QueryGetObjectiveAssessmentRecordByReportIdArgs = {
  reportId: Scalars['ObjectID']['input'];
};


export type QueryGetOrganizationAvailabilityArgs = {
  input: OrganizationAvailabilityInput;
};


export type QueryGetPauseHistoryForAdvanceArgs = {
  advanceId: Scalars['ObjectID']['input'];
};


export type QueryGetPauseHistoryForPatientArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type QueryGetPosTransactionArgs = {
  posTransactionId: Scalars['ObjectID']['input'];
};


export type QueryGetRefundPaymentArgs = {
  refundPaymentId: Scalars['ObjectID']['input'];
};


export type QueryGetRepeatUserSlotsArgs = {
  input: RepeatUserSlotsInput;
};


export type QueryGetRuleArgs = {
  seqNo: Scalars['String']['input'];
};


export type QueryGetRuleExecutionLogsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  ruleId: Scalars['ObjectID']['input'];
};


export type QueryGetTestByIdArgs = {
  id: Scalars['ObjectID']['input'];
};


export type QueryGetTestByNameArgs = {
  testName: Scalars['String']['input'];
};


export type QueryGetUserFlagsArgs = {
  userId: Scalars['ObjectID']['input'];
};


export type QueryGoalArgs = {
  goalSetId: Scalars['ObjectID']['input'];
  id: Scalars['ObjectID']['input'];
};


export type QueryGoalLineageArgs = {
  goalId: Scalars['ObjectID']['input'];
};


export type QueryGoalSetArgs = {
  id: Scalars['ObjectID']['input'];
};


export type QueryGoalSetsArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type QueryGoalWithHistoryArgs = {
  goalId: Scalars['ObjectID']['input'];
};


export type QueryHasUserAcceptedPoliciesArgs = {
  userId: Scalars['ObjectID']['input'];
};


export type QueryInvoiceArgs = {
  id: Scalars['ObjectID']['input'];
};


export type QueryInvoicePaymentLinksArgs = {
  invoiceId: Scalars['ObjectID']['input'];
};


export type QueryInvoicePaymentWatchArgs = {
  invoiceId: Scalars['ObjectID']['input'];
};


export type QueryInvoicesArgs = {
  filter: InvoiceFilter;
  pagination?: InputMaybe<CursorPaginationInput>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<InvoiceSortInput>;
};


export type QueryIsPatientActionBlockedArgs = {
  action: Scalars['String']['input'];
  appointmentDate?: InputMaybe<Scalars['Timestamp']['input']>;
  patientId: Scalars['ObjectID']['input'];
};


export type QueryLatestConsentRecordArgs = {
  userId: Scalars['ObjectID']['input'];
};


export type QueryListPosTransactionsArgs = {
  centerId?: InputMaybe<Scalars['ObjectID']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  needsReconciliation?: InputMaybe<Scalars['Boolean']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  patientId?: InputMaybe<Scalars['ObjectID']['input']>;
  status?: InputMaybe<PosTransactionStatus>;
};


export type QueryListRefundPaymentsArgs = {
  centerId?: InputMaybe<Scalars['ObjectID']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  patientId?: InputMaybe<Scalars['ObjectID']['input']>;
};


export type QueryMatchArgs = {
  id: Scalars['ObjectID']['input'];
};


export type QueryMatchesArgs = {
  id?: InputMaybe<Scalars['ObjectID']['input']>;
  stanceId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryMessageTemplateArgs = {
  id: Scalars['ObjectID']['input'];
};


export type QueryMessageTemplateByTypeArgs = {
  type: MessageTemplateType;
};


export type QueryMessageTemplatesArgs = {
  filter?: InputMaybe<MessageTemplateFilter>;
};


export type QueryMyAvailableCouponsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  serviceId?: InputMaybe<Scalars['ObjectID']['input']>;
};


export type QueryMyPromotionalSessionsArgs = {
  patientId: Scalars['ObjectID']['input'];
  serviceId?: InputMaybe<Scalars['ObjectID']['input']>;
};


export type QueryMyReferralCodeArgs = {
  campaignId?: InputMaybe<Scalars['ObjectID']['input']>;
};


export type QueryNewSummariesArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type QueryNpsRatingArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type QueryNpsScoreRequestStatusArgs = {
  appointmentId: Scalars['ObjectID']['input'];
};


export type QueryNpsWeeklySnapshotsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryOrganizationArgs = {
  id: Scalars['ObjectID']['input'];
};


export type QueryPackageLedgerByAdvanceArgs = {
  advanceId: Scalars['ObjectID']['input'];
};


export type QueryPackageLedgerByPatientAndPackageArgs = {
  packageId: Scalars['ObjectID']['input'];
  patientId: Scalars['ObjectID']['input'];
};


export type QueryPackageLedgerForPatientArgs = {
  advanceId: Scalars['ObjectID']['input'];
  patientId: Scalars['ObjectID']['input'];
};


export type QueryPackageSessionBalanceArgs = {
  advanceId: Scalars['ObjectID']['input'];
  patientId?: InputMaybe<Scalars['ObjectID']['input']>;
};


export type QueryPackagesArgs = {
  centerId?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  purchasableOnly?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QueryPatientAdvanceSummariesArgs = {
  filter: AdvanceFilter;
  pagination?: InputMaybe<CursorPaginationInput>;
};


export type QueryPatientAlertArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type QueryPatientAlertsArgs = {
  filter?: InputMaybe<PatientAlertFilter>;
};


export type QueryPatientAppointmentCountArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type QueryPatientByPhoneArgs = {
  phone: Scalars['String']['input'];
};


export type QueryPatientControlsArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type QueryPatientExistsArgs = {
  phone: Scalars['String']['input'];
};


export type QueryPatientFormArgs = {
  id: Scalars['ObjectID']['input'];
};


export type QueryPatientFormsArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type QueryPatientFormsByTypeArgs = {
  formType: FormType;
  patientId: Scalars['ObjectID']['input'];
};


export type QueryPatientPackageBalancesArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type QueryPatientPhaseAnalysesArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type QueryPatientStatsArgs = {
  input: GetPatientStatsInput;
};


export type QueryPatientSummariesArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type QueryPatientSupportMessagesArgs = {
  conversationId: Scalars['String']['input'];
};


export type QueryPolicyByKeyArgs = {
  key: PolicyKey;
};


export type QueryPolicyHistoryArgs = {
  key: PolicyKey;
};


export type QueryPosTransactionWatchArgs = {
  posTransactionId: Scalars['ObjectID']['input'];
};


export type QueryPreferredTimingArgs = {
  id: Scalars['ObjectID']['input'];
};


export type QueryPreferredTimingsArgs = {
  organizationId: Scalars['ObjectID']['input'];
  userId: Scalars['ObjectID']['input'];
};


export type QueryPreviewAdvancePackageUpgradeArgs = {
  advanceId: Scalars['ObjectID']['input'];
  newPackageId: Scalars['ObjectID']['input'];
};


export type QueryPrognosesArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type QueryRazorpayPaymentsArgs = {
  centerId?: InputMaybe<Scalars['ObjectID']['input']>;
  fromDate?: InputMaybe<Scalars['Timestamp']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  toDate?: InputMaybe<Scalars['Timestamp']['input']>;
};


export type QueryReconciliationContextArgs = {
  billingId?: InputMaybe<Scalars['ObjectID']['input']>;
  billingType?: InputMaybe<ReconciliationBillingType>;
  caseId?: InputMaybe<Scalars['ObjectID']['input']>;
};


export type QueryReconciliationQueueArgs = {
  centerIds?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  fromDate: Scalars['Timestamp']['input'];
  page?: InputMaybe<Scalars['Int']['input']>;
  pageSize?: InputMaybe<Scalars['Int']['input']>;
  scenario?: InputMaybe<Scalars['String']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  sortField?: InputMaybe<ReconciliationQueueSortField>;
  sortOrder?: InputMaybe<SortOrder>;
  status?: InputMaybe<Array<ReconciliationRowStatus>>;
  toDate: Scalars['Timestamp']['input'];
};


export type QueryReconciliationStatusesArgs = {
  billingType: ReconciliationBillingType;
  ids: Array<Scalars['ObjectID']['input']>;
};


export type QueryReconciliationSummaryArgs = {
  centerIds?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  fromDate: Scalars['Timestamp']['input'];
  toDate: Scalars['Timestamp']['input'];
};


export type QueryRecordHistoryArgs = {
  targetId: Scalars['ObjectID']['input'];
  targetType: Scalars['String']['input'];
};


export type QueryReferralUsersArgs = {
  externalTypes?: InputMaybe<Array<ExternalType>>;
  pagination?: InputMaybe<CursorPaginationInput>;
  search?: InputMaybe<Scalars['String']['input']>;
  userType?: InputMaybe<UserType>;
};


export type QueryReportArgs = {
  id: Scalars['ObjectID']['input'];
};


export type QueryReportDraftArgs = {
  clientId: Scalars['String']['input'];
  reportId: Scalars['ObjectID']['input'];
};


export type QueryReportsArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type QueryRoleArgs = {
  id: Scalars['ObjectID']['input'];
};


export type QueryRolePermissionsByRoleArgs = {
  role: Scalars['String']['input'];
};


export type QueryScanMultiBookingSlotsArgs = {
  input: MultiBookingScanInput;
};


export type QuerySearchReconciliationCapturesArgs = {
  amount?: InputMaybe<Scalars['Float']['input']>;
  centerIds?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  fromDate: Scalars['Timestamp']['input'];
  search?: InputMaybe<Scalars['String']['input']>;
  toDate: Scalars['Timestamp']['input'];
};


export type QuerySearchReportsArgs = {
  patientId: Scalars['ObjectID']['input'];
  query: Scalars['String']['input'];
};


export type QuerySearchTestsArgs = {
  searchTerm: Scalars['String']['input'];
};


export type QueryServiceArgs = {
  id: Scalars['ObjectID']['input'];
};


export type QueryServicePackageArgs = {
  id: Scalars['ObjectID']['input'];
};


export type QueryServicesArgs = {
  advanceId?: InputMaybe<Scalars['ObjectID']['input']>;
  centerId?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  patientId?: InputMaybe<Scalars['ObjectID']['input']>;
  purchasableOnly?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QueryStatsArgs = {
  input: GetStatsInput;
};


export type QueryStatusEditPermissionsArgs = {
  role: Scalars['String']['input'];
};


export type QuerySupportChatConversationArgs = {
  id: Scalars['String']['input'];
};


export type QuerySupportChatConversationsArgs = {
  status: Scalars['String']['input'];
};


export type QuerySupportChatConversationsByPatientArgs = {
  patientId: Scalars['String']['input'];
};


export type QuerySupportChatUnreadCountByPatientArgs = {
  patientId: Scalars['String']['input'];
};


export type QueryTokenArgs = {
  id: Scalars['ObjectID']['input'];
};


export type QueryTokensArgs = {
  centerId?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
};


export type QueryUserArgs = {
  userId: Scalars['ObjectID']['input'];
};


export type QueryUserPermissionsArgs = {
  scopeId?: InputMaybe<Scalars['ObjectID']['input']>;
  userId: Scalars['ObjectID']['input'];
};


export type QueryUsersArgs = {
  centerId: Array<Scalars['ObjectID']['input']>;
  filter?: InputMaybe<UserFilterInput>;
  pagination?: InputMaybe<CursorPaginationInput>;
  search?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<UserSortInput>;
  userType?: InputMaybe<UserType>;
};


export type QueryValdDataArgs = {
  stanceId: Scalars['String']['input'];
};


export type QueryValdExerciseArgs = {
  exerciseName: Scalars['String']['input'];
  stanceId: Scalars['String']['input'];
};


export type QueryValdExerciseNamesArgs = {
  stanceId: Scalars['String']['input'];
};


export type QueryValidateCouponArgs = {
  input: ValidateCouponInput;
};


export type QueryValidateOnboardingTokenArgs = {
  token: Scalars['String']['input'];
};


export type QueryVerifyAuditIntegrityArgs = {
  from: Scalars['DateTime']['input'];
  to: Scalars['DateTime']['input'];
};


export type QueryWaitlistNotificationHistoryArgs = {
  slotEnd?: InputMaybe<Scalars['Timestamp']['input']>;
  slotStart?: InputMaybe<Scalars['Timestamp']['input']>;
  userId: Scalars['ObjectID']['input'];
};


export type QueryWaitlistQueueArgs = {
  center: Scalars['ObjectID']['input'];
  consultant?: InputMaybe<Scalars['ObjectID']['input']>;
  date?: InputMaybe<Scalars['Timestamp']['input']>;
  designation?: InputMaybe<Scalars['String']['input']>;
  slotEnd: Scalars['Time']['input'];
  slotStart: Scalars['Time']['input'];
};


export type QueryWhatsappConversationLastOpenedAtArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type QueryWhatsappInboundMessagesArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type QueryWhatsappInboundUnreadCountArgs = {
  patientId: Scalars['ObjectID']['input'];
};


export type QueryWhatsappInboundUnreadCountsArgs = {
  patientIds: Array<Scalars['ObjectID']['input']>;
};


export type QueryWhatsappOutboundMessagesArgs = {
  patientId: Scalars['ObjectID']['input'];
};

export type RpeInput = {
  value?: InputMaybe<Scalars['Int']['input']>;
};

export type RpeRecord = {
  __typename?: 'RPERecord';
  value?: Maybe<Scalars['Int']['output']>;
};

export type RazorpayPayment = {
  __typename?: 'RazorpayPayment';
  _id: Scalars['ObjectID']['output'];
  amount: Scalars['Float']['output'];
  center?: Maybe<Center>;
  contact?: Maybe<Scalars['String']['output']>;
  currency?: Maybe<Scalars['String']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  lastSyncedAt: Scalars['Timestamp']['output'];
  method?: Maybe<Scalars['String']['output']>;
  orderId?: Maybe<Scalars['String']['output']>;
  paymentLinkId?: Maybe<Scalars['String']['output']>;
  razorpayCreatedAt: Scalars['Timestamp']['output'];
  razorpayPaymentId: Scalars['String']['output'];
  rrn?: Maybe<Scalars['String']['output']>;
  status: Scalars['String']['output'];
  tid?: Maybe<Scalars['String']['output']>;
};

export type RazorpayPaymentSyncResult = {
  __typename?: 'RazorpayPaymentSyncResult';
  days: Scalars['Int']['output'];
  fetched: Scalars['Int']['output'];
  /** Refresh without a range: the newest-cached-payment watermark it fetched from. */
  since?: Maybe<Scalars['Timestamp']['output']>;
  upserted: Scalars['Int']['output'];
};

export type Receipt = DataRow & {
  __typename?: 'Receipt';
  _id: Scalars['ObjectID']['output'];
  center: Center;
  createdAt: Scalars['Timestamp']['output'];
  isActive: Scalars['Boolean']['output'];
  patient: User;
  payment?: Maybe<PaymentField>;
  seqNo: Scalars['String']['output'];
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

export type RecommendationRecord = {
  __typename?: 'RecommendationRecord';
  frequency?: Maybe<SessionFrequency>;
  plans?: Maybe<Scalars['String']['output']>;
  sessionCount?: Maybe<Scalars['Int']['output']>;
  sessionType?: Maybe<SessionType>;
};

export type RecommendationRecordInput = {
  frequency?: InputMaybe<SessionFrequency>;
  plans?: InputMaybe<Scalars['String']['input']>;
  sessionCount?: InputMaybe<Scalars['Int']['input']>;
  sessionType?: InputMaybe<SessionType>;
};

export type RecommendationRecordInput2 = {
  frequency: SessionFrequency;
  plans?: InputMaybe<Scalars['String']['input']>;
  sessionCount?: InputMaybe<Scalars['Int']['input']>;
  sessionType: SessionType;
};

/** A snapshot of recommendations saved at a point in time */
export type RecommendationSnapshot = {
  __typename?: 'RecommendationSnapshot';
  items: Array<RecommendationRecord>;
  updatedAt?: Maybe<Scalars['Timestamp']['output']>;
};

/** What the single Reconcile icon opens. Decided by the backend, never inferred by the UI. */
export enum ReconciliationAction {
  Attach = 'ATTACH',
  Investigate = 'INVESTIGATE',
  Match = 'MATCH',
  None = 'NONE',
  Repair = 'REPAIR',
  ResolveUnmatched = 'RESOLVE_UNMATCHED',
  View = 'VIEW'
}

export type ReconciliationActionResult = {
  __typename?: 'ReconciliationActionResult';
  caseId: Scalars['ObjectID']['output'];
  revision: Scalars['Int']['output'];
  rowStatus: ReconciliationRowStatus;
  status: Scalars['String']['output'];
};

export type ReconciliationAllocationLeg = {
  __typename?: 'ReconciliationAllocationLeg';
  amount: Scalars['Float']['output'];
  paymentId: Scalars['String']['output'];
};

/** Amount breakdown — token adjustment, split legs, outstanding vs capture. */
export type ReconciliationAmountLeg = {
  __typename?: 'ReconciliationAmountLeg';
  amount: Scalars['Float']['output'];
  label: Scalars['String']['output'];
  paymentId?: Maybe<Scalars['String']['output']>;
};

export type ReconciliationBillingPayment = {
  __typename?: 'ReconciliationBillingPayment';
  amount: Scalars['Float']['output'];
  channel?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['Timestamp']['output']>;
  /** Captured gateway-rail money not yet linked or matched — what a manual Match may reserve. */
  matchable: Scalars['Boolean']['output'];
  mode?: Maybe<Scalars['String']['output']>;
  paymentId: Scalars['String']['output'];
  razorpayPaymentId?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
};

export type ReconciliationBillingStatus = {
  __typename?: 'ReconciliationBillingStatus';
  action: ReconciliationAction;
  anchorAt?: Maybe<Scalars['Timestamp']['output']>;
  billingId: Scalars['ObjectID']['output'];
  /** No completed scan covers this bill yet — run runReconciliationScan around anchorAt to refresh its suggestion. */
  needsScan?: Maybe<Scalars['Boolean']['output']>;
  reason: Scalars['String']['output'];
  status: ReconciliationRowStatus;
};

export type ReconciliationBillingSummary = {
  __typename?: 'ReconciliationBillingSummary';
  amount: Scalars['Float']['output'];
  billingId: Scalars['ObjectID']['output'];
  billingStatus?: Maybe<Scalars['String']['output']>;
  billingType: ReconciliationBillingType;
  centerName?: Maybe<Scalars['String']['output']>;
  channel?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['Timestamp']['output']>;
  /** Sum of this bill's external-money (gateway rail) postings. */
  freshAmount: Scalars['Float']['output'];
  item?: Maybe<Scalars['String']['output']>;
  mode?: Maybe<Scalars['String']['output']>;
  outstanding?: Maybe<Scalars['Float']['output']>;
  patientName?: Maybe<Scalars['String']['output']>;
  payments: Array<ReconciliationBillingPayment>;
  reference?: Maybe<Scalars['String']['output']>;
  tokenDiscount?: Maybe<Scalars['Float']['output']>;
};

export enum ReconciliationBillingType {
  Advance = 'ADVANCE',
  Invoice = 'INVOICE'
}

/** One possible billing record for a captured gateway payment, with its own score and evidence. */
export type ReconciliationCandidate = {
  __typename?: 'ReconciliationCandidate';
  advanceId?: Maybe<Scalars['String']['output']>;
  amount: Scalars['Float']['output'];
  /** Signed seconds: gateway capture − appointment end. */
  appointmentToCaptureSec?: Maybe<Scalars['Int']['output']>;
  candidateId: Scalars['String']['output'];
  /** Signed seconds: posting/record time − gateway capture. */
  captureToPostingSec?: Maybe<Scalars['Int']['output']>;
  centerId?: Maybe<Scalars['String']['output']>;
  centerName?: Maybe<Scalars['String']['output']>;
  channel?: Maybe<Scalars['String']['output']>;
  confidence: Scalars['String']['output'];
  evidence: Array<ReconciliationEvidence>;
  invoiceId?: Maybe<Scalars['String']['output']>;
  /** EXISTING_PAYMENT, SPLIT, PAYMENT_LINK, POS_TRANSACTION, PENDING_INVOICE or PAID_INVOICE. */
  kind: Scalars['String']['output'];
  legs?: Maybe<Array<ReconciliationAmountLeg>>;
  linkSettlementFailed?: Maybe<Scalars['Boolean']['output']>;
  mode?: Maybe<Scalars['String']['output']>;
  note?: Maybe<Scalars['String']['output']>;
  patientId?: Maybe<Scalars['String']['output']>;
  patientName?: Maybe<Scalars['String']['output']>;
  paymentIds: Array<Scalars['String']['output']>;
  paymentLinkId?: Maybe<Scalars['String']['output']>;
  /** POS_TRANSACTION only: the terminal confirmed the charge (SUCCESS) but our own billing flow failed afterwards — real captured money, not a failed/cancelled attempt. */
  posSettlementFailed?: Maybe<Scalars['Boolean']['output']>;
  posTransactionId?: Maybe<Scalars['String']['output']>;
  rank: Scalars['Int']['output'];
  reference?: Maybe<Scalars['String']['output']>;
  score: Scalars['Int']['output'];
  /** Outstanding minus the captured amount — what a credit or token has to cover. */
  shortfall?: Maybe<Scalars['Float']['output']>;
  sourceType?: Maybe<Scalars['String']['output']>;
  timeline: Array<ReconciliationTimelineEvent>;
  title: Scalars['String']['output'];
};

/** A captured gateway payment that could belong to the bill the modal was opened from. */
export type ReconciliationCaptureOption = {
  __typename?: 'ReconciliationCaptureOption';
  amount: Scalars['Float']['output'];
  /** This bill as a candidate of that capture — score, evidence, timing. */
  candidate?: Maybe<ReconciliationCandidate>;
  caseId: Scalars['ObjectID']['output'];
  centerName?: Maybe<Scalars['String']['output']>;
  centerResolution?: Maybe<Scalars['String']['output']>;
  collectionRail?: Maybe<Scalars['String']['output']>;
  flags: Array<Scalars['String']['output']>;
  isTopForCapture: Scalars['Boolean']['output'];
  method?: Maybe<Scalars['String']['output']>;
  occurredAt: Scalars['Timestamp']['output'];
  razorpayPaymentId?: Maybe<Scalars['String']['output']>;
  revision: Scalars['Int']['output'];
  rowStatus: ReconciliationRowStatus;
  terminalReference?: Maybe<Scalars['String']['output']>;
  /** Set when the capture's own top suggestion is a different record. */
  topTitle?: Maybe<Scalars['String']['output']>;
};

export type ReconciliationCaptureSearchResult = {
  __typename?: 'ReconciliationCaptureSearchResult';
  amount: Scalars['Float']['output'];
  caseId: Scalars['ObjectID']['output'];
  centerName?: Maybe<Scalars['String']['output']>;
  method?: Maybe<Scalars['String']['output']>;
  occurredAt: Scalars['Timestamp']['output'];
  proposedReference?: Maybe<Scalars['String']['output']>;
  proposedTitle?: Maybe<Scalars['String']['output']>;
  razorpayPaymentId?: Maybe<Scalars['String']['output']>;
  revision: Scalars['Int']['output'];
  rowStatus: ReconciliationRowStatus;
};

/** Everything the single Reconcile modal needs, decided server-side. */
export type ReconciliationContext = {
  __typename?: 'ReconciliationContext';
  action: ReconciliationAction;
  allocations: Array<ReconciliationAllocationLeg>;
  billCaseId?: Maybe<Scalars['ObjectID']['output']>;
  billing?: Maybe<ReconciliationBillingSummary>;
  /** CASE origin: billing records that could own this capture. */
  candidates: Array<ReconciliationCandidate>;
  discrepancy?: Maybe<ReconciliationDiscrepancy>;
  /** Nearby POS attempts the terminal marked failed, with nothing tying them to this capture — shown as plain facts, never scored or selectable. */
  failedAttempts: Array<ReconciliationFailedAttempt>;
  gateway?: Maybe<ReconciliationGatewaySummary>;
  history: Array<ReconciliationHistoryEntry>;
  localRecords: Array<ReconciliationLocalRecord>;
  /** BILL origin: captures that could belong to this bill. */
  options: Array<ReconciliationCaptureOption>;
  /** BILL when opened from an Invoice/Advance row, CASE from a Reconciliation row. */
  origin: Scalars['String']['output'];
  payerHints: Array<ReconciliationPayerHint>;
  reason?: Maybe<Scalars['String']['output']>;
  resolution?: Maybe<ReconciliationResolution>;
  review?: Maybe<ReconciliationReview>;
  selectedCandidateId?: Maybe<Scalars['String']['output']>;
  status: ReconciliationRowStatus;
  subtitle: Scalars['String']['output'];
  title: Scalars['String']['output'];
};

export type ReconciliationDiscrepancy = {
  __typename?: 'ReconciliationDiscrepancy';
  detail?: Maybe<Scalars['String']['output']>;
  razorpayAmount?: Maybe<Scalars['Float']['output']>;
  razorpayStatus?: Maybe<Scalars['String']['output']>;
  type: Scalars['String']['output'];
};

export type ReconciliationEvidence = {
  __typename?: 'ReconciliationEvidence';
  code: Scalars['String']['output'];
  detail?: Maybe<Scalars['String']['output']>;
  points: Scalars['Int']['output'];
  result: Scalars['String']['output'];
};

/** A POS attempt the terminal itself marked failed/timed out/cancelled, with nothing tying it to this capture — a plain fact, never scored or selectable. */
export type ReconciliationFailedAttempt = {
  __typename?: 'ReconciliationFailedAttempt';
  amount: Scalars['Float']['output'];
  createdAt: Scalars['Timestamp']['output'];
  id: Scalars['String']['output'];
  mode?: Maybe<Scalars['String']['output']>;
  status: Scalars['String']['output'];
};

export type ReconciliationGatewaySummary = {
  __typename?: 'ReconciliationGatewaySummary';
  amount: Scalars['Float']['output'];
  caseId: Scalars['ObjectID']['output'];
  centerName?: Maybe<Scalars['String']['output']>;
  centerResolution?: Maybe<Scalars['String']['output']>;
  collectionRail?: Maybe<Scalars['String']['output']>;
  /** POS device transaction time from an Ezetap "EZ…" reference. */
  deviceAt?: Maybe<Scalars['Timestamp']['output']>;
  /** POS reference on the payment: our PosTransaction id or Ezetap's "EZ…" reference. */
  externalRef?: Maybe<Scalars['String']['output']>;
  flags: Array<Scalars['String']['output']>;
  method?: Maybe<Scalars['String']['output']>;
  occurredAt: Scalars['Timestamp']['output'];
  razorpayPaymentId?: Maybe<Scalars['String']['output']>;
  recordingChannel?: Maybe<Scalars['String']['output']>;
  revision: Scalars['Int']['output'];
  rowStatus: ReconciliationRowStatus;
  ruleVersion?: Maybe<Scalars['String']['output']>;
  scenario: Scalars['String']['output'];
  status: Scalars['String']['output'];
  terminalReference?: Maybe<Scalars['String']['output']>;
};

export type ReconciliationHistoryEntry = {
  __typename?: 'ReconciliationHistoryEntry';
  action: Scalars['String']['output'];
  at: Scalars['Timestamp']['output'];
  byName?: Maybe<Scalars['String']['output']>;
  fromStatus?: Maybe<Scalars['String']['output']>;
  reason?: Maybe<Scalars['String']['output']>;
  toStatus?: Maybe<Scalars['String']['output']>;
};

export type ReconciliationLocalRecord = {
  __typename?: 'ReconciliationLocalRecord';
  amount: Scalars['Float']['output'];
  channel?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['Timestamp']['output']>;
  mode?: Maybe<Scalars['String']['output']>;
  patientId?: Maybe<Scalars['String']['output']>;
  patientName?: Maybe<Scalars['String']['output']>;
  recordId: Scalars['String']['output'];
  recordType: Scalars['String']['output'];
  sourceId?: Maybe<Scalars['String']['output']>;
  sourceSeqNo?: Maybe<Scalars['String']['output']>;
  sourceType?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
};

export type ReconciliationPayerHint = {
  __typename?: 'ReconciliationPayerHint';
  detail?: Maybe<Scalars['String']['output']>;
  patientId: Scalars['String']['output'];
  patientName: Scalars['String']['output'];
  /** CONTACT, APPOINTMENT, CHECKOUT_NOTES, POS_TRANSACTION, PAYMENT_LINK or LINKED_RECORD — a hint only, never proof. */
  source: Scalars['String']['output'];
};

export type ReconciliationQueueItem = {
  __typename?: 'ReconciliationQueueItem';
  _id: Scalars['ObjectID']['output'];
  action: ReconciliationAction;
  amount: Scalars['Float']['output'];
  candidateCount: Scalars['Int']['output'];
  centerName?: Maybe<Scalars['String']['output']>;
  centerResolution?: Maybe<Scalars['String']['output']>;
  collectionRail?: Maybe<Scalars['String']['output']>;
  /** POS device transaction time from an Ezetap "EZ…" reference. */
  deviceAt?: Maybe<Scalars['Timestamp']['output']>;
  discrepancyType?: Maybe<Scalars['String']['output']>;
  flags: Array<Scalars['String']['output']>;
  gatewayMethod?: Maybe<Scalars['String']['output']>;
  occurredAt: Scalars['Timestamp']['output'];
  proposedConfidence?: Maybe<Scalars['String']['output']>;
  proposedReference?: Maybe<Scalars['String']['output']>;
  proposedTitle?: Maybe<Scalars['String']['output']>;
  razorpayPaymentId?: Maybe<Scalars['String']['output']>;
  revision: Scalars['Int']['output'];
  rowStatus: ReconciliationRowStatus;
  scenario: Scalars['String']['output'];
  status: Scalars['String']['output'];
};

export type ReconciliationQueuePage = {
  __typename?: 'ReconciliationQueuePage';
  items: Array<ReconciliationQueueItem>;
  lastScannedAt?: Maybe<Scalars['Timestamp']['output']>;
  page: Scalars['Int']['output'];
  pageSize: Scalars['Int']['output'];
  stale: Scalars['Boolean']['output'];
  total: Scalars['Int']['output'];
};

export enum ReconciliationQueueSortField {
  Amount = 'AMOUNT',
  CapturedAt = 'CAPTURED_AT',
  Priority = 'PRIORITY'
}

export type ReconciliationResolution = {
  __typename?: 'ReconciliationResolution';
  action: Scalars['String']['output'];
  at: Scalars['Timestamp']['output'];
  byName?: Maybe<Scalars['String']['output']>;
  note?: Maybe<Scalars['String']['output']>;
  resultRef?: Maybe<Scalars['String']['output']>;
};

export type ReconciliationResponse = {
  __typename?: 'ReconciliationResponse';
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type ReconciliationReview = {
  __typename?: 'ReconciliationReview';
  candidateId?: Maybe<Scalars['String']['output']>;
  decidedAt: Scalars['Timestamp']['output'];
  decidedByName?: Maybe<Scalars['String']['output']>;
  decision: Scalars['String']['output'];
  previousStatus?: Maybe<Scalars['String']['output']>;
  reason: Scalars['String']['output'];
};

/**
 * Reconciliation status shown on every Invoice, Advance and Reconciliation row.
 * VERIFIED — linked directly (POS transaction, payment link, checkout, stored Razorpay id).
 * SUGGESTED — one suggested match is waiting for review.
 * APPROVED — a reviewer confirmed the match, or a reconcile action settled it.
 * INVESTIGATE — several competing suggestions, a conflict, a discrepancy, or nothing found.
 * NOT_APPLICABLE — no external money to reconcile (package, credit, token, cash, unpaid).
 */
export enum ReconciliationRowStatus {
  Approved = 'APPROVED',
  Investigate = 'INVESTIGATE',
  NotApplicable = 'NOT_APPLICABLE',
  Suggested = 'SUGGESTED',
  Verified = 'VERIFIED'
}

export type ReconciliationScanResult = {
  __typename?: 'ReconciliationScanResult';
  autoResolved: Scalars['Int']['output'];
  conflict: Scalars['Int']['output'];
  created: Scalars['Int']['output'];
  discrepancies: Scalars['Int']['output'];
  durationMs: Scalars['Int']['output'];
  needsReview: Scalars['Int']['output'];
  proposed: Scalars['Int']['output'];
  scanned: Scalars['Int']['output'];
  skippedDecided: Scalars['Int']['output'];
  unchanged: Scalars['Int']['output'];
  unmatched: Scalars['Int']['output'];
  updated: Scalars['Int']['output'];
};

/** The four Billing header cards. Scoped by centre and date range only — table filters never change them. */
export type ReconciliationSummary = {
  __typename?: 'ReconciliationSummary';
  capturedWithoutBillingCount: Scalars['Int']['output'];
  capturedWithoutBillingValue: Scalars['Float']['output'];
  lastScannedAt?: Maybe<Scalars['Timestamp']['output']>;
  paidBillsWithoutVerifiedCount: Scalars['Int']['output'];
  paidBillsWithoutVerifiedValue: Scalars['Float']['output'];
  reconciledCount: Scalars['Int']['output'];
  reconciledValue: Scalars['Float']['output'];
  /** True when the last completed scan covering this range is missing or older than 10 minutes. */
  stale: Scalars['Boolean']['output'];
  suggestedMatchCount: Scalars['Int']['output'];
  suggestedMatchValue: Scalars['Float']['output'];
};

export type ReconciliationTimelineEvent = {
  __typename?: 'ReconciliationTimelineEvent';
  at: Scalars['Timestamp']['output'];
  label: Scalars['String']['output'];
};

export type RecordConsentInput = {
  platform?: InputMaybe<Scalars['String']['input']>;
  userId: Scalars['ObjectID']['input'];
};

export type RecordReconciliationNoteInput = {
  billingId?: InputMaybe<Scalars['ObjectID']['input']>;
  billingType?: InputMaybe<ReconciliationBillingType>;
  caseId?: InputMaybe<Scalars['ObjectID']['input']>;
  /** INVESTIGATE or REPAIR — both only record a note and flag the case (MVP: no auto-fix). */
  kind: Scalars['String']['input'];
  /** Finance confirmed it was handled outside this tool. */
  markResolved?: InputMaybe<Scalars['Boolean']['input']>;
  note: Scalars['String']['input'];
};

export enum RecordType {
  BodyChart = 'BODY_CHART',
  ClinicalDetails = 'CLINICAL_DETAILS',
  Document = 'DOCUMENT',
  Goals = 'GOALS',
  ObjectiveAssessment = 'OBJECTIVE_ASSESSMENT',
  ObjectiveGoals = 'OBJECTIVE_GOALS',
  PatientAdvice = 'PATIENT_ADVICE',
  Plan = 'PLAN',
  ProvisionalDiagnosis = 'PROVISIONAL_DIAGNOSIS',
  Recommendation = 'RECOMMENDATION',
  SubjectiveAssessment = 'SUBJECTIVE_ASSESSMENT'
}

export type Records = {
  __typename?: 'Records';
  advice?: Maybe<AdviceRecord>;
  /**
   * AI-generated patient card — 3 focus priorities + next-session plan.
   * Saved when the clinician accepts or generates the retention card summary.
   */
  aiPatientCard?: Maybe<AiPatientCard>;
  clinicalDetails?: Maybe<ClinicalRecord>;
  doctorsNote?: Maybe<Scalars['String']['output']>;
  document?: Maybe<Array<Maybe<DocumentRecord>>>;
  objectiveAssessment?: Maybe<ObjectiveAssessmentRecord>;
  objectiveGoals?: Maybe<Array<Maybe<ObjectiveGoalRecord>>>;
  patientGoals?: Maybe<PatientGoals>;
  plan?: Maybe<PlanRecord>;
  provisionalDiagnosis?: Maybe<ProvisionalRecord>;
  recommendations?: Maybe<Array<Maybe<RecommendationRecord>>>;
  rpe?: Maybe<RpeRecord>;
  sessionFeedback?: Maybe<SessionFeedback>;
  subjectiveAssessment?: Maybe<SubjectiveRecord>;
  subjectiveGoals?: Maybe<Array<Maybe<SubjectiveGoalRecord>>>;
};

export type RecordsInput = {
  advice?: InputMaybe<AdviceRecordInput>;
  aiPatientCard?: InputMaybe<AiPatientCardInput>;
  clinicalDetails?: InputMaybe<ClinicalRecordInput>;
  doctorsNote?: InputMaybe<Scalars['String']['input']>;
  document?: InputMaybe<Array<InputMaybe<DocumentRecordInput>>>;
  isAccepted?: InputMaybe<Scalars['Boolean']['input']>;
  objectiveAssessment?: InputMaybe<ObjectiveAssessmentInput>;
  objectiveGoals?: InputMaybe<Array<InputMaybe<ObjectiveGoalRecordInput>>>;
  patientGoals?: InputMaybe<PatientGoalsInput>;
  plan?: InputMaybe<PlanRecordInput>;
  provisionalDiagnosis?: InputMaybe<ProvisionalInput>;
  recommendations?: InputMaybe<Array<InputMaybe<RecommendationRecordInput>>>;
  rpe?: InputMaybe<RpeInput>;
  sessionFeedback?: InputMaybe<SessionFeedbackInput>;
  subjectiveAssessment?: InputMaybe<SubjectiveInput>;
  subjectiveGoals?: InputMaybe<Array<InputMaybe<SubjectiveGoalRecordInput>>>;
};

export type Recurrence = {
  __typename?: 'Recurrence';
  endDate: Scalars['Timestamp']['output'];
  rrule: Scalars['String']['output'];
  startDate: Scalars['Timestamp']['output'];
};

/** Recurrence rule for scheduling events. */
export type RecurrenceInput = {
  endDate: Scalars['Timestamp']['input'];
  rrule: Scalars['String']['input'];
  startDate: Scalars['Timestamp']['input'];
};

export type Referral = {
  __typename?: 'Referral';
  name?: Maybe<Scalars['String']['output']>;
  type: ReferralType;
  user?: Maybe<Scalars['ObjectID']['output']>;
};

/** Patient-facing "My Referrals" status — a display read of the lifecycle, not a DB enum. */
export enum ReferralAppStatus {
  Accepted = 'ACCEPTED',
  AwaitingPayment = 'AWAITING_PAYMENT',
  Booked = 'BOOKED',
  Cancelled = 'CANCELLED',
  Completed = 'COMPLETED',
  Credited = 'CREDITED',
  Ineligible = 'INELIGIBLE'
}

export type ReferralConversion = {
  __typename?: 'ReferralConversion';
  campaignId: Scalars['ObjectID']['output'];
  completedAt?: Maybe<Scalars['DateTime']['output']>;
  createdAt: Scalars['DateTime']['output'];
  creditedAt?: Maybe<Scalars['DateTime']['output']>;
  paidAt?: Maybe<Scalars['DateTime']['output']>;
  /** Masked — first name + last initial. Never the referee's full details. */
  refereeName?: Maybe<Scalars['String']['output']>;
  /** Referee's phone number */
  refereePhone?: Maybe<Scalars['String']['output']>;
  status: ReferralAppStatus;
  usageId: Scalars['ObjectID']['output'];
};

/** Referral Form S&C content */
export type ReferralFormSncContent = {
  __typename?: 'ReferralFormSNCContent';
  clearedForImpact?: Maybe<Scalars['Boolean']['output']>;
  injury?: Maybe<Scalars['String']['output']>;
  milestones?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  otherComments?: Maybe<Scalars['String']['output']>;
  planOfAction?: Maybe<Scalars['String']['output']>;
  restrictions?: Maybe<Scalars['String']['output']>;
  sessionsPerWeek?: Maybe<Scalars['Int']['output']>;
  sport?: Maybe<Scalars['String']['output']>;
};

export type ReferralFormSncContentInput = {
  clearedForImpact?: InputMaybe<Scalars['Boolean']['input']>;
  injury?: InputMaybe<Scalars['String']['input']>;
  milestones?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  otherComments?: InputMaybe<Scalars['String']['input']>;
  planOfAction?: InputMaybe<Scalars['String']['input']>;
  restrictions?: InputMaybe<Scalars['String']['input']>;
  sessionsPerWeek?: InputMaybe<Scalars['Int']['input']>;
  sport?: InputMaybe<Scalars['String']['input']>;
};

export type ReferralInput = {
  name?: InputMaybe<Scalars['String']['input']>;
  type: ReferralType;
  user?: InputMaybe<Scalars['ObjectID']['input']>;
};

export type ReferralStats = {
  __typename?: 'ReferralStats';
  /** Number of completed referrals with paid visits */
  completed: Scalars['Int']['output'];
  /** Number of pending referrals */
  pending: Scalars['Int']['output'];
  /** Number of referrals sent */
  referred: Scalars['Int']['output'];
  /** Total credits earned from referrals */
  totalCreditsEarned: Scalars['Float']['output'];
};

export type ReferralSummary = {
  __typename?: 'ReferralSummary';
  /** The real current wallet balance, in paise — a different number from earned. */
  availablePaise: Scalars['Float']['output'];
  /** Lifetime sum of posted (credited) reward events, in paise. */
  earnedPaise: Scalars['Float']['output'];
};

export enum ReferralType {
  Academics = 'ACADEMICS',
  Consultant = 'CONSULTANT',
  Corporate = 'CORPORATE',
  Doctor = 'DOCTOR',
  External = 'EXTERNAL',
  GymTrainer = 'GYM_TRAINER',
  Influencer = 'INFLUENCER',
  Other = 'OTHER',
  Partnership = 'PARTNERSHIP',
  Patient = 'PATIENT',
  RunClub = 'RUN_CLUB'
}

export type RefreshResult = {
  __typename?: 'RefreshResult';
  alertsCreated: Scalars['Int']['output'];
  alertsRemoved: Scalars['Int']['output'];
  errors: Scalars['Int']['output'];
  patientsProcessed: Scalars['Int']['output'];
};

/**
 * A refund payment record — identical shape to Payment, stored in its own
 * `refundPayments` collection instead of `payments` so refunds don't mix with
 * regular payment records.
 */
export type RefundPayment = DataRow & {
  __typename?: 'RefundPayment';
  _id: Scalars['ObjectID']['output'];
  amount: Scalars['Float']['output'];
  center: Center;
  createdAt: Scalars['Timestamp']['output'];
  isActive: Scalars['Boolean']['output'];
  mode: PaymentMode;
  notes?: Maybe<Scalars['String']['output']>;
  organization: Organization;
  patient: User;
  razorpayPaymentId?: Maybe<Scalars['String']['output']>;
  source: Source;
  status: PaymentStatus;
  subSource?: Maybe<SubSource>;
  transactionId?: Maybe<Scalars['String']['output']>;
  type: PaymentType;
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

export type RegisterDeviceTokenInput = {
  appVersion?: InputMaybe<Scalars['String']['input']>;
  centerId: Scalars['ObjectID']['input'];
  deviceId: Scalars['String']['input'];
  platform: PushPlatform;
  token: Scalars['String']['input'];
};

export type RegistrationOtpVerification = {
  __typename?: 'RegistrationOTPVerification';
  email?: Maybe<Scalars['String']['output']>;
  phone?: Maybe<Scalars['String']['output']>;
  /** Unix epoch (ms) at which the postVerifyToken expires. */
  postVerifyExpiresAt: Scalars['Timestamp']['output'];
  /**
   * Short-lived token to exchange for an AuthenticatedSession via
   * loginAfterRegistration once the patient record has been created.
   */
  postVerifyToken: Scalars['String']['output'];
  verified: Scalars['Boolean']['output'];
};

/**
 * Why a code was rejected — surfaced to the booking widget so it can show a
 * specific, honest reason instead of a generic "invalid code".
 */
export enum RejectReason {
  AlreadyRedeemed = 'ALREADY_REDEEMED',
  AlreadyReserved = 'ALREADY_RESERVED',
  CampaignInactive = 'CAMPAIGN_INACTIVE',
  CapExhausted = 'CAP_EXHAUSTED',
  CodeInactive = 'CODE_INACTIVE',
  OutsideValidity = 'OUTSIDE_VALIDITY',
  PatientIneligible = 'PATIENT_INELIGIBLE',
  SelfReferral = 'SELF_REFERRAL',
  StackingConflict = 'STACKING_CONFLICT',
  UnknownCode = 'UNKNOWN_CODE',
  WrongCenter = 'WRONG_CENTER',
  WrongService = 'WRONG_SERVICE'
}

export type RepeatUserSlotsInput = {
  centerId: Scalars['ObjectID']['input'];
  consultantId?: InputMaybe<Scalars['ObjectID']['input']>;
  deliveryMode?: InputMaybe<Scalars['String']['input']>;
  designation?: InputMaybe<Scalars['String']['input']>;
  endDate: Scalars['Timestamp']['input'];
  /** When set, returns no slots if this patient is blocked from booking. */
  patientId?: InputMaybe<Scalars['ObjectID']['input']>;
  startDate: Scalars['Timestamp']['input'];
};

export type Report = DataRow & {
  __typename?: 'Report';
  _id: Scalars['ObjectID']['output'];
  agentReport?: Maybe<AgentReport>;
  appointment?: Maybe<Appointment>;
  createdAt: Scalars['Timestamp']['output'];
  isActive: Scalars['Boolean']['output'];
  isAssessment?: Maybe<Scalars['Boolean']['output']>;
  isFirstAssessment: Scalars['Boolean']['output'];
  patient: User;
  pdf?: Maybe<Scalars['String']['output']>;
  records: Records;
  seqNo: Scalars['String']['output'];
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

export type ReportDataStatus = {
  __typename?: 'ReportDataStatus';
  filledSections: Array<Scalars['String']['output']>;
  isFilled: Scalars['Boolean']['output'];
  missingSections: Array<Scalars['String']['output']>;
};

/**
 * Server-side draft of a clinical report form (first assessment or follow-up).
 * One draft per report per browser. `clientId` is the id that browser keeps in
 * localStorage, so people on the same account and different laptops do not share
 * a draft. Reading and writing still require a signed-in clinician.
 */
export type ReportDraft = {
  __typename?: 'ReportDraft';
  _id: Scalars['ObjectID']['output'];
  /** Browser id from localStorage. Drafts are loaded and saved with this id. */
  clientId: Scalars['String']['output'];
  createdAt: Scalars['Timestamp']['output'];
  formSource?: Maybe<Scalars['String']['output']>;
  patientId?: Maybe<Scalars['ObjectID']['output']>;
  /** RecordsInput-shaped JSON blob matching NewReportForm state. */
  payload: Scalars['JSON']['output'];
  reportId: Scalars['ObjectID']['output'];
  updatedAt: Scalars['Timestamp']['output'];
};

export type ResetPasswordInput = {
  newPassword: Scalars['String']['input'];
  phone: Scalars['String']['input'];
  resetCode: Scalars['String']['input'];
  token: Scalars['String']['input'];
};

export type ResetPasswordWithOtpInput = {
  /** New password (min 8 characters). */
  newPassword: Scalars['String']['input'];
  /** OTP the user received over email/SMS. */
  otp: Scalars['String']['input'];
  /** Token issued by sendPasswordResetOTP. */
  token: Scalars['String']['input'];
};

export enum ResistanceLevel {
  Heavy = 'HEAVY',
  Light = 'LIGHT',
  Moderate = 'MODERATE'
}

export type ResolveUnmatchedCaptureInput = {
  caseId: Scalars['ObjectID']['input'];
  centerId?: InputMaybe<Scalars['ObjectID']['input']>;
  date?: InputMaybe<Scalars['Timestamp']['input']>;
  expectedRevision?: InputMaybe<Scalars['Int']['input']>;
  idempotencyKey?: InputMaybe<Scalars['String']['input']>;
  notes?: InputMaybe<Scalars['String']['input']>;
  patientId?: InputMaybe<Scalars['ObjectID']['input']>;
  reason: Scalars['String']['input'];
  /** CREATE_ADVANCE or KEEP_UNRESOLVED. Creating an invoice happens in the invoice form, then attachReconciliationCapture. */
  resolution: Scalars['String']['input'];
};

export enum Resource {
  Advance = 'ADVANCE',
  Appointment = 'APPOINTMENT',
  Availability = 'AVAILABILITY',
  Campaign = 'CAMPAIGN',
  Consultant = 'CONSULTANT',
  Dashboard = 'DASHBOARD',
  Inventory = 'INVENTORY',
  Invoice = 'INVOICE',
  Patient = 'PATIENT',
  PatientDocuments = 'PATIENT_DOCUMENTS',
  PatientForms = 'PATIENT_FORMS',
  PatientGoals = 'PATIENT_GOALS',
  PatientProfile = 'PATIENT_PROFILE',
  PatientReports = 'PATIENT_REPORTS',
  PatientStatus = 'PATIENT_STATUS',
  PatientTimeline = 'PATIENT_TIMELINE',
  PatientVald = 'PATIENT_VALD',
  Payment = 'PAYMENT',
  Prescription = 'PRESCRIPTION',
  Reconciliation = 'RECONCILIATION',
  ReconciliationEngine = 'RECONCILIATION_ENGINE',
  Report = 'REPORT',
  Settings = 'SETTINGS',
  Staff = 'STAFF',
  StaffSchedule = 'STAFF_SCHEDULE'
}

/** Role based access control types */
export type Role = DataRow & {
  __typename?: 'Role';
  _id: Scalars['ObjectID']['output'];
  createdAt: Scalars['Timestamp']['output'];
  description?: Maybe<Scalars['String']['output']>;
  isActive: Scalars['Boolean']['output'];
  isSystemRole: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  permissions: Array<Permission>;
  scope: Scope;
  scopeType: ScopeType;
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

export type RolePermission = {
  __typename?: 'RolePermission';
  _id: Scalars['ObjectID']['output'];
  action: Array<Action>;
  createdAt: Scalars['DateTime']['output'];
  isActive: Scalars['Boolean']['output'];
  resource: Resource;
  role: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type Rule = {
  __typename?: 'Rule';
  _id: Scalars['ObjectID']['output'];
  appliedAfterDate?: Maybe<Scalars['Timestamp']['output']>;
  conditions: Scalars['JSON']['output'];
  createdAt: Scalars['Timestamp']['output'];
  description: Scalars['String']['output'];
  /** Last IST day this rule raises new alerts (inclusive). Alerts raised earlier stay until resolved. */
  endDate?: Maybe<Scalars['Timestamp']['output']>;
  isActive: Scalars['Boolean']['output'];
  priority: Scalars['Int']['output'];
  relatedTab?: Maybe<Scalars['String']['output']>;
  ruleName: Scalars['String']['output'];
  seqNo: Scalars['String']['output'];
  severity: RuleSeverity;
  /** First IST day this rule raises new alerts (inclusive). Null = no start limit. */
  startDate?: Maybe<Scalars['Timestamp']['output']>;
  updatedAt: Scalars['Timestamp']['output'];
};

export enum RuleActionType {
  /** Apply a patient control restriction. params: { type: ControlType, reason: String, expiresAt?: Timestamp } */
  ApplyPatientControl = 'APPLY_PATIENT_CONTROL',
  CreateAdvance = 'CREATE_ADVANCE',
  CreateCancellationFeeInvoice = 'CREATE_CANCELLATION_FEE_INVOICE',
  CreateCredit = 'CREATE_CREDIT',
  /** Lift all controls of a given type. params: { type: ControlType } */
  LiftPatientControl = 'LIFT_PATIENT_CONTROL',
  SendNotification = 'SEND_NOTIFICATION'
}

export enum RuleConditionType {
  AppointmentMediumIs = 'APPOINTMENT_MEDIUM_IS',
  AppointmentTimeBetween = 'APPOINTMENT_TIME_BETWEEN',
  CancellationStatusIs = 'CANCELLATION_STATUS_IS',
  CenterIs = 'CENTER_IS',
  IsFirstAssessment = 'IS_FIRST_ASSESSMENT',
  PatientCategoryIs = 'PATIENT_CATEGORY_IS',
  /** True when the patient has NOT yet accepted the active policy consent. */
  PatientHasNotAcceptedConsent = 'PATIENT_HAS_NOT_ACCEPTED_CONSENT',
  /** True when the patient has NOT yet submitted the intake form (FRM-01). */
  PatientHasNotSubmittedIntakeForm = 'PATIENT_HAS_NOT_SUBMITTED_INTAKE_FORM',
  PatientHasPackage = 'PATIENT_HAS_PACKAGE',
  PatientIsReferral = 'PATIENT_IS_REFERRAL',
  PaymentPaidByPackage = 'PAYMENT_PAID_BY_PACKAGE',
  /** True when the report being saved was created on or after a cutoff date. params: { afterDate: String } e.g. "2026-08-01". Use with APPLY_PATIENT_CONTROL + BLOCK_REPORT_UPDATES to lock reports from a specific date onwards. */
  ReportCreatedAfter = 'REPORT_CREATED_AFTER',
  /** True when the report being saved matches a specific type. params: { type: "FIRST_ASSESSMENT" | "FOLLOW_UP" }. Use to scope BLOCK_REPORT_UPDATES to only first assessments or only follow-ups. */
  ReportTypeIs = 'REPORT_TYPE_IS'
}

export enum RuleEvent {
  AppointmentBooked = 'APPOINTMENT_BOOKED',
  AppointmentCancelled = 'APPOINTMENT_CANCELLED',
  PatientCreated = 'PATIENT_CREATED',
  PaymentCompleted = 'PAYMENT_COMPLETED',
  /** Fired when a consultant saves or updates a report record. */
  ReportUpdated = 'REPORT_UPDATED'
}

export type RuleExecutionAction = {
  __typename?: 'RuleExecutionAction';
  details?: Maybe<Scalars['JSON']['output']>;
  result: Scalars['String']['output'];
  type: RuleActionType;
};

export type RuleExecutionLog = {
  __typename?: 'RuleExecutionLog';
  _id: Scalars['ObjectID']['output'];
  actionsTaken: Array<RuleExecutionAction>;
  createdAt: Scalars['Timestamp']['output'];
  event: RuleEvent;
  patientId: Scalars['ObjectID']['output'];
  ruleId: Scalars['ObjectID']['output'];
  ruleName: Scalars['String']['output'];
  triggeredBy: Scalars['ObjectID']['output'];
};

export enum RuleSeverity {
  Red = 'RED',
  Yellow = 'YELLOW'
}

export type Scope = Center | Organization;

export enum ScopeType {
  Center = 'Center',
  Organization = 'Organization'
}

export type SendAppointmentEmailInput = {
  amount: Scalars['Float']['input'];
  centerAddress: Scalars['String']['input'];
  centerLocation?: InputMaybe<Scalars['String']['input']>;
  centerName: Scalars['String']['input'];
  centerPhone: Scalars['String']['input'];
  date: Scalars['String']['input'];
  email: Scalars['String']['input'];
  endDateTime?: InputMaybe<Scalars['String']['input']>;
  isOnlineAssessment?: InputMaybe<Scalars['Boolean']['input']>;
  meetingLink?: InputMaybe<Scalars['String']['input']>;
  patientName: Scalars['String']['input'];
  startDateTime?: InputMaybe<Scalars['String']['input']>;
  time: Scalars['String']['input'];
  treatmentName: Scalars['String']['input'];
};

export type SendConsultantMeetInviteInput = {
  consultantEmail: Scalars['String']['input'];
  consultantName: Scalars['String']['input'];
  date: Scalars['String']['input'];
  endDateTime: Scalars['String']['input'];
  meetingLink?: InputMaybe<Scalars['String']['input']>;
  patientName: Scalars['String']['input'];
  startDateTime: Scalars['String']['input'];
  time: Scalars['String']['input'];
  treatmentName: Scalars['String']['input'];
};

export enum SensorBodyTag {
  Biceps = 'BICEPS',
  Central = 'CENTRAL',
  Forearm = 'FOREARM',
  Shin = 'SHIN',
  Thigh = 'THIGH'
}

export enum SensorBodyType {
  LowerPartSensors = 'LOWER_PART_SENSORS',
  UpperPartSensors = 'UPPER_PART_SENSORS'
}

export type Service = DataRow & {
  __typename?: 'Service';
  _id: Scalars['ObjectID']['output'];
  allowOnlineBooking: Scalars['Boolean']['output'];
  allowOnlineDelivery: Scalars['Boolean']['output'];
  centers: Array<Center>;
  createdAt: Scalars['Timestamp']['output'];
  description?: Maybe<Scalars['String']['output']>;
  doneBy?: Maybe<Array<Designation>>;
  duration: Scalars['Int']['output'];
  externalName: Scalars['String']['output'];
  isActive: Scalars['Boolean']['output'];
  isNewUserService: Scalars['Boolean']['output'];
  isPrePaid: Scalars['Boolean']['output'];
  /** When false, service stays usable for billing/packages but is hidden from new-sale pickers. Defaults to true when unset. */
  isPurchasable?: Maybe<Scalars['Boolean']['output']>;
  name: Scalars['String']['output'];
  organization: Organization;
  price: Scalars['Float']['output'];
  seqNo: Scalars['String']['output'];
  tokenAmount?: Maybe<Scalars['Float']['output']>;
  updatedAt: Scalars['Timestamp']['output'];
  version: Scalars['Int']['output'];
};

export type Session = DataRow & {
  __typename?: 'Session';
  _id: Scalars['ObjectID']['output'];
  createdAt: Scalars['Timestamp']['output'];
  isActive: Scalars['Boolean']['output'];
  isCurrentSession: Scalars['Boolean']['output'];
  lastActive: Scalars['Timestamp']['output'];
  refreshToken: Scalars['String']['output'];
  updatedAt: Scalars['Timestamp']['output'];
  user: User;
  version: Scalars['Int']['output'];
};

/**
 * Staff-recorded session feedback (weekly-feedback-completion PRD). NPRS is
 * required for Physio, optional for S&C; GROC is Physio-only; Perceived
 * Progress is S&C-only — enforced by the rule-engine per the report's
 * consultant designation, not by this schema.
 */
export type SessionFeedback = {
  __typename?: 'SessionFeedback';
  groc?: Maybe<GrocRecord>;
  nprs?: Maybe<NprsRecord>;
  perceivedProgress?: Maybe<PerceivedProgressRecord>;
};

export type SessionFeedbackInput = {
  groc?: InputMaybe<GrocInput>;
  nprs?: InputMaybe<NprsInput>;
  perceivedProgress?: InputMaybe<PerceivedProgressInput>;
};

export enum SessionFrequency {
  Daily = 'DAILY',
  Monthly = 'MONTHLY',
  OneTime = 'ONE_TIME',
  Weekly = 'WEEKLY'
}

/** A single history entry embedded inside PackageLedger. */
export type SessionHistoryEntry = {
  __typename?: 'SessionHistoryEntry';
  _id: Scalars['ObjectID']['output'];
  /** Set on DEBIT / CANCEL entries */
  appointment?: Maybe<Appointment>;
  /** Running balance after this entry */
  balanceAfter: Scalars['Int']['output'];
  date: Scalars['Timestamp']['output'];
  /** Set on DEBIT entries */
  invoice?: Maybe<Invoice>;
  notes?: Maybe<Scalars['String']['output']>;
  /** Number of sessions affected (always ≥ 1) */
  sessions: Scalars['Int']['output'];
  type: SessionTransactionType;
};

/** Transaction types embedded inside a PackageLedger history entry. */
export enum SessionTransactionType {
  /** Session returned — appointment cancelled */
  Cancel = 'CANCEL',
  /** Sessions granted — package purchased or allocation updated */
  Credit = 'CREDIT',
  /** Sessions consumed — invoice quantity paid via this package */
  Debit = 'DEBIT'
}

export enum SessionType {
  GroupFormats = 'GROUP_FORMATS',
  HomeExercisePlan = 'HOME_EXERCISE_PLAN',
  InCenterPhysiotherapy = 'IN_CENTER_PHYSIOTHERAPY',
  InCenterSnc = 'IN_CENTER_SNC',
  OnlineOneOnOnePhysiotherapy = 'ONLINE_ONE_ON_ONE_PHYSIOTHERAPY',
  OnlineOneOnOneSnc = 'ONLINE_ONE_ON_ONE_SNC',
  Physiotherapy = 'PHYSIOTHERAPY',
  SportsMassageTherapy = 'SPORTS_MASSAGE_THERAPY',
  StrengthAndConditioning = 'STRENGTH_AND_CONDITIONING'
}

export type ShareLink = {
  __typename?: 'ShareLink';
  /** Channel the link is for (whatsapp, sms, instagram, facebook) */
  channel: Scalars['String']['output'];
  code: Scalars['String']['output'];
  /** Timestamp when link was created */
  createdAt: Scalars['DateTime']['output'];
  /** Full URL with UTM parameters */
  fullUrl: Scalars['String']['output'];
  /** Shortened URL for sharing */
  shortUrl: Scalars['String']['output'];
};

export type ShortLink = {
  __typename?: 'ShortLink';
  code: Scalars['String']['output'];
  expiresAt?: Maybe<Scalars['Timestamp']['output']>;
  longUrl: Scalars['String']['output'];
  url: Scalars['String']['output'];
};

export enum ShortLinkType {
  AdvanceReceipt = 'advance_receipt',
  AppointmentConfirmation = 'appointment_confirmation',
  /** Assessment report PDF — public URL is stance.health/a/{code}. */
  AssessmentReport = 'assessment_report',
  Consent = 'consent',
  InvoiceReceipt = 'invoice_receipt',
  Onboarding = 'onboarding'
}

export type SignUpInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  password?: InputMaybe<Scalars['String']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
  userType: UserType;
};

/** Slot Lock - Prevents concurrent booking conflicts */
export type SlotLock = {
  __typename?: 'SlotLock';
  _id: Scalars['ObjectID']['output'];
  center: Scalars['ObjectID']['output'];
  expiresAt: Scalars['Timestamp']['output'];
  lockedAt: Scalars['Timestamp']['output'];
  lockedBy: User;
  slotEnd: Scalars['Timestamp']['output'];
  slotStart: Scalars['Timestamp']['output'];
};

export type SortInput = {
  field: Scalars['String']['input'];
  order?: InputMaybe<SortOrder>;
};

export enum SortOrder {
  Asc = 'ASC',
  Desc = 'DESC'
}

export type Source = Advance | Credit | Invoice | Payment;

export enum Specialization {
  Acute = 'Acute',
  Athlete = 'Athlete',
  Chronic = 'Chronic',
  Fitness = 'Fitness',
  Physiotherapy = 'Physiotherapy',
  Surgical = 'Surgical'
}

export enum StabilityFactor {
  Moderate = 'MODERATE',
  Stable = 'STABLE',
  Unstable = 'UNSTABLE',
  VeryStable = 'VERY_STABLE',
  VeryUnstable = 'VERY_UNSTABLE'
}

/** Staff type definition */
export type Staff = {
  __typename?: 'Staff';
  centers: Array<Center>;
  firstName: Scalars['String']['output'];
  lastName?: Maybe<Scalars['String']['output']>;
  organization: Organization;
  profilePicture?: Maybe<Scalars['String']['output']>;
};

export type Stats = {
  __typename?: 'Stats';
  newPatients: Scalars['Int']['output'];
  overduePayments: Scalars['Float']['output'];
  overduePaymentsCount: Scalars['Int']['output'];
  pendingPayments: Scalars['Float']['output'];
  pendingPaymentsCount: Scalars['Int']['output'];
  revenue: Scalars['Float']['output'];
  totalPatients: Scalars['Int']['output'];
};

/**
 * Controls whether a role can edit (change status of) a patient
 * whose current status is `status`.
 */
export type StatusEditPermission = {
  __typename?: 'StatusEditPermission';
  canEdit: Scalars['Boolean']['output'];
  role: Scalars['String']['output'];
  status: PatientStatus;
};

export type StrengthAsymmetry = {
  __typename?: 'StrengthAsymmetry';
  deficit_percentage?: Maybe<Scalars['Float']['output']>;
  left_value?: Maybe<Scalars['Float']['output']>;
  lsi_percentage?: Maybe<Scalars['Float']['output']>;
  muscle_group?: Maybe<Scalars['String']['output']>;
  right_value?: Maybe<Scalars['Float']['output']>;
  test_date?: Maybe<Scalars['String']['output']>;
};

export type SubSource = Credit | Package;

export type SubjectiveGoalInput = {
  goal: Scalars['String']['input'];
  priority: Scalars['Int']['input'];
  targetDate: Scalars['Timestamp']['input'];
};

export type SubjectiveGoalRecord = {
  __typename?: 'SubjectiveGoalRecord';
  goal?: Maybe<Scalars['String']['output']>;
  goalType?: Maybe<Scalars['String']['output']>;
  targetDate?: Maybe<Scalars['Timestamp']['output']>;
};

export type SubjectiveGoalRecordInput = {
  goal?: InputMaybe<Scalars['String']['input']>;
  goalType?: InputMaybe<Scalars['String']['input']>;
  targetDate?: InputMaybe<Scalars['Timestamp']['input']>;
};

export type SubjectiveInput = {
  assessment?: InputMaybe<Scalars['String']['input']>;
};

export type SubjectiveRecord = {
  __typename?: 'SubjectiveRecord';
  assessment?: Maybe<Scalars['String']['output']>;
};

export type SubmitUserFeedbackInput = {
  appointmentId?: InputMaybe<Scalars['String']['input']>;
  message: Scalars['String']['input'];
  userEmail?: InputMaybe<Scalars['String']['input']>;
  userName?: InputMaybe<Scalars['String']['input']>;
  userPhone?: InputMaybe<Scalars['String']['input']>;
};

export type Subscription = {
  __typename?: 'Subscription';
  /** Fires when a pending package/advance payment link is marked paid. */
  advancePaymentUpdated: AdvancePaymentWatch;
  alertUpdated: PatientAlert;
  /** Fires when a payment link for this invoice is marked paid. */
  invoicePaymentUpdated: InvoicePaymentWatch;
};


export type SubscriptionAdvancePaymentUpdatedArgs = {
  paymentLinkId: Scalars['ObjectID']['input'];
};


export type SubscriptionInvoicePaymentUpdatedArgs = {
  invoiceId: Scalars['ObjectID']['input'];
};

export type SupportChatConversation = {
  __typename?: 'SupportChatConversation';
  assigneeName?: Maybe<Scalars['String']['output']>;
  contactName: Scalars['String']['output'];
  id: Scalars['String']['output'];
  lastMessage: Scalars['String']['output'];
  status: Scalars['String']['output'];
  unreadCount: Scalars['Int']['output'];
  updatedAt: Scalars['String']['output'];
};

export type SupportChatConversationDetails = {
  __typename?: 'SupportChatConversationDetails';
  conversation: SupportChatConversation;
  messages: Array<SupportChatMessage>;
};

export type SupportChatIdentity = {
  __typename?: 'SupportChatIdentity';
  baseUrl: Scalars['String']['output'];
  contactIdentifier: Scalars['String']['output'];
  identifierHash: Scalars['String']['output'];
  inboxIdentifier: Scalars['String']['output'];
  name: Scalars['String']['output'];
};

export type SupportChatMessage = {
  __typename?: 'SupportChatMessage';
  content: Scalars['String']['output'];
  createdAt: Scalars['String']['output'];
  id: Scalars['String']['output'];
  senderName: Scalars['String']['output'];
  senderType: Scalars['String']['output'];
};

export enum TestCategory {
  Clinical = 'CLINICAL',
  MobilityFlexibility = 'MOBILITY_FLEXIBILITY'
}

export type TimeSlot = {
  __typename?: 'TimeSlot';
  endTime: Scalars['Time']['output'];
  startTime: Scalars['Time']['output'];
};

/** Extra params for BLOCK_TIME_SLOTS — a recurring weekly window. */
export type TimeSlotParams = {
  __typename?: 'TimeSlotParams';
  /** 0 = Sunday … 6 = Saturday */
  dayOfWeek: Scalars['Int']['output'];
  /** 24-hour hour at which the block ends (exclusive, 1-24). */
  endHour: Scalars['Int']['output'];
  /** 24-hour hour at which the block starts (0-23). */
  startHour: Scalars['Int']['output'];
};

export type TimeSlotParamsInput = {
  /** 0 = Sunday … 6 = Saturday */
  dayOfWeek: Scalars['Int']['input'];
  endHour: Scalars['Int']['input'];
  startHour: Scalars['Int']['input'];
};

export type Token = DataRow & {
  __typename?: 'Token';
  _id: Scalars['ObjectID']['output'];
  centers: Array<Center>;
  createdAt: Scalars['Timestamp']['output'];
  description?: Maybe<Scalars['String']['output']>;
  isActive: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  organization: Organization;
  seqNo: Scalars['String']['output'];
  updatedAt: Scalars['Timestamp']['output'];
  validityDays: Scalars['Int']['output'];
  version: Scalars['Int']['output'];
};

export type TokenAdvanceResult = {
  __typename?: 'TokenAdvanceResult';
  advance: Advance;
  receipt?: Maybe<Receipt>;
  tokenAmount: Scalars['Float']['output'];
};

export type TokenData = {
  __typename?: 'TokenData';
  balanceAmount: Scalars['Float']['output'];
  service: Service;
  serviceAmount: Scalars['Float']['output'];
};

export type TokenDataInput = {
  balanceAmount: Scalars['Float']['input'];
  service: Scalars['ObjectID']['input'];
  serviceAmount: Scalars['Float']['input'];
};

export enum TransactionType {
  Credit = 'CREDIT',
  Debit = 'DEBIT'
}

export type UpdateAdvanceInput = {
  /** Items that need to be updated */
  items?: InputMaybe<Array<ItemsInput>>;
};

export type UpdateAgentReportInput = {
  assessment?: InputMaybe<AgentAssessmentInput>;
  firstAssessment?: InputMaybe<AgentFirstAssessmentInput>;
  physio?: InputMaybe<Array<InputMaybe<AgentPhysioInput>>>;
  snc?: InputMaybe<Array<InputMaybe<AgentSncInput>>>;
};

export type UpdateAppointmentEventInput = {
  endTime?: InputMaybe<Scalars['Timestamp']['input']>;
  startTime?: InputMaybe<Scalars['Timestamp']['input']>;
};

export type UpdateAppointmentInput = {
  cancellationNote?: InputMaybe<Scalars['String']['input']>;
  cancellationReason?: InputMaybe<CancellationReason>;
  cancelledBy?: InputMaybe<Scalars['ObjectID']['input']>;
  consultant?: InputMaybe<Scalars['ObjectID']['input']>;
  event?: InputMaybe<UpdateAppointmentEventInput>;
  eventAttendees?: InputMaybe<Array<InputMaybe<Scalars['ObjectID']['input']>>>;
  medium?: InputMaybe<AppointmentMedium>;
  meetingLink?: InputMaybe<Scalars['String']['input']>;
  notes?: InputMaybe<Scalars['String']['input']>;
  promotion?: InputMaybe<AppointmentPromotionInput>;
  rescheduledFrom?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  rescheduledTo?: InputMaybe<Scalars['ObjectID']['input']>;
  status?: InputMaybe<AppointmentStatus>;
  treatment?: InputMaybe<Scalars['ObjectID']['input']>;
  visitType?: InputMaybe<AppointmentVisitType>;
};

export type UpdateAutomationRuleInput = {
  actions?: InputMaybe<Array<AutomationRuleActionInput>>;
  conditions?: InputMaybe<Array<AutomationRuleConditionInput>>;
  description?: InputMaybe<Scalars['String']['input']>;
  event?: InputMaybe<RuleEvent>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateAvailabilityEventInput = {
  availabilityStatus?: InputMaybe<AvailabilityStatus>;
  endTime?: InputMaybe<Scalars['Time']['input']>;
  isAvailable?: InputMaybe<Scalars['Boolean']['input']>;
  startTime?: InputMaybe<Scalars['Time']['input']>;
};

export type UpdateCampaignInput = {
  benefit?: InputMaybe<Scalars['JSON']['input']>;
  centers?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  communication?: InputMaybe<CampaignCommunicationInput>;
  description?: InputMaybe<Scalars['String']['input']>;
  distribution?: InputMaybe<CampaignDistributionInput>;
  eligibility?: InputMaybe<CampaignEligibilityInput>;
  endDate?: InputMaybe<Scalars['DateTime']['input']>;
  excludedServices?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  limits?: InputMaybe<CampaignLimitsInput>;
  mechanism?: InputMaybe<BenefitMechanism>;
  name?: InputMaybe<Scalars['String']['input']>;
  notes?: InputMaybe<Scalars['String']['input']>;
  objective?: InputMaybe<CampaignObjective>;
  partnerNotes?: InputMaybe<Scalars['String']['input']>;
  services?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  slug?: InputMaybe<Scalars['String']['input']>;
  stackingAllowed?: InputMaybe<Scalars['Boolean']['input']>;
  startDate?: InputMaybe<Scalars['DateTime']['input']>;
  termsAndConditions?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateCenterInput = {
  address?: InputMaybe<AddressInput>;
  email?: InputMaybe<Scalars['String']['input']>;
  googleReviewLink?: InputMaybe<Scalars['URL']['input']>;
  isOnline?: InputMaybe<Scalars['Boolean']['input']>;
  location?: InputMaybe<Scalars['URL']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  phone: Scalars['String']['input'];
  posDeviceId?: InputMaybe<Scalars['String']['input']>;
  posDeviceOs?: InputMaybe<PosDeviceOs>;
  posTerminalId?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateConsultantInput = {
  allowOnlineBooking?: InputMaybe<Scalars['Boolean']['input']>;
  allowOnlineDelivery?: InputMaybe<DeliveryMode>;
  bio?: InputMaybe<Scalars['String']['input']>;
  centers?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  designation?: InputMaybe<Designation>;
  dob?: InputMaybe<Scalars['Timestamp']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  gender?: InputMaybe<Gender>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  location?: InputMaybe<AddressInput>;
  phone: Scalars['String']['input'];
  profilePicture?: InputMaybe<Scalars['String']['input']>;
  services?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  specialization?: InputMaybe<Specialization>;
};

export type UpdateEventInput = {
  /** Description of the event. */
  description?: InputMaybe<Scalars['String']['input']>;
  /** Recurrence rule for the event. */
  recurrenceRule?: InputMaybe<RecurrenceInput>;
  /** Title of the event. */
  title?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateExternalUserInput = {
  address?: InputMaybe<Scalars['String']['input']>;
  centers?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  city?: InputMaybe<Scalars['String']['input']>;
  dob?: InputMaybe<Scalars['Timestamp']['input']>;
  doctorId?: InputMaybe<Scalars['ObjectID']['input']>;
  doctorName?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  externalType?: InputMaybe<ExternalType>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  gender?: InputMaybe<Gender>;
  internalNotes?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  licenseNo?: InputMaybe<Scalars['String']['input']>;
  linkedPatients?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  organisationName?: InputMaybe<Scalars['String']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
  profilePicture?: InputMaybe<Scalars['String']['input']>;
  specialisation?: InputMaybe<Scalars['String']['input']>;
  yearsOfExperience?: InputMaybe<Scalars['Int']['input']>;
};

export type UpdateGoalInput = {
  achievements?: InputMaybe<Array<CreateGoalAchievementInput>>;
  category?: InputMaybe<GoalCategory>;
  customExerciseName?: InputMaybe<Scalars['String']['input']>;
  exercise?: InputMaybe<Scalars['ObjectID']['input']>;
  goalId?: InputMaybe<Scalars['ObjectID']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isReverseProgress?: InputMaybe<Scalars['Boolean']['input']>;
  maxTarget?: InputMaybe<Scalars['Float']['input']>;
  minTarget?: InputMaybe<Scalars['Float']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  notes?: InputMaybe<Scalars['String']['input']>;
  priority?: InputMaybe<Scalars['Int']['input']>;
  status?: InputMaybe<GoalStatus>;
  targetDate?: InputMaybe<Scalars['Timestamp']['input']>;
  unit?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateGoalSetInput = {
  goals?: InputMaybe<Array<UpdateGoalInput>>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<GoalStatus>;
};

export type UpdateInvoiceInput = {
  appointment?: InputMaybe<Scalars['ObjectID']['input']>;
  items?: InputMaybe<Array<CreateInvoiceItemInput>>;
  payment?: InputMaybe<PaymentFieldInput>;
};

/** Input for updating a message template */
export type UpdateMessageTemplateInput = {
  content?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isDefault?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  placeholders?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type UpdateOrganizationInput = {
  address?: InputMaybe<AddressInput>;
  brandName?: InputMaybe<Scalars['String']['input']>;
  companyName?: InputMaybe<Scalars['String']['input']>;
  gstNumber?: InputMaybe<Scalars['String']['input']>;
  logo?: InputMaybe<Scalars['URL']['input']>;
  panNumber?: InputMaybe<Scalars['String']['input']>;
  posAppKey?: InputMaybe<Scalars['String']['input']>;
  posEnvironment?: InputMaybe<PosEnvironment>;
  posOrgCode?: InputMaybe<Scalars['String']['input']>;
  posUsername?: InputMaybe<Scalars['String']['input']>;
  socialLinks?: InputMaybe<Array<InputMaybe<Scalars['URL']['input']>>>;
};

export type UpdatePackageInput = {
  centers?: InputMaybe<Array<InputMaybe<Scalars['ObjectID']['input']>>>;
  description?: InputMaybe<Scalars['String']['input']>;
  externalName?: InputMaybe<Scalars['String']['input']>;
  isMultiUser?: InputMaybe<Scalars['Boolean']['input']>;
  isPurchasable?: InputMaybe<Scalars['Boolean']['input']>;
  maxUsers?: InputMaybe<Scalars['Int']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  organization?: InputMaybe<Scalars['ObjectID']['input']>;
  price?: InputMaybe<Scalars['Float']['input']>;
  services?: InputMaybe<Array<InputMaybe<Scalars['ObjectID']['input']>>>;
  /** Number of sessions included in this package. Null = unlimited. */
  sessionCount?: InputMaybe<Scalars['Int']['input']>;
  /** Price per individual session. Set explicitly for multi-user packages. */
  sessionPrice?: InputMaybe<Scalars['Int']['input']>;
  validity?: InputMaybe<Scalars['Int']['input']>;
};

export type UpdatePasswordInput = {
  currentPassword: Scalars['String']['input'];
  newPassword: Scalars['String']['input'];
  userId: Scalars['ObjectID']['input'];
};

export type UpdatePatient = {
  bio?: InputMaybe<Scalars['String']['input']>;
  category?: InputMaybe<PatientCategory>;
  centers?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  cohort?: InputMaybe<PatientCohort>;
  consultant?: InputMaybe<Scalars['ObjectID']['input']>;
  dob?: InputMaybe<Scalars['Timestamp']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  gender?: InputMaybe<Gender>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  organization?: InputMaybe<Scalars['ObjectID']['input']>;
  patientType?: InputMaybe<PatientType>;
  /** Epoch ms scheduled resume date — stored when pausing a patient (status=PAUSED) */
  pauseEndDate?: InputMaybe<Scalars['Timestamp']['input']>;
  /** Epoch ms pause start date — stored when pausing a patient (status=PAUSED) */
  pauseStartDate?: InputMaybe<Scalars['Timestamp']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
  profilePicture?: InputMaybe<Scalars['String']['input']>;
  referral?: InputMaybe<ReferralInput>;
  status?: InputMaybe<PatientStatus>;
};

export type UpdatePatientFormInput = {
  content: ReferralFormSncContentInput;
};

export type UpdatePreferredTimingInput = {
  /** Optional preferred center IDs */
  centers?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  /** Optional preferred consultant ID (legacy single consultant support) */
  consultant?: InputMaybe<Scalars['ObjectID']['input']>;
  /** Optional preferred consultant IDs (supports multiple consultant selection) */
  consultants?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  /** Optional designation preference (e.g., "SNC", "Physio") */
  designation?: InputMaybe<Scalars['String']['input']>;
  /** End time in HHMM format (e.g., 900 for 9:00 AM) */
  endTime?: InputMaybe<Scalars['Time']['input']>;
  /** Optional explicit expiry timestamp (milliseconds) */
  expiresAt?: InputMaybe<Scalars['Timestamp']['input']>;
  /** Active status (for soft delete/deactivation) */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  /** Priority for ordering preferences */
  priority?: InputMaybe<PreferredTimingPriority>;
  /** Recurrence rule for recurring preferences */
  recurrenceRule?: InputMaybe<RecurrenceInput>;
  /** Start time in HHMM format (e.g., 700 for 7:00 AM) */
  startTime?: InputMaybe<Scalars['Time']['input']>;
};

export type UpdateRoleInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  permissions?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  scope: Scalars['ObjectID']['input'];
  scopeType: ScopeType;
};

export type UpdateRolePermissionInput = {
  action: Array<Action>;
};

export type UpdateRuleInput = {
  appliedAfterDate?: InputMaybe<Scalars['Timestamp']['input']>;
  conditions?: InputMaybe<Scalars['JSON']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  /** Last IST day this rule raises new alerts (inclusive). Alerts raised earlier stay until resolved. */
  endDate?: InputMaybe<Scalars['Timestamp']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  priority?: InputMaybe<Scalars['Int']['input']>;
  relatedTab?: InputMaybe<Scalars['String']['input']>;
  ruleName?: InputMaybe<Scalars['String']['input']>;
  severity?: InputMaybe<RuleSeverity>;
  /** First IST day this rule raises new alerts (inclusive). Null = no start limit. */
  startDate?: InputMaybe<Scalars['Timestamp']['input']>;
};

export type UpdateServiceInput = {
  allowOnlineBooking?: InputMaybe<Scalars['Boolean']['input']>;
  allowOnlineDelivery?: InputMaybe<Scalars['Boolean']['input']>;
  centers?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  description?: InputMaybe<Scalars['String']['input']>;
  doneBy?: InputMaybe<Array<Designation>>;
  duration?: InputMaybe<Scalars['Int']['input']>;
  externalName?: InputMaybe<Scalars['String']['input']>;
  isNewUserService?: InputMaybe<Scalars['Boolean']['input']>;
  isPrePaid?: InputMaybe<Scalars['Boolean']['input']>;
  isPurchasable?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['Float']['input']>;
  tokenAmount?: InputMaybe<Scalars['Float']['input']>;
};

export type UpdateStaffInput = {
  centers?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  email?: InputMaybe<Scalars['String']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
  profilePicture?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateTokenInput = {
  centers?: InputMaybe<Array<Scalars['ObjectID']['input']>>;
  description?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  validityDays?: InputMaybe<Scalars['Int']['input']>;
};

export type UpgradeAdvancePackageInput = {
  newPackageId: Scalars['ObjectID']['input'];
  payment?: InputMaybe<UpgradeAdvancePackagePaymentInput>;
};

export type UpgradeAdvancePackagePaymentInput = {
  amount: Scalars['Float']['input'];
  mode: PaymentMode;
  transactionId?: InputMaybe<Scalars['String']['input']>;
};

export type UpsertMatchInput = {
  associatedOutputId?: InputMaybe<Array<Scalars['String']['input']>>;
  associatedRunscribeId?: InputMaybe<Array<Scalars['String']['input']>>;
  associatedValdId?: InputMaybe<Array<Scalars['String']['input']>>;
  dateOfBirth?: InputMaybe<Scalars['String']['input']>;
  lastRecordedUtc?: InputMaybe<Scalars['Timestamp']['input']>;
  outputFullName?: InputMaybe<Scalars['String']['input']>;
  runscribeFullName?: InputMaybe<Scalars['String']['input']>;
  savedResponse?: InputMaybe<MatchResponseInput>;
  sex?: InputMaybe<Scalars['String']['input']>;
  stanceFullName?: InputMaybe<Scalars['String']['input']>;
  stanceId: Scalars['String']['input'];
  valdFullName?: InputMaybe<Scalars['String']['input']>;
  valdSyncId?: InputMaybe<Scalars['String']['input']>;
};

/** On `coupon_usages.status` — the usage lifecycle (capture through reward). */
export enum UsageStatus {
  Applied = 'APPLIED',
  Cancelled = 'CANCELLED',
  Captured = 'CAPTURED',
  Expired = 'EXPIRED',
  Ineligible = 'INELIGIBLE',
  Redeemed = 'REDEEMED',
  Released = 'RELEASED',
  Reversed = 'REVERSED',
  Rewarded = 'REWARDED'
}

export type User = DataRow & {
  __typename?: 'User';
  _id: Scalars['ObjectID']['output'];
  createdAt: Scalars['Timestamp']['output'];
  email?: Maybe<Scalars['String']['output']>;
  isActive: Scalars['Boolean']['output'];
  phone: Scalars['String']['output'];
  profileData?: Maybe<ProfileData>;
  seqNo: Scalars['String']['output'];
  updatedAt: Scalars['Timestamp']['output'];
  userType: UserType;
  version: Scalars['Int']['output'];
};

export type UserFilterInput = {
  designation?: InputMaybe<Scalars['String']['input']>;
  referralType?: InputMaybe<ReferralType>;
  status?: InputMaybe<PatientStatus>;
};

export type UserFlag = {
  __typename?: 'UserFlag';
  _id: Scalars['ObjectID']['output'];
  createdAt: Scalars['Timestamp']['output'];
  description: Scalars['String']['output'];
  /** Consultant designation(s) this flag is about (e.g. Physiotherapist, SNC_Coach). Empty when not tied to sessions. */
  designations?: Maybe<Array<Scalars['String']['output']>>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  priority: Scalars['Int']['output'];
  relatedTab?: Maybe<Scalars['String']['output']>;
  resolvedAt?: Maybe<Scalars['Timestamp']['output']>;
  ruleName: Scalars['String']['output'];
  seqNo: Scalars['String']['output'];
  severity: RuleSeverity;
  status: FlagStatus;
  triggerDate: Scalars['Timestamp']['output'];
  updatedAt: Scalars['Timestamp']['output'];
  userId: Scalars['String']['output'];
};

/** User permissions bound to a specific scope */
export type UserPermissions = DataRow & {
  __typename?: 'UserPermissions';
  _id: Scalars['ObjectID']['output'];
  createdAt: Scalars['Timestamp']['output'];
  isActive: Scalars['Boolean']['output'];
  permissions: Array<Permission>;
  scope: Scope;
  scopeType: ScopeType;
  updatedAt: Scalars['Timestamp']['output'];
  user: User;
  version: Scalars['Int']['output'];
};

export enum UserSortField {
  CreatedAt = 'CREATED_AT',
  FirstName = 'FIRST_NAME',
  LastName = 'LAST_NAME',
  SeqNo = 'SEQ_NO',
  UpdatedAt = 'UPDATED_AT'
}

export type UserSortInput = {
  field: UserSortField;
  order?: InputMaybe<SortOrder>;
};

/** Available user types in the system */
export enum UserType {
  Admin = 'ADMIN',
  CenterHead = 'CENTER_HEAD',
  Consultant = 'CONSULTANT',
  External = 'EXTERNAL',
  Patient = 'PATIENT',
  Staff = 'STAFF'
}

export type ValdData = {
  __typename?: 'ValdData';
  _id: Scalars['ObjectID']['output'];
  createdAt: Scalars['Timestamp']['output'];
  dynamo?: Maybe<Scalars['JSON']['output']>;
  exercise_count: Scalars['Int']['output'];
  forceDeck?: Maybe<Scalars['JSON']['output']>;
  forceFrame?: Maybe<Scalars['JSON']['output']>;
  is_dynamo: Scalars['Boolean']['output'];
  is_forcedeck: Scalars['Boolean']['output'];
  is_forceframe: Scalars['Boolean']['output'];
  lastRecordedUtc?: Maybe<Scalars['Timestamp']['output']>;
  stanceId: Scalars['String']['output'];
  updatedAt: Scalars['Timestamp']['output'];
};

export type ValdDynamoData = {
  __typename?: 'ValdDynamoData';
  handStrengthData?: Maybe<Scalars['JSON']['output']>;
};

export type ValdExercise = {
  __typename?: 'ValdExercise';
  data: Scalars['JSON']['output'];
  deviceType: Scalars['String']['output'];
  exerciseName: Scalars['String']['output'];
};

export type ValdExerciseData = {
  __typename?: 'ValdExerciseData';
  data: Scalars['JSON']['output'];
  graph: Scalars['JSON']['output'];
  /** Canonical post-sync stamp (dev schema). */
  sessionDate?: Maybe<Scalars['String']['output']>;
  /** Legacy multi-session list; prefer sessionDate when present. */
  sessionDates?: Maybe<Array<Scalars['String']['output']>>;
};

export type ValdExerciseGraphData = {
  __typename?: 'ValdExerciseGraphData';
  avg_asym?: Maybe<Scalars['Float']['output']>;
  avg_left?: Maybe<Scalars['Float']['output']>;
  avg_right?: Maybe<Scalars['Float']['output']>;
  color: Scalars['String']['output'];
  graph_type: Scalars['String']['output'];
  max_asym?: Maybe<Scalars['Float']['output']>;
  max_left?: Maybe<Scalars['Float']['output']>;
  max_right?: Maybe<Scalars['Float']['output']>;
  unit: Scalars['String']['output'];
  x_axis_entities: Array<Scalars['String']['output']>;
  y_axis_entities_asym?: Maybe<Array<Scalars['Float']['output']>>;
  y_axis_entities_left?: Maybe<Array<Scalars['Float']['output']>>;
  y_axis_entities_right?: Maybe<Array<Scalars['Float']['output']>>;
  y_axis_label: Scalars['String']['output'];
};

export type ValdExerciseMetadata = {
  __typename?: 'ValdExerciseMetadata';
  /** Short name for the patient app. Staff views keep displayName. */
  appDisplayName?: Maybe<Scalars['String']['output']>;
  bodyPart?: Maybe<Scalars['String']['output']>;
  category?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  deviceType?: Maybe<Scalars['String']['output']>;
  displayName: Scalars['String']['output'];
  key: Scalars['String']['output'];
  metrics?: Maybe<Array<Maybe<MetricDetail>>>;
};

export type ValdExerciseMetric = {
  __typename?: 'ValdExerciseMetric';
  avg: Scalars['Float']['output'];
  max: Scalars['Float']['output'];
  values: Array<Scalars['Float']['output']>;
};

export type ValdExerciseMetricData = {
  __typename?: 'ValdExerciseMetricData';
  asym?: Maybe<ValdExerciseMetric>;
  left?: Maybe<ValdExerciseMetric>;
  right?: Maybe<ValdExerciseMetric>;
};

export type ValidateCouponInput = {
  appointmentId?: InputMaybe<Scalars['ObjectID']['input']>;
  centerId?: InputMaybe<Scalars['ObjectID']['input']>;
  code: Scalars['String']['input'];
  /** Price of the eligible line, in paise — used to compute the quote. */
  invoiceAmountPaise?: InputMaybe<Scalars['Float']['input']>;
  patientId?: InputMaybe<Scalars['ObjectID']['input']>;
  serviceId?: InputMaybe<Scalars['ObjectID']['input']>;
};

export type VerifyEmailChangeInput = {
  email: Scalars['String']['input'];
  otp: Scalars['String']['input'];
  token: Scalars['String']['input'];
  userId: Scalars['ObjectID']['input'];
};

export type VerifyEmailOtpInput = {
  email: Scalars['String']['input'];
  otp: Scalars['String']['input'];
  token: Scalars['String']['input'];
};

export type VerifyOtpInput = {
  otp: Scalars['String']['input'];
  phone: Scalars['String']['input'];
  token: Scalars['String']['input'];
};

/** Waitlist Notification Log - Audit trail of notifications */
export type WaitlistNotificationLog = DataRow & {
  __typename?: 'WaitlistNotificationLog';
  _id: Scalars['ObjectID']['output'];
  createdAt: Scalars['Timestamp']['output'];
  isActive: Scalars['Boolean']['output'];
  /** Optional notes */
  notes?: Maybe<Scalars['String']['output']>;
  /** Preferred timing slot that matched */
  preferredTiming: PreferredTimingSlot;
  /** Timestamp when the notification was sent/attempted */
  sentAt?: Maybe<Scalars['Timestamp']['output']>;
  /** Slot end timestamp */
  slotEnd: Scalars['Timestamp']['output'];
  /** Slot start timestamp */
  slotStart: Scalars['Timestamp']['output'];
  /** Notification status */
  status: NotificationStatus;
  updatedAt: Scalars['Timestamp']['output'];
  /** User who was notified */
  user: User;
  version: Scalars['Int']['output'];
};

/** Waitlist Queue Entry - Dynamic queue generated for a slot */
export type WaitlistQueueEntry = {
  __typename?: 'WaitlistQueueEntry';
  /** Center ID */
  center: Center;
  /** Optional consultant ID */
  consultant?: Maybe<User>;
  /** Optional designation */
  designation?: Maybe<Scalars['String']['output']>;
  /** Queue of users ordered by priority */
  queue: Array<WaitlistQueueUser>;
  /** Slot end time in HHMM format (e.g., 945 for 9:45 AM) */
  slotEnd: Scalars['Time']['output'];
  /** Slot start time in HHMM format (e.g., 900 for 9:00 AM) */
  slotStart: Scalars['Time']['output'];
  /** Total number of users in queue */
  totalUsers: Scalars['Int']['output'];
};

/** User entry in waitlist queue */
export type WaitlistQueueUser = {
  __typename?: 'WaitlistQueueUser';
  /** Position in queue (1-based) */
  position: Scalars['Int']['output'];
  /** Preferred timing slot that matched */
  preferredTiming: PreferredTimingSlot;
  /** Priority in queue (higher = earlier) */
  priority: Scalars['Int']['output'];
  /** User (Patient) in the queue */
  user: User;
};

export type WaiveInvoiceInput = {
  /** Optional free-text notes explaining the waiver decision */
  notes?: InputMaybe<Scalars['String']['input']>;
  /** Reason for waiving the cancellation fee — required */
  reason: WaiverReason;
};

/**
 * Reason a cancellation-fee invoice was waived. Captured at waiver time
 * and stored permanently on the invoice for audit purposes.
 */
export enum WaiverReason {
  /** Center was at fault (e.g. consultant changed slots) */
  CenterAtFault = 'CENTER_AT_FAULT',
  /** First-time offence — goodwill gesture */
  GoodwillFirstOffence = 'GOODWILL_FIRST_OFFENCE',
  /** Approved by management for commercial / VIP reasons */
  ManagementApproval = 'MANAGEMENT_APPROVAL',
  /** Medical emergency on the patient's side */
  MedicalEmergency = 'MEDICAL_EMERGENCY',
  /** Other reason — details in the notes field */
  Other = 'OTHER',
  /** Patient was not informed of cancellation policy */
  PatientNotInformed = 'PATIENT_NOT_INFORMED',
  /** Technical or system error caused the cancellation */
  SystemError = 'SYSTEM_ERROR'
}

/**
 * First-party web attribution data captured by the website tracking layer.
 * Populated when a booking originates from www.stance.health or the landing pages.
 */
export type WebTrackingData = {
  __typename?: 'WebTrackingData';
  /** Stance permanent anonymous visitor ID (per browser) */
  anonymousId?: Maybe<Scalars['String']['output']>;
  /** Creative asset ID */
  assetId?: Maybe<Scalars['String']['output']>;
  /** Full booking URL including all params at the moment of booking */
  bookingUrl?: Maybe<Scalars['String']['output']>;
  /** Meta click ID derived from fbclid (_fbc cookie) */
  fbc?: Maybe<Scalars['String']['output']>;
  /** Meta browser ID (_fbp cookie) */
  fbp?: Maybe<Scalars['String']['output']>;
  /** GA4 web client ID */
  gaClientId?: Maybe<Scalars['String']['output']>;
  /** Google Ads conversion linker */
  gclAu?: Maybe<Scalars['String']['output']>;
  /** Google click ID (gclid param) */
  gclid?: Maybe<Scalars['String']['output']>;
  /** Landing page path — first page the visitor hit */
  landingPage?: Maybe<Scalars['String']['output']>;
  /** Ad placement */
  placement?: Maybe<Scalars['String']['output']>;
  /** HTTP referrer at booking time */
  referrer?: Maybe<Scalars['String']['output']>;
  /** 30-min session ID */
  sessionId?: Maybe<Scalars['String']['output']>;
  /** UTM ad group */
  utmAdgroup?: Maybe<Scalars['String']['output']>;
  /** UTM campaign */
  utmCampaign?: Maybe<Scalars['String']['output']>;
  /** UTM content */
  utmContent?: Maybe<Scalars['String']['output']>;
  /** UTM device */
  utmDevice?: Maybe<Scalars['String']['output']>;
  /** UTM keyword match type */
  utmMatchtype?: Maybe<Scalars['String']['output']>;
  /** UTM medium */
  utmMedium?: Maybe<Scalars['String']['output']>;
  /** UTM network */
  utmNetwork?: Maybe<Scalars['String']['output']>;
  /** Last Stance page before this booking, e.g. "/" or "/services". */
  utmReferer?: Maybe<Scalars['String']['output']>;
  /** UTM source */
  utmSource?: Maybe<Scalars['String']['output']>;
  /** UTM term */
  utmTerm?: Maybe<Scalars['String']['output']>;
  /** Linked WebVisitor document ID */
  webVisitorId?: Maybe<Scalars['ObjectID']['output']>;
};

export type WebTrackingInput = {
  anonymousId?: InputMaybe<Scalars['String']['input']>;
  assetId?: InputMaybe<Scalars['String']['input']>;
  bookingUrl?: InputMaybe<Scalars['String']['input']>;
  fbc?: InputMaybe<Scalars['String']['input']>;
  fbp?: InputMaybe<Scalars['String']['input']>;
  gaClientId?: InputMaybe<Scalars['String']['input']>;
  gclAu?: InputMaybe<Scalars['String']['input']>;
  gclid?: InputMaybe<Scalars['String']['input']>;
  landingPage?: InputMaybe<Scalars['String']['input']>;
  placement?: InputMaybe<Scalars['String']['input']>;
  referrer?: InputMaybe<Scalars['String']['input']>;
  sessionId?: InputMaybe<Scalars['String']['input']>;
  utmAdgroup?: InputMaybe<Scalars['String']['input']>;
  utmCampaign?: InputMaybe<Scalars['String']['input']>;
  utmContent?: InputMaybe<Scalars['String']['input']>;
  utmDevice?: InputMaybe<Scalars['String']['input']>;
  utmMatchtype?: InputMaybe<Scalars['String']['input']>;
  utmMedium?: InputMaybe<Scalars['String']['input']>;
  utmNetwork?: InputMaybe<Scalars['String']['input']>;
  /** Last Stance page before this booking, e.g. "/" or "/services". */
  utmReferer?: InputMaybe<Scalars['String']['input']>;
  utmSource?: InputMaybe<Scalars['String']['input']>;
  utmTerm?: InputMaybe<Scalars['String']['input']>;
};

export type WebhookResponse = {
  __typename?: 'WebhookResponse';
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

/**
 * A single inbound WhatsApp message from a patient — a button tap,
 * free-text reply, or WhatsApp Flow / Form submission.
 */
export type WhatsAppInboundMessage = {
  __typename?: 'WhatsAppInboundMessage';
  _id: Scalars['ObjectID']['output'];
  /** For button_reply: text of the button the patient tapped */
  buttonText?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['Timestamp']['output'];
  /** Parsed WhatsApp Flow response, when present */
  flowResponse?: Maybe<Scalars['JSON']['output']>;
  /** Interakt ID of the outbound message this inbound message replied to */
  inReplyToInteraktMessageId?: Maybe<Scalars['String']['output']>;
  /** Interakt ID of the inbound patient message */
  interaktMessageId?: Maybe<Scalars['String']['output']>;
  /** For text: the free text the patient typed */
  messageText?: Maybe<Scalars['String']['output']>;
  /** Mongo outbound message ID matched from Interakt message_context.id */
  outboundMessageId?: Maybe<Scalars['ObjectID']['output']>;
  /** Purpose of the outbound message this is a reply to */
  outboundPurpose?: Maybe<Scalars['String']['output']>;
  /** Template name of the outbound message this is a reply to */
  outboundTemplateName?: Maybe<Scalars['String']['output']>;
  phone: Scalars['String']['output'];
  /** Raw Interakt webhook payload */
  rawPayload?: Maybe<Scalars['JSON']['output']>;
  receivedAt: Scalars['Timestamp']['output'];
  /** Message type: button_reply | text | flow_response | unknown */
  type: Scalars['String']['output'];
};

export type WhatsAppInboundUnreadCountItem = {
  __typename?: 'WhatsAppInboundUnreadCountItem';
  count: Scalars['Int']['output'];
  patientId: Scalars['ObjectID']['output'];
};

/** Snapshot of the retention card content at the time of send. */
export type WhatsAppOutboundCardData = {
  __typename?: 'WhatsAppOutboundCardData';
  diagnosis?: Maybe<Scalars['String']['output']>;
  goals?: Maybe<Array<Scalars['String']['output']>>;
  headerImageUrl?: Maybe<Scalars['String']['output']>;
  nextSessionPlan?: Maybe<Scalars['String']['output']>;
  recommendedPlan?: Maybe<Scalars['String']['output']>;
  reportId?: Maybe<Scalars['String']['output']>;
  top3ActionAreas?: Maybe<Array<Scalars['String']['output']>>;
};

/**
 * A single outbound WhatsApp message sent to a patient.
 * Covers appointment reminders, confirmations, retention campaigns (D0–D7),
 * invoice/advance receipts, and any other template send.
 */
export type WhatsAppOutboundMessage = {
  __typename?: 'WhatsAppOutboundMessage';
  _id: Scalars['ObjectID']['output'];
  /** Substitution values used in the template body — [patientName, consultantName, ...] */
  bodyValues?: Maybe<Array<Scalars['String']['output']>>;
  /** Retention card data snapshot — only set for D0/D1/D3 retention messages */
  cardData?: Maybe<WhatsAppOutboundCardData>;
  /** UTC timestamp when the patient clicked a CTA button */
  clickedAt?: Maybe<Scalars['Timestamp']['output']>;
  createdAt: Scalars['Timestamp']['output'];
  /** UTC timestamp when Interakt confirmed delivery to the device */
  deliveredAt?: Maybe<Scalars['Timestamp']['output']>;
  /** Error detail when status is FAILED */
  error?: Maybe<Scalars['String']['output']>;
  /** Interakt message ID — used to match delivery status webhooks */
  interaktMessageId?: Maybe<Scalars['String']['output']>;
  /** Digits-only phone number the message was sent to */
  phone: Scalars['String']['output'];
  /**
   * Stable logical purpose — used to categorise messages across template renames.
   * Examples: APPOINTMENT_REMINDER, RETENTION_DAY0, APPOINTMENT_CONFIRMATION
   */
  purpose: Scalars['String']['output'];
  /** UTC timestamp when the patient read / opened the message */
  readAt?: Maybe<Scalars['Timestamp']['output']>;
  /** Full Interakt request payload without authorization headers */
  requestPayload?: Maybe<Scalars['JSON']['output']>;
  /** Raw parsed Interakt response */
  response?: Maybe<Scalars['JSON']['output']>;
  /** UTC timestamp when the message was sent / claimed */
  sentAt: Scalars['Timestamp']['output'];
  /** Human-readable IST send time, e.g. "11 Sep 2026, 01:05:30 pm IST"  */
  sentAtIst: Scalars['String']['output'];
  /** 'API' = we initiated the send. 'CAMPAIGN' = Interakt's own campaign/workflow engine sent it. */
  source: Scalars['String']['output'];
  /** Current delivery status */
  status: Scalars['String']['output'];
  /** Interakt template name, e.g. retention_day0_v1 */
  templateName: Scalars['String']['output'];
  /** Staff/consultant who manually triggered this send, if any (e.g. clicked the NPS/CSAT icon). */
  triggeredBy?: Maybe<Scalars['ObjectID']['output']>;
  updatedAt: Scalars['Timestamp']['output'];
};

export type CreateOrderMutationVariables = Exact<{
  input: CreateOrderInput;
}>;


export type CreateOrderMutation = { __typename?: 'Mutation', createOrder: { __typename?: 'Order', _id: any, razorpayOrderId: string } };

export type UpdateOrderNewUserOfflineMutationVariables = Exact<{
  orderId: Scalars['ObjectID']['input'];
}>;


export type UpdateOrderNewUserOfflineMutation = { __typename?: 'Mutation', updateOrder: { __typename?: 'Order', _id: any, status: OrderStatus, invoice?: { __typename?: 'Invoice', _id: any } | null, payment?: { __typename?: 'Payment', razorpayPaymentId?: string | null } | null } };

export type VerifyPaymentMutationVariables = Exact<{
  orderId: Scalars['ObjectID']['input'];
  razorpayPaymentId: Scalars['String']['input'];
}>;


export type VerifyPaymentMutation = { __typename?: 'Mutation', verifyPayment: { __typename?: 'WebhookResponse', success: boolean, message?: string | null } };

export type UpdatePatientMutationVariables = Exact<{
  patientId: Scalars['ObjectID']['input'];
  input: UpdatePatient;
}>;


export type UpdatePatientMutation = { __typename?: 'Mutation', updatePatient: { __typename?: 'User', _id: any, profileData?: { __typename?: 'Consultant' } | { __typename?: 'External' } | { __typename?: 'Patient', centers: Array<{ __typename?: 'Center', _id: any, name: string }> } | { __typename?: 'Staff' } | null } };

export type GetCentersQueryVariables = Exact<{ [key: string]: never; }>;


export type GetCentersQuery = { __typename?: 'Query', centers: Array<{ __typename?: 'Center', _id: any, name: string }> };

export type UpdateOrderNewUserOnlineMutationVariables = Exact<{
  orderId: Scalars['ObjectID']['input'];
}>;


export type UpdateOrderNewUserOnlineMutation = { __typename?: 'Mutation', updateOrder: { __typename?: 'Order', _id: any, status: OrderStatus, invoice?: { __typename?: 'Invoice', _id: any } | null, payment?: { __typename?: 'Payment', razorpayPaymentId?: string | null } | null } };

export type UpdateOrderRepeatUserOnlineMutationVariables = Exact<{
  orderId: Scalars['ObjectID']['input'];
}>;


export type UpdateOrderRepeatUserOnlineMutation = { __typename?: 'Mutation', updateOrder: { __typename?: 'Order', _id: any, status: OrderStatus, invoice?: { __typename?: 'Invoice', _id: any } | null, payment?: { __typename?: 'Payment', razorpayPaymentId?: string | null } | null } };

export type UpdateOrderMutationVariables = Exact<{
  orderId: Scalars['ObjectID']['input'];
}>;


export type UpdateOrderMutation = { __typename?: 'Mutation', updateOrder: { __typename?: 'Order', _id: any, status: OrderStatus, razorpayOrderId: string, payment?: { __typename?: 'Payment', razorpayPaymentId?: string | null } | null } };


export const CreateOrderDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateOrder"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreateOrderInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createOrder"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"razorpayOrderId"}}]}}]}}]} as unknown as DocumentNode<CreateOrderMutation, CreateOrderMutationVariables>;
export const UpdateOrderNewUserOfflineDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateOrderNewUserOffline"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"orderId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ObjectID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateOrder"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"orderId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"orderId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"invoice"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}}]}},{"kind":"Field","name":{"kind":"Name","value":"payment"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"razorpayPaymentId"}}]}}]}}]}}]} as unknown as DocumentNode<UpdateOrderNewUserOfflineMutation, UpdateOrderNewUserOfflineMutationVariables>;
export const VerifyPaymentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"VerifyPayment"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"orderId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ObjectID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"razorpayPaymentId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"verifyPayment"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"orderId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"orderId"}}},{"kind":"Argument","name":{"kind":"Name","value":"razorpayPaymentId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"razorpayPaymentId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}}]}}]}}]} as unknown as DocumentNode<VerifyPaymentMutation, VerifyPaymentMutationVariables>;
export const UpdatePatientDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdatePatient"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"patientId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ObjectID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UpdatePatient"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updatePatient"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"patientId"}}},{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"profileData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Patient"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"centers"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode<UpdatePatientMutation, UpdatePatientMutationVariables>;
export const GetCentersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetCenters"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"centers"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]} as unknown as DocumentNode<GetCentersQuery, GetCentersQueryVariables>;
export const UpdateOrderNewUserOnlineDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateOrderNewUserOnline"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"orderId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ObjectID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateOrder"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"orderId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"orderId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"invoice"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}}]}},{"kind":"Field","name":{"kind":"Name","value":"payment"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"razorpayPaymentId"}}]}}]}}]}}]} as unknown as DocumentNode<UpdateOrderNewUserOnlineMutation, UpdateOrderNewUserOnlineMutationVariables>;
export const UpdateOrderRepeatUserOnlineDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateOrderRepeatUserOnline"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"orderId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ObjectID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateOrder"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"orderId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"orderId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"invoice"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}}]}},{"kind":"Field","name":{"kind":"Name","value":"payment"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"razorpayPaymentId"}}]}}]}}]}}]} as unknown as DocumentNode<UpdateOrderRepeatUserOnlineMutation, UpdateOrderRepeatUserOnlineMutationVariables>;
export const UpdateOrderDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateOrder"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"orderId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ObjectID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateOrder"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"orderId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"orderId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"razorpayOrderId"}},{"kind":"Field","name":{"kind":"Name","value":"payment"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"razorpayPaymentId"}}]}}]}}]}}]} as unknown as DocumentNode<UpdateOrderMutation, UpdateOrderMutationVariables>;