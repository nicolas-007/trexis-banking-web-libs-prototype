import { gql } from 'apollo-angular';
import { Injectable, Inject } from '@angular/core';
import * as Apollo from 'apollo-angular';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: string;
  String: string;
  Boolean: boolean;
  Int: number;
  Float: number;
  /** BigDecimal serialized as plain string to avoid scientific notation */
  BigDecimalText: any;
};

export enum AccountCategory {
  Business = 'BUSINESS',
  Personal = 'PERSONAL'
}

export type AccountEntitlementsGroupsUpdate = {
  externalAccountId?: InputMaybe<Scalars['String']>;
  groupsToAssign?: InputMaybe<Array<InputMaybe<EntitlementsGroupInput>>>;
  groupsToUnassign?: InputMaybe<Array<InputMaybe<EntitlementsGroupInput>>>;
};

export type AccountIdList = {
  accountIds?: InputMaybe<Array<Scalars['String']>>;
};

export enum AccountType {
  Checking = 'CHECKING',
  Loan = 'LOAN',
  Savings = 'SAVINGS'
}

export type AccountUpdateInput = {
  accountCategory?: InputMaybe<AccountCategory>;
  accountType?: InputMaybe<AccountType>;
  newName?: InputMaybe<Scalars['String']>;
};

export type AddressesInput = {
  city?: InputMaybe<Scalars['String']>;
  country?: InputMaybe<Scalars['String']>;
  id?: InputMaybe<Scalars['String']>;
  line1?: InputMaybe<Scalars['String']>;
  line2?: InputMaybe<Scalars['String']>;
  line3?: InputMaybe<Scalars['String']>;
  name?: InputMaybe<Scalars['String']>;
  postalCode?: InputMaybe<Scalars['String']>;
  primary?: InputMaybe<Scalars['Boolean']>;
  state?: InputMaybe<Scalars['String']>;
  type?: InputMaybe<Scalars['String']>;
};

export enum ApplicationStatus {
  Complete = 'COMPLETE',
  InProgress = 'IN_PROGRESS',
  Pending = 'PENDING'
}

export type AuthorizedUserCreateRequest = {
  idempotencyKey: Scalars['String'];
  permissionProfileDetails: PermissionProfileDetailsInput;
  user: AuthorizedUserInput;
  workspaceId: Scalars['String'];
};

export type AuthorizedUserInput = {
  email: Scalars['String'];
  firstName: Scalars['String'];
  lastName: Scalars['String'];
  phone: Scalars['String'];
};

export type AuthorizedUserUpdateInput = {
  externalId: Scalars['String'];
};

export type AuthorizedUserUpdateRequest = {
  idempotencyKey: Scalars['String'];
  permissionProfileDetails: PermissionProfileDetailsInput;
  user: AuthorizedUserUpdateInput;
  workspaceId: Scalars['String'];
};

export type BannerRequest = {
  bodyText: Scalars['String'];
  channel: Channel;
  ctaText?: InputMaybe<Scalars['String']>;
  ctaUrl?: InputMaybe<Scalars['String']>;
  endDateTime: Scalars['String'];
  name?: InputMaybe<Scalars['String']>;
  startDateTime: Scalars['String'];
  title?: InputMaybe<Scalars['String']>;
};

export enum CacheStatusEnum {
  CoreDirect = 'CORE_DIRECT',
  HubAware = 'HUB_AWARE'
}

export enum CardAction {
  Activate = 'ACTIVATE',
  Limits = 'LIMITS',
  Lock = 'LOCK',
  Pinrequest = 'PINREQUEST',
  Pinreset = 'PINRESET',
  Replace = 'REPLACE',
  Unlock = 'UNLOCK'
}

export enum CardLimitType {
  AtmUsage = 'ATM_USAGE',
  InStorePurchase = 'IN_STORE_PURCHASE',
  OnlinePurchase = 'ONLINE_PURCHASE'
}

export enum CardStatus {
  Active = 'ACTIVE',
  Blocked = 'BLOCKED',
  Cancelled = 'CANCELLED',
  Expired = 'EXPIRED',
  Locked = 'LOCKED',
  Pending = 'PENDING'
}

export enum CardType {
  Atm = 'ATM',
  Credit = 'CREDIT',
  Debit = 'DEBIT',
  Deposit = 'DEPOSIT',
  Loyalty = 'LOYALTY',
  Virtual = 'VIRTUAL'
}

export enum Channel {
  Both = 'BOTH',
  Mobile = 'MOBILE',
  Web = 'WEB'
}

export type ContactPointsInput = {
  id?: InputMaybe<Scalars['String']>;
  mfaEnabled?: InputMaybe<Scalars['Boolean']>;
  name?: InputMaybe<Scalars['String']>;
  prefix?: InputMaybe<Scalars['String']>;
  primary?: InputMaybe<Scalars['Boolean']>;
  suffix?: InputMaybe<Scalars['String']>;
  type?: InputMaybe<ContactTypeEnum>;
  value?: InputMaybe<Scalars['String']>;
};

export enum ContactTypeEnum {
  Email = 'EMAIL',
  Sms = 'SMS',
  Voice = 'VOICE'
}

export enum CoreStatusEnum {
  Offline = 'OFFLINE',
  Online = 'ONLINE',
  Partial = 'PARTIAL'
}

export type CreateAccount = {
  externalId?: InputMaybe<Scalars['String']>;
  externalTenantId?: InputMaybe<Scalars['String']>;
};

export type CreateEntityDetails = {
  accounts?: InputMaybe<Array<InputMaybe<CreateAccount>>>;
  externalId?: InputMaybe<Scalars['String']>;
  externalTenantId?: InputMaybe<Scalars['String']>;
  subtype?: InputMaybe<Scalars['String']>;
  type: EntityType;
  users?: InputMaybe<Array<InputMaybe<CreateUser>>>;
};

export type CreateEntityRequest = {
  entities?: InputMaybe<Array<Scalars['String']>>;
};

export type CreateUser = {
  externalIDPReference?: InputMaybe<Scalars['String']>;
  externalId?: InputMaybe<Scalars['String']>;
  externalTenantId?: InputMaybe<Scalars['String']>;
  segments?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  userType?: InputMaybe<UserType>;
};

export type CreateUserList = {
  accounts?: InputMaybe<Array<InputMaybe<CreateAccount>>>;
  externalId?: InputMaybe<Scalars['String']>;
  subtype?: InputMaybe<Scalars['String']>;
  type?: InputMaybe<EntityType>;
  users?: InputMaybe<Array<InputMaybe<CreateUser>>>;
};

export type CreateUserRequest = {
  contactPoints?: InputMaybe<Array<InputMaybe<ContactPointsInput>>>;
  email: Scalars['String'];
  firstName: Scalars['String'];
  lastName: Scalars['String'];
  userType?: InputMaybe<UserType>;
  username?: InputMaybe<Scalars['String']>;
};

export type DeviceInput = {
  deviceId: Scalars['String'];
  id?: InputMaybe<Scalars['ID']>;
  platform: Platform;
  pushToken: Scalars['String'];
  status?: InputMaybe<DeviceStatus>;
};

export enum DeviceStatus {
  Active = 'ACTIVE',
  Suspended = 'SUSPENDED'
}

export type EnrollPrimaryUserRequest = {
  entitledEntities?: InputMaybe<Array<InputMaybe<EntityExternalIdentifier>>>;
  externalProfileId: Scalars['String'];
  isEmployee: Scalars['Boolean'];
  role: UserRole;
  type: UserType;
};

export type EntitledAccountInput = {
  entitlementsGroups?: InputMaybe<Array<InputMaybe<EntitlementsGroupInput>>>;
  externalId?: InputMaybe<Scalars['String']>;
};

export type EntitledAccountInputs = {
  approvalRequired: Scalars['Boolean'];
  approvalThreshold: Scalars['BigDecimalText'];
  entitlementsGroups: Array<ExternalIdInput>;
  externalId: Scalars['String'];
};

/**  ???? These are expected Categories */
export enum EntitlementCategory {
  Administration = 'ADMINISTRATION',
  Communication = 'COMMUNICATION',
  Dashboard = 'DASHBOARD',
  MoneyMovement = 'MONEY_MOVEMENT',
  Notification = 'NOTIFICATION',
  Overview = 'OVERVIEW',
  Reporting = 'REPORTING',
  Security = 'SECURITY',
  SelfService = 'SELF_SERVICE'
}

export type EntitlementInput = {
  externalId?: InputMaybe<Scalars['String']>;
  functionDefinition?: InputMaybe<FunctionDefinitionInput>;
  permissions?: InputMaybe<Array<InputMaybe<PermissionEnum>>>;
};

export type EntitlementsGroupInput = {
  externalId?: InputMaybe<Scalars['String']>;
};

export type EntitlementsGroupsInput = {
  entitlements?: InputMaybe<Array<InputMaybe<EntitlementInput>>>;
  externalId?: InputMaybe<Scalars['String']>;
  itemTypes?: InputMaybe<Array<InputMaybe<ItemType>>>;
  name?: InputMaybe<Scalars['String']>;
  segments?: InputMaybe<Scalars['String']>;
  userTypes?: InputMaybe<Array<InputMaybe<UserType>>>;
};

export type EntitlementsGroupsUpdate = {
  groupsToAssign?: InputMaybe<Array<InputMaybe<EntitlementsGroupInput>>>;
  groupsToUnassign?: InputMaybe<Array<InputMaybe<EntitlementsGroupInput>>>;
};

export type EntityExternalIdentifier = {
  externalId: Scalars['String'];
};

export enum EntityType {
  Business = 'BUSINESS',
  Individual = 'INDIVIDUAL',
  Person = 'PERSON',
  System = 'SYSTEM'
}

export enum ExchangeType {
  A2A = 'A2A',
  Ach = 'ACH',
  Acss = 'ACSS',
  Billpay = 'BILLPAY',
  Check = 'CHECK',
  Chips = 'CHIPS',
  Deposit = 'DEPOSIT',
  Lvts = 'LVTS',
  M2M = 'M2M',
  P2P = 'P2P',
  Quick = 'QUICK',
  RealTime = 'REAL_TIME',
  Reward = 'REWARD',
  Wire = 'WIRE'
}

export type ExternalIdInput = {
  externalId: Scalars['String'];
};

export enum Facet {
  Account = 'ACCOUNT',
  Balance = 'BALANCE',
  Bank = 'BANK',
  Card = 'CARD',
  Document = 'DOCUMENT',
  Entity = 'ENTITY',
  Entityprofile = 'ENTITYPROFILE',
  Exchange = 'EXCHANGE',
  File = 'FILE',
  Identity = 'IDENTITY',
  Product = 'PRODUCT',
  Statement = 'STATEMENT',
  Transaction = 'TRANSACTION'
}

export type FeatureFlagUpdate = {
  enabled: Scalars['Boolean'];
  externalFunctionDefinitionId: Scalars['String'];
  featureFlagName?: InputMaybe<Scalars['String']>;
};

export type FederalHolidayRequest = {
  date?: InputMaybe<Scalars['String']>;
  externalId?: InputMaybe<Scalars['String']>;
};

export type FunctionDefinitionInput = {
  category?: InputMaybe<EntitlementCategory>;
  externalId?: InputMaybe<Scalars['String']>;
  externalTenantId?: InputMaybe<Scalars['String']>;
  group?: InputMaybe<Scalars['String']>;
  types?: InputMaybe<Array<InputMaybe<ItemType>>>;
  value?: InputMaybe<Scalars['String']>;
};

export type InstructedAmount = {
  amount?: InputMaybe<Scalars['String']>;
  currencyCode?: InputMaybe<Scalars['String']>;
};

export enum ItemType {
  Account = 'ACCOUNT',
  Entitlement = 'ENTITLEMENT',
  EntitlementGroup = 'ENTITLEMENT_GROUP',
  Entity = 'ENTITY',
  FunctionDefinition = 'FUNCTION_DEFINITION',
  FunctionGroup = 'FUNCTION_GROUP',
  PermissionProfile = 'PERMISSION_PROFILE',
  RuleSet = 'RULE_SET',
  Tenant = 'TENANT',
  Undefined = 'UNDEFINED',
  User = 'USER'
}

export enum LimitFrequency {
  Daily = 'DAILY',
  Monthly = 'MONTHLY',
  Yearly = 'YEARLY'
}

export type LimitRequest = {
  count: Scalars['Int'];
  creditAmount: Scalars['BigDecimalText'];
  debitAmount: Scalars['BigDecimalText'];
  frequency: LimitFrequency;
};

export enum Location {
  External = 'EXTERNAL',
  Internal = 'INTERNAL'
}

export type MessageInput = {
  body?: InputMaybe<Scalars['String']>;
  draft?: InputMaybe<Scalars['Boolean']>;
  read?: InputMaybe<Scalars['Boolean']>;
  receiverExternalUserId?: InputMaybe<Scalars['String']>;
  topic?: InputMaybe<Scalars['String']>;
};

export enum MessageThreadStatus {
  Active = 'ACTIVE',
  NotStarted = 'NOT_STARTED',
  Resolved = 'RESOLVED'
}

export enum Network {
  Mastercard = 'MASTERCARD',
  Visa = 'VISA'
}

export enum OperatorEnum {
  EndsWith = 'ENDS_WITH',
  Equal = 'EQUAL',
  Greater = 'GREATER',
  In = 'IN',
  Less = 'LESS',
  Like = 'LIKE',
  NotEqual = 'NOT_EQUAL',
  NotIn = 'NOT_IN',
  NotLike = 'NOT_LIKE',
  StartsWith = 'STARTS_WITH'
}

export type Payment = {
  digitalSignature?: InputMaybe<Scalars['String']>;
  executionDate?: InputMaybe<Scalars['String']>;
  fromAccount: Scalars['String'];
  idempotencyKey?: InputMaybe<Scalars['String']>;
  memo?: InputMaybe<Scalars['String']>;
  paymentType?: InputMaybe<PaymentType>;
  transferTransactionInformation?: InputMaybe<TransferInformation>;
};

export enum PaymentType {
  AchTransfer = 'ACH_TRANSFER',
  BillPay = 'BILL_PAY',
  InternalTransfer = 'INTERNAL_TRANSFER'
}

export enum PermissionEnum {
  Admin = 'ADMIN',
  Approve = 'APPROVE',
  Create = 'CREATE',
  Delete = 'DELETE',
  List = 'LIST',
  Lock = 'LOCK',
  None = 'NONE',
  Read = 'READ',
  Reject = 'REJECT',
  Reset = 'RESET',
  Transact = 'TRANSACT',
  Unlock = 'UNLOCK',
  Update = 'UPDATE'
}

export type PermissionProfileDetailsInput = {
  entitledAccounts: Array<EntitledAccountInputs>;
  userEntitlementsGroups: Array<ExternalIdInput>;
};

export enum PermissionProfileType {
  Employee = 'EMPLOYEE',
  User = 'USER'
}

export enum Platform {
  Android = 'ANDROID',
  Ios = 'IOS',
  Mobile = 'MOBILE',
  Web = 'WEB'
}

export type RuleSetPostRequest = {
  functionDefinitionId: Scalars['String'];
  limits: Array<InputMaybe<LimitRequest>>;
  name: Scalars['String'];
  segment: Scalars['String'];
};

export type RuleSetPutRequest = {
  externalId: Scalars['String'];
  externalParentId?: InputMaybe<Scalars['String']>;
  externalTenantId: Scalars['String'];
  functionDefinitionId: Scalars['String'];
  id: Scalars['ID'];
  limits: Array<InputMaybe<LimitRequest>>;
  name: Scalars['String'];
  segment: Scalars['String'];
  type: RuleType;
};

export enum RuleType {
  Products = 'PRODUCTS',
  Users = 'USERS'
}

export enum Status {
  Approved = 'APPROVED',
  Pending = 'PENDING',
  Rejected = 'REJECTED'
}

export type TopicInput = {
  name?: InputMaybe<Scalars['String']>;
  segments?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};

export enum TransactionDirection {
  Credit = 'CREDIT',
  Debit = 'DEBIT'
}

export enum TransactionStatus {
  Hold = 'HOLD',
  Pending = 'PENDING',
  Posted = 'POSTED',
  Rejected = 'REJECTED'
}

export type TransferInformation = {
  accountCategory?: InputMaybe<AccountCategory>;
  accountNumber?: InputMaybe<Scalars['String']>;
  accountType?: InputMaybe<AccountType>;
  businessName?: InputMaybe<Scalars['String']>;
  /**  or these */
  firstName?: InputMaybe<Scalars['String']>;
  instructedAmount?: InputMaybe<InstructedAmount>;
  lastName?: InputMaybe<Scalars['String']>;
  routingNumber?: InputMaybe<Scalars['String']>;
  /**  either this */
  toAccount?: InputMaybe<Scalars['String']>;
};

export enum TypeEnum {
  Business = 'BUSINESS',
  Individual = 'INDIVIDUAL',
  Person = 'PERSON',
  System = 'SYSTEM'
}

export type UpdateEntitledAccount = {
  entitlements?: InputMaybe<Array<InputMaybe<UpdateEntitlements>>>;
  entitlementsGroups?: InputMaybe<Array<InputMaybe<UpdateEntitlementsGroup>>>;
  externalId?: InputMaybe<Scalars['String']>;
  externalPermissionProfileId?: InputMaybe<Scalars['String']>;
  externalTenantId?: InputMaybe<Scalars['String']>;
  id?: InputMaybe<Scalars['String']>;
};

export type UpdateEntitledEntity = {
  entitlements?: InputMaybe<Array<InputMaybe<UpdateEntitlements>>>;
  entitlementsGroups?: InputMaybe<Array<InputMaybe<UpdateEntitlementsGroup>>>;
  externalId?: InputMaybe<Scalars['String']>;
  externalPermissionProfileId?: InputMaybe<Scalars['String']>;
  externalTenantId?: InputMaybe<Scalars['String']>;
  id?: InputMaybe<Scalars['String']>;
  isPrimary?: InputMaybe<Scalars['Boolean']>;
  subType?: InputMaybe<Scalars['String']>;
  type?: InputMaybe<EntityType>;
};

export type UpdateEntitlements = {
  externalId?: InputMaybe<Scalars['String']>;
  functionDefinition?: InputMaybe<UpdateFunctionDefinition>;
  id?: InputMaybe<Scalars['String']>;
  permissions?: InputMaybe<Array<InputMaybe<PermissionEnum>>>;
};

export type UpdateEntitlementsGroup = {
  entitlements?: InputMaybe<Array<InputMaybe<UpdateEntitlements>>>;
  externalId?: InputMaybe<Scalars['String']>;
  externalParentId?: InputMaybe<Scalars['String']>;
  externalTenantId?: InputMaybe<Scalars['String']>;
  inherited?: InputMaybe<Scalars['Boolean']>;
  itemTypes?: InputMaybe<Array<InputMaybe<ItemType>>>;
  localized?: InputMaybe<Scalars['Boolean']>;
  name?: InputMaybe<Scalars['String']>;
};

export type UpdateFunctionDefinition = {
  category?: InputMaybe<EntitlementCategory>;
  externalId?: InputMaybe<Scalars['String']>;
  externalTenantId?: InputMaybe<Scalars['String']>;
  group?: InputMaybe<Scalars['String']>;
  id?: InputMaybe<Scalars['String']>;
  types?: InputMaybe<Array<InputMaybe<ItemType>>>;
  value?: InputMaybe<Scalars['String']>;
};

export type UpdatePermissionProfileDetails = {
  defaultWorkspaceExternalId?: InputMaybe<Scalars['String']>;
  entitledAccounts?: InputMaybe<Array<InputMaybe<UpdateEntitledAccount>>>;
  entitledEntities?: InputMaybe<Array<InputMaybe<UpdateEntitledEntity>>>;
  externalId?: InputMaybe<Scalars['String']>;
  externalTenantId?: InputMaybe<Scalars['String']>;
  externalUserId?: InputMaybe<Scalars['String']>;
  id?: InputMaybe<Scalars['String']>;
  isMaster?: InputMaybe<Scalars['Boolean']>;
  type?: InputMaybe<PermissionProfileType>;
  userEntitlements?: InputMaybe<Array<InputMaybe<UpdateEntitlements>>>;
  userEntitlementsGroups?: InputMaybe<Array<InputMaybe<UpdateEntitlementsGroup>>>;
  workspaces?: InputMaybe<Array<InputMaybe<UpdateWorkspace>>>;
};

export type UpdateTenantUserProfileRequest = {
  addresses?: InputMaybe<Array<InputMaybe<AddressesInput>>>;
  contactPoints?: InputMaybe<Array<InputMaybe<ContactPointsInput>>>;
  email?: InputMaybe<Scalars['String']>;
  externalId: Scalars['String'];
  firstName?: InputMaybe<Scalars['String']>;
  lastName?: InputMaybe<Scalars['String']>;
  username?: InputMaybe<Scalars['String']>;
};

export type UpdateWorkspace = {
  id: Scalars['ID'];
  isDefault?: InputMaybe<Scalars['Boolean']>;
  name: Scalars['String'];
  shortTitle: Scalars['String'];
  workspaceType: WorkspaceType;
};

export type UserActionRequest = {
  actionTypeId?: InputMaybe<Scalars['String']>;
  input?: InputMaybe<Scalars['String']>;
  notifications?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  status?: InputMaybe<Scalars['String']>;
  target?: InputMaybe<Scalars['String']>;
};

export enum UserRole {
  Employee = 'EMPLOYEE',
  Undefined = 'UNDEFINED',
  User = 'USER'
}

export enum UserStatus {
  Lock = 'LOCK',
  Unlock = 'UNLOCK'
}

export enum UserType {
  Authorized = 'AUTHORIZED',
  BankAdmin = 'BANK_ADMIN',
  EntityAdmin = 'ENTITY_ADMIN',
  PlatformAdmin = 'PLATFORM_ADMIN',
  TenantAdmin = 'TENANT_ADMIN'
}

export enum ViewPort {
  Large = 'LARGE',
  Medium = 'MEDIUM',
  Small = 'SMALL',
  XLarge = 'X_LARGE',
  XSmall = 'X_SMALL'
}

export enum WorkspaceType {
  Business = 'BUSINESS',
  Combine = 'COMBINE',
  Employee = 'EMPLOYEE',
  Retail = 'RETAIL'
}

export enum ItemTypeEnum {
  Account = 'ACCOUNT',
  Card = 'CARD',
  Document = 'DOCUMENT',
  Exchange = 'EXCHANGE',
  Message = 'MESSAGE',
  Transaction = 'TRANSACTION',
  User = 'USER'
}

export type SearchFilter = {
  field: Scalars['String'];
  operator?: InputMaybe<OperatorEnum>;
  query: Scalars['String'];
};

export enum TypeEnum {
  Debug = 'DEBUG',
  Error = 'ERROR',
  Info = 'INFO',
  Success = 'SUCCESS',
  Warning = 'WARNING'
}

export type AcceptUserPendingTermsMutationVariables = Exact<{
  termIds: Array<Scalars['String']> | Scalars['String'];
}>;


export type AcceptUserPendingTermsMutation = { __typename?: 'Mutation', acceptMyTerms: Array<string> };

export type AddTenantUserEntitiesMutationVariables = Exact<{
  tenantId?: InputMaybe<Scalars['String']>;
  workspaceID: Scalars['ID'];
  userId?: InputMaybe<Scalars['String']>;
  user?: InputMaybe<CreateEntityRequest>;
}>;


export type AddTenantUserEntitiesMutation = { __typename?: 'Mutation', addTenantUserEntities?: { __typename?: 'User', username?: string | null, externalId?: string | null, firstName?: string | null, lastName?: string | null, idpStatus?: string | null, userType?: UserType | null } | null };

export type CreateTenantUserMutationVariables = Exact<{
  workspaceID: Scalars['ID'];
  user?: InputMaybe<CreateUserRequest>;
  tenantId?: InputMaybe<Scalars['String']>;
}>;


export type CreateTenantUserMutation = { __typename?: 'Mutation', createTenantUser?: { __typename?: 'User', username?: string | null, externalId?: string | null, firstName?: string | null, lastName?: string | null, userType?: UserType | null, idpStatus?: string | null } | null };

export type CreateTenantUserActionConfigurationMutationVariables = Exact<{
  actionTypeId?: InputMaybe<Scalars['String']>;
  target?: InputMaybe<Scalars['String']>;
  amount?: InputMaybe<Scalars['String']>;
  notifications?: InputMaybe<Array<InputMaybe<Scalars['String']>> | InputMaybe<Scalars['String']>>;
}>;


export type CreateTenantUserActionConfigurationMutation = { __typename?: 'Mutation', createTenantUserActionConfiguration?: boolean | null };

export type CreateTenantUserMessageMutationVariables = Exact<{
  message: MessageInput;
}>;


export type CreateTenantUserMessageMutation = { __typename?: 'Mutation', createTenantUserMessage?: string | null };

export type DeauthorizeUserMutationVariables = Exact<{
  externalTenantId: Scalars['String'];
  externalUserId: Scalars['String'];
  workspaceID: Scalars['ID'];
}>;


export type DeauthorizeUserMutation = { __typename?: 'Mutation', deauthorizeUser?: boolean | null };

export type DeleteTenantUserExchangeMutationVariables = Exact<{
  externalExchangeId: Scalars['ID'];
}>;


export type DeleteTenantUserExchangeMutation = { __typename?: 'Mutation', deleteTenantUserExchange?: { __typename?: 'PaymentResult', exchangeTransactionId?: string | null } | null };

export type DeleteTenantUserMessageMutationVariables = Exact<{
  messageId: Scalars['ID'];
}>;


export type DeleteTenantUserMessageMutation = { __typename?: 'Mutation', deleteTenantUserMessage?: boolean | null };

export type SignPaymentMutationVariables = Exact<{
  fromAccount: Scalars['String'];
  executionDate: Scalars['String'];
  paymentType: PaymentType;
  amount: Scalars['String'];
  currencyCode: Scalars['String'];
  toAccount?: InputMaybe<Scalars['String']>;
  accountType?: InputMaybe<AccountType>;
  accountCategory?: InputMaybe<AccountCategory>;
  firstName?: InputMaybe<Scalars['String']>;
  lastName?: InputMaybe<Scalars['String']>;
  businessName?: InputMaybe<Scalars['String']>;
  routingNumber?: InputMaybe<Scalars['String']>;
  accountNumber?: InputMaybe<Scalars['String']>;
  memo?: InputMaybe<Scalars['String']>;
}>;


export type SignPaymentMutation = { __typename?: 'Mutation', signPayment?: { __typename?: 'PaymentSigned', digitalSignature: string, idempotencyKey: string, consentDetails?: { __typename?: 'ConsentDetails', consentRequired?: boolean | null, disclosureVersion?: string | null, disclosureContent?: Array<string | null> | null } | null } | null };

export type ExecutePaymentMutationVariables = Exact<{
  digitalSignature: Scalars['String'];
  idempotencyKey: Scalars['String'];
  fromAccount: Scalars['String'];
  executionDate: Scalars['String'];
  paymentType: PaymentType;
  amount: Scalars['String'];
  currencyCode: Scalars['String'];
  toAccount?: InputMaybe<Scalars['String']>;
  accountType?: InputMaybe<AccountType>;
  accountCategory?: InputMaybe<AccountCategory>;
  firstName?: InputMaybe<Scalars['String']>;
  lastName?: InputMaybe<Scalars['String']>;
  businessName?: InputMaybe<Scalars['String']>;
  routingNumber?: InputMaybe<Scalars['String']>;
  accountNumber?: InputMaybe<Scalars['String']>;
  memo?: InputMaybe<Scalars['String']>;
}>;


export type ExecutePaymentMutation = { __typename?: 'Mutation', executePayment?: { __typename?: 'PaymentResult', exchangeTransactionId?: string | null } | null };

export type FeatureFlagChangedSubscriptionVariables = Exact<{ [key: string]: never; }>;


export type FeatureFlagChangedSubscription = { __typename?: 'Subscription', featureFlagChanged?: Array<{ __typename?: 'FeatureFlag', externalId: string, featureFlagName?: string | null, enabled: boolean } | null> | null };

export type GetAchBlackoutDatesAndTimeQueryVariables = Exact<{
  includeHistorical: Scalars['Boolean'];
}>;


export type GetAchBlackoutDatesAndTimeQuery = { __typename?: 'Query', getACHBlackoutDatesAndTime?: { __typename?: 'FederalHolidaysUserResponse', disabledDates?: Array<string | null> | null, achCutOffTime?: { __typename?: 'ACHCutOffTime', timezone?: string | null, disabledFromTime?: string | null } | null } | null };

export type GetAccountCardsQueryVariables = Exact<{
  accountId: Scalars['ID'];
}>;


export type GetAccountCardsQuery = { __typename?: 'Query', getAccountCards?: Array<{ __typename?: 'Card', type: CardType, id: string, subtype?: string | null, name?: string | null, number?: string | null, startDate?: string | null, expiryDate?: string | null, closeDate?: string | null, holderName: string, network: Network, status: CardStatus, currencyCode: string, attributes?: Array<{ __typename?: 'Attribute', name: string, value: string } | null> | null, cardLimit?: Array<{ __typename?: 'CardLimit', id: string, channel?: string | null, frequency?: string | null, amount?: number | null, maxAmount?: number | null, minAmount?: number | null, type?: CardLimitType | null } | null> | null, accounts?: Array<{ __typename?: 'Account', id: string } | null> | null } | null> | null };

export type GetAccountDetailsQueryVariables = Exact<{
  workspaceID: Scalars['ID'];
  accountID: Scalars['ID'];
}>;


export type GetAccountDetailsQuery = { __typename?: 'Query', getAccountDetails?: { __typename?: 'Account', id: string, name?: string | null, type: string, number: string, dateOpened?: string | null, dateClosed?: string | null, source?: string | null, status?: string | null, creditInformation?: { __typename?: 'CreditInformation', interestPaidYTD?: number | null, interestEarnedCM?: number | null } | null, balances?: { __typename?: 'Balances', availableBalance?: number | null, currentBalance?: number | null, cashBalance?: number | null, minimumBalance?: number | null, outstandingBalance?: number | null, principalBalance?: number | null, accruedInterest?: number | null, investmentBalance?: number | null, payOffAmount?: number | null, ledgerBalance?: number | null, originalPrincipal?: number | null } | null, product?: { __typename?: 'Product', id: string, number?: string | null, type: string, typeName?: string | null, subType?: string | null, subTypeName?: string | null } | null, creditInterest?: { __typename?: 'InterestInformation', rate?: number | null, termsUnit?: string | null, terms?: number | null, perDiem?: number | null, frequency?: string | null, interestRateType?: string | null } | null, loanInterest?: { __typename?: 'InterestInformation', rate?: number | null, termsUnit?: string | null, terms?: number | null, perDiem?: number | null, frequency?: string | null, interestRateType?: string | null } | null, routingnumbers?: Array<{ __typename?: 'RoutingNumber', number?: string | null, type?: string | null } | null> | null } | null };

export type GetAccountNumberUnmaskQueryVariables = Exact<{
  workspaceID: Scalars['ID'];
  accountID: Scalars['ID'];
  masked?: InputMaybe<Scalars['Boolean']>;
}>;


export type GetAccountNumberUnmaskQuery = { __typename?: 'Query', getAccountDetails?: { __typename?: 'Account', id: string, number: string } | null };

export type GetAccountTransactionQueryVariables = Exact<{
  accountID: Scalars['ID'];
  transactionID: Scalars['ID'];
}>;


export type GetAccountTransactionQuery = { __typename?: 'Query', getAccountTransaction?: { __typename?: 'Transaction', id: string, accountId: string, status: TransactionStatus, description: string, executedAmount: number, runningBalance?: number | null, executedCurrencyCode?: string | null, direction: TransactionDirection, iconReference?: string | null, createdDate: string, postedDate: string, executedDate: string, memo?: string | null, mainCategory?: string | null } | null };

export type ListAccountsQueryVariables = Exact<{
  workspaceID: Scalars['ID'];
  fieldId?: InputMaybe<Scalars['Boolean']>;
  fieldTitle?: InputMaybe<Scalars['Boolean']>;
  fieldName?: InputMaybe<Scalars['Boolean']>;
  fieldType?: InputMaybe<Scalars['Boolean']>;
  fieldNumber?: InputMaybe<Scalars['Boolean']>;
  fieldDateOpened?: InputMaybe<Scalars['Boolean']>;
  fieldDateClosed?: InputMaybe<Scalars['Boolean']>;
  fieldSource?: InputMaybe<Scalars['Boolean']>;
  fieldStatus?: InputMaybe<Scalars['Boolean']>;
  fieldInterestPaidYTD?: InputMaybe<Scalars['Boolean']>;
  fieldInterestEarnedCM?: InputMaybe<Scalars['Boolean']>;
  fieldAvailableBalance?: InputMaybe<Scalars['Boolean']>;
  fieldCurrentBalance?: InputMaybe<Scalars['Boolean']>;
  fieldCashBalance?: InputMaybe<Scalars['Boolean']>;
  fieldMinimumBalance?: InputMaybe<Scalars['Boolean']>;
  fieldOutstandingBalance?: InputMaybe<Scalars['Boolean']>;
  fieldPrincipalBalance?: InputMaybe<Scalars['Boolean']>;
  fieldAccruedInterest?: InputMaybe<Scalars['Boolean']>;
  fieldInvestmentBalance?: InputMaybe<Scalars['Boolean']>;
  fieldPayOffAmount?: InputMaybe<Scalars['Boolean']>;
  fieldLedgerBalance?: InputMaybe<Scalars['Boolean']>;
  fieldOriginalPrincipal?: InputMaybe<Scalars['Boolean']>;
  fieldProductId?: InputMaybe<Scalars['Boolean']>;
  fieldProductNumber?: InputMaybe<Scalars['Boolean']>;
  fieldProductType?: InputMaybe<Scalars['Boolean']>;
  fieldProductTypeName?: InputMaybe<Scalars['Boolean']>;
  fieldProductSubType?: InputMaybe<Scalars['Boolean']>;
  fieldProductSubTypeName?: InputMaybe<Scalars['Boolean']>;
  fieldCreditInterestRate?: InputMaybe<Scalars['Boolean']>;
  fieldCreditInterestTermsUnit?: InputMaybe<Scalars['Boolean']>;
  fieldCreditInterestTerms?: InputMaybe<Scalars['Boolean']>;
  fieldCreditInterestPerDiem?: InputMaybe<Scalars['Boolean']>;
  fieldCreditInterestFrequency?: InputMaybe<Scalars['Boolean']>;
  fieldCreditInterestInterestRateType?: InputMaybe<Scalars['Boolean']>;
  fieldLoanInterestRate?: InputMaybe<Scalars['Boolean']>;
  fieldLoanInterestTermsUnit?: InputMaybe<Scalars['Boolean']>;
  fieldLoanInterestTerms?: InputMaybe<Scalars['Boolean']>;
  fieldLoanInterestPerDiem?: InputMaybe<Scalars['Boolean']>;
  fieldLoanInterestFrequency?: InputMaybe<Scalars['Boolean']>;
  fieldLoanInterestInterestRateType?: InputMaybe<Scalars['Boolean']>;
  fieldRoutingNumber?: InputMaybe<Scalars['Boolean']>;
  fieldRoutingType?: InputMaybe<Scalars['Boolean']>;
}>;


export type ListAccountsQuery = { __typename?: 'Query', listAccounts?: Array<{ __typename?: 'Account', id?: string, title?: string | null, name?: string | null, type?: string, number?: string, dateOpened?: string | null, dateClosed?: string | null, source?: string | null, status?: string | null, creditInformation?: { __typename?: 'CreditInformation', interestPaidYTD?: number | null, interestEarnedCM?: number | null } | null, balances?: { __typename?: 'Balances', availableBalance?: number | null, currentBalance?: number | null, cashBalance?: number | null, minimumBalance?: number | null, outstandingBalance?: number | null, principalBalance?: number | null, accruedInterest?: number | null, investmentBalance?: number | null, payOffAmount?: number | null, ledgerBalance?: number | null, originalPrincipal?: number | null } | null, product?: { __typename?: 'Product', id?: string, number?: string | null, type?: string, typeName?: string | null, subType?: string | null, subTypeName?: string | null } | null, creditInterest?: { __typename?: 'InterestInformation', rate?: number | null, termsUnit?: string | null, terms?: number | null, perDiem?: number | null, frequency?: string | null, interestRateType?: string | null } | null, loanInterest?: { __typename?: 'InterestInformation', rate?: number | null, termsUnit?: string | null, terms?: number | null, perDiem?: number | null, frequency?: string | null, interestRateType?: string | null } | null, routingnumbers?: Array<{ __typename?: 'RoutingNumber', number?: string | null, type?: string | null } | null> | null } | null> | null };

export type ListAccountTransactionsQueryVariables = Exact<{
  cursor?: InputMaybe<Scalars['String']>;
  accountID: Scalars['ID'];
  fieldTotalItems?: InputMaybe<Scalars['Boolean']>;
  fieldNextCursor?: InputMaybe<Scalars['Boolean']>;
  fieldId?: InputMaybe<Scalars['Boolean']>;
  fieldAccountId?: InputMaybe<Scalars['Boolean']>;
  fieldStatus?: InputMaybe<Scalars['Boolean']>;
  fieldDescription?: InputMaybe<Scalars['Boolean']>;
  fieldExecutedAmount?: InputMaybe<Scalars['Boolean']>;
  fieldRunningBalance?: InputMaybe<Scalars['Boolean']>;
  fieldExecutedCurrencyCode?: InputMaybe<Scalars['Boolean']>;
  fieldDirection?: InputMaybe<Scalars['Boolean']>;
  fieldType?: InputMaybe<Scalars['Boolean']>;
  fieldIconReference?: InputMaybe<Scalars['Boolean']>;
  fieldCreatedDate?: InputMaybe<Scalars['Boolean']>;
  fieldPostedDate?: InputMaybe<Scalars['Boolean']>;
  fieldExecutedDate?: InputMaybe<Scalars['Boolean']>;
  fieldMemo?: InputMaybe<Scalars['Boolean']>;
  fieldMainCategory?: InputMaybe<Scalars['Boolean']>;
}>;


export type ListAccountTransactionsQuery = { __typename?: 'Query', listAccountTransactions?: { __typename?: 'TransactionList', totalItems?: number | null, nextCursor?: string | null, transactions?: Array<{ __typename?: 'Transaction', id?: string, accountId?: string, status?: TransactionStatus, description?: string, executedAmount?: number, runningBalance?: number | null, executedCurrencyCode?: string | null, direction?: TransactionDirection, type?: string, iconReference?: string | null, createdDate?: string, postedDate?: string, executedDate?: string, memo?: string | null, mainCategory?: string | null } | null> | null } | null };

export type ListWorkspacesQueryVariables = Exact<{ [key: string]: never; }>;


export type ListWorkspacesQuery = { __typename?: 'Query', listWorkspaces?: { __typename?: 'WorkspaceList', defaultId: string, workspaces: Array<{ __typename?: 'Workspace', id: string, name?: string | null, shortTitle?: string | null, workspaceType?: WorkspaceType | null }> } | null };

export type ListAuditMessagesQueryVariables = Exact<{
  cursor?: InputMaybe<Scalars['String']>;
  permission?: InputMaybe<Scalars['String']>;
  startDate?: InputMaybe<Scalars['String']>;
  endDate?: InputMaybe<Scalars['String']>;
}>;


export type ListAuditMessagesQuery = { __typename?: 'Query', listAuditMessages?: { __typename?: 'MessageResponseList', nextCursor?: string | null, totalItems?: number | null, messages?: Array<{ __typename?: 'Audit', id: string, description: string, permission: string, messageCategory: string, messageStatus: string, messageType: string, createdDate: string, userAgent?: string | null, sessionState?: string | null, showInFeed?: boolean | null, metaData?: string | null } | null> | null } | null };

export type ListAuditMessagesSearchQueryVariables = Exact<{
  startDateTime?: InputMaybe<Scalars['String']>;
  endDateTime?: InputMaybe<Scalars['String']>;
  cursor?: InputMaybe<Scalars['String']>;
  searchFilters: Array<SearchFilter> | SearchFilter;
}>;


export type ListAuditMessagesSearchQuery = { __typename?: 'Query', listAuditMessagesSearch?: { __typename?: 'MessageResponseList', nextCursor?: string | null, totalItems?: number | null, messages?: Array<{ __typename?: 'Audit', id: string, description: string, permission: string, messageCategory: string, messageStatus: string, messageType: string, createdDate: string, userAgent?: string | null, sessionState?: string | null, showInFeed?: boolean | null, metaData?: string | null } | null> | null } | null };

export type GetTenantUsersQueryVariables = Exact<{
  workspaceID: Scalars['ID'];
}>;


export type GetTenantUsersQuery = { __typename?: 'Query', getTenantUsers?: { __typename?: 'UsersList', users: Array<{ __typename?: 'User', externalId?: string | null, externalReference?: string | null, externalWorkflowId?: string | null, externalIDPReference?: string | null, externalTenantId?: string | null, idpStatus?: string | null, status?: Status | null, username?: string | null, firstName?: string | null, lastName?: string | null, email?: string | null, emailVerified?: boolean | null, enabled?: boolean | null, userType?: UserType | null, lastInviteSentAt?: string | null }> } | null };

export type ListExternalAccountsQueryVariables = Exact<{
  workspaceID: Scalars['ID'];
  masked?: InputMaybe<Scalars['Boolean']>;
  location: Location;
}>;


export type ListExternalAccountsQuery = { __typename?: 'Query', listAccounts?: Array<{ __typename?: 'Account', id: string, name?: string | null, type: string, number: string, dateClosed?: string | null, source?: string | null, status?: string | null, currencyCode: string, preferences: Array<{ __typename?: 'Attribute', name: string, value: string }>, PaymentNetworks?: Array<{ __typename?: 'PaymentNetwork', allowTo?: boolean | null, allowFrom?: boolean | null, type?: ExchangeType | null } | null> | null } | null> | null };

export type ListNotificationsQueryVariables = Exact<{
  cursor?: InputMaybe<Scalars['String']>;
  startDate?: InputMaybe<Scalars['String']>;
  endDate?: InputMaybe<Scalars['String']>;
  isRead?: InputMaybe<Scalars['Boolean']>;
}>;


export type ListNotificationsQuery = { __typename?: 'Query', listNotifications?: { __typename?: 'NotificationList', nextCursor?: string | null, totalItems?: number | null, notifications?: Array<{ __typename?: 'Notification', id: string, title: string, message: string, sentDateTime: string, readDateTime?: string | null, notificationType: TypeEnum, itemType: ItemTypeEnum, isRead: boolean, updated?: Array<{ __typename?: 'NotificationReference', itemType: ItemTypeEnum, itemId: string }> | null }> | null } | null };

export type GetSsoApplicationDetailsQueryVariables = Exact<{
  workspaceID: Scalars['ID'];
}>;


export type GetSsoApplicationDetailsQuery = { __typename?: 'Query', getSsoApplicationDetails?: { __typename?: 'SsoApplicationDetails', name?: string | null, ssourl?: string | null, token?: string | null } | null };

export type GetSystemStatusQueryVariables = Exact<{ [key: string]: never; }>;


export type GetSystemStatusQuery = { __typename?: 'Query', getSystemStatus?: { __typename?: 'StatusType', cacheStatus: CacheStatusEnum, coreStatus: CoreStatusEnum } | null };

export type GetTenantActionTypeConfigurationQueryVariables = Exact<{ [key: string]: never; }>;


export type GetTenantActionTypeConfigurationQuery = { __typename?: 'Query', getTenantActionTypeConfiguration?: { __typename?: 'ActionTypeList', actionTypes: Array<{ __typename?: 'ActionTypeConfiguration', id: string, name: string, actionType: string, actionCategory: string, supportedNotifications: Array<string> }> } | null };

export type GetTenantEnrollmentEntitlementsGroupsQueryVariables = Exact<{
  externalTenantId: Scalars['String'];
  itemType?: InputMaybe<ItemType>;
}>;


export type GetTenantEnrollmentEntitlementsGroupsQuery = { __typename?: 'Query', getTenantEnrollmentEntitlementsGroups?: { __typename?: 'EntitlementsGroupList', totalItems?: number | null, nextCursor?: string | null, status?: boolean | null, entitlementsGroups?: Array<{ __typename?: 'EntitlementsGroup', externalParentId?: string | null, localized?: boolean | null, inherited?: boolean | null, externalId?: string | null, externalTenantId?: string | null, name?: string | null, itemTypes?: Array<ItemType | null> | null, entitlements?: Array<{ __typename?: 'Entitlement', externalId?: string | null, permissions?: Array<PermissionEnum | null> | null, functionDefinition?: { __typename?: 'FunctionDefinition', externalId?: string | null, externalTenantId?: string | null, group?: string | null, value?: string | null, category?: EntitlementCategory | null, types?: Array<ItemType | null> | null } | null } | null> | null } | null> | null } | null };

export type GetTenantEntitiesQueryVariables = Exact<{
  externalTenantId: Scalars['String'];
}>;


export type GetTenantEntitiesQuery = { __typename?: 'Query', getTenantEntities?: { __typename?: 'EntityList', status?: boolean | null, totalItems?: number | null, entities?: Array<{ __typename?: 'Entity', externalId?: string | null, externalTenantId?: string | null, type: EntityType, subtype?: string | null } | null> | null } | null };

export type GetTenantEntityQueryVariables = Exact<{
  externalTenantId: Scalars['String'];
  externalEntityId: Scalars['String'];
}>;


export type GetTenantEntityQuery = { __typename?: 'Query', getTenantEntity?: { __typename?: 'EntityDetails', type: EntityType, subtype?: string | null, externalId?: string | null, externalTenantId?: string | null, accounts?: Array<{ __typename?: 'Account', id: string } | null> | null, users?: Array<{ __typename?: 'User', externalId?: string | null, externalTenantId?: string | null, externalIDPReference?: string | null, userRole?: UserRole | null } | null> | null } | null };

export type GetTenantEntityAccountsQueryVariables = Exact<{
  externalTenantId: Scalars['String'];
  externalEntityId: Scalars['String'];
}>;


export type GetTenantEntityAccountsQuery = { __typename?: 'Query', getTenantEntityAccounts?: { __typename?: 'AccountIdentityList', status: boolean, totalItems: number, accounts: Array<{ __typename?: 'AccountIdentity', externalId: string, externalTenantId: string }> } | null };

export type GetTenantEntityUsersQueryVariables = Exact<{
  externalTenantId: Scalars['String'];
  externalEntityId: Scalars['String'];
}>;


export type GetTenantEntityUsersQuery = { __typename?: 'Query', getTenantEntityUsers?: { __typename?: 'UserList', status?: boolean | null, totalItems?: number | null, users?: Array<{ __typename?: 'User', externalId?: string | null, externalTenantId?: string | null, externalIDPReference?: string | null, userRole?: UserRole | null } | null> | null } | null };

export type GetTenantFeatureFlagsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetTenantFeatureFlagsQuery = { __typename?: 'Query', getTenantFeatureFlags?: { __typename?: 'FeatureFlagsList', featureFlags?: Array<{ __typename?: 'FeatureFlag', externalId: string, featureFlagName?: string | null, enabled: boolean } | null> | null } | null };

export type GetTenantHierarchyQueryVariables = Exact<{ [key: string]: never; }>;


export type GetTenantHierarchyQuery = { __typename?: 'Query', getTenantHierarchy?: { __typename?: 'TenantHierarchy', id?: string | null, externalId?: string | null, displayName?: string | null, children?: Array<{ __typename?: 'Children', parentId?: string | null, id?: string | null, externalParentId?: string | null, externalId?: string | null, displayName?: string | null, children?: Array<{ __typename?: 'Children', parentId?: string | null, id?: string | null, externalParentId?: string | null, externalId?: string | null, displayName?: string | null } | null> | null } | null> | null } | null };

export type GetTenantProfileByUserQueryVariables = Exact<{
  tenantId?: InputMaybe<Scalars['String']>;
  userId?: InputMaybe<Scalars['String']>;
}>;


export type GetTenantProfileByUserQuery = { __typename?: 'Query', getTenantProfileByUser?: { __typename?: 'User', externalId?: string | null, username?: string | null, firstName?: string | null, lastName?: string | null, email?: string | null, emailVerified?: boolean | null, enabled?: boolean | null, lastLogin?: string | null, userType?: UserType | null, allowedActions?: Array<string | null> | null, addresses?: Array<{ __typename?: 'Addresses', type?: string | null, name?: string | null, line1?: string | null, line2?: string | null, line3?: string | null, city?: string | null, state?: string | null, postalCode?: string | null, country?: string | null, primary?: boolean | null } | null> | null, contactPoints?: Array<{ __typename?: 'ContactPoints', id?: string | null, type?: string | null, name?: string | null, prefix?: string | null, value?: string | null, suffix?: string | null, primary?: boolean | null, mfaEnabled?: boolean | null } | null> | null, entities?: Array<{ __typename?: 'Entities', externalId?: string | null, allowedActions?: Array<string | null> | null, primary?: boolean | null, addresses?: Array<{ __typename?: 'Addresses', type?: string | null, name?: string | null, line1?: string | null, line2?: string | null, line3?: string | null, city?: string | null, state?: string | null, postalCode?: string | null, country?: string | null, primary?: boolean | null } | null> | null, contactPoints?: Array<{ __typename?: 'ContactPoints', id?: string | null, type?: string | null, name?: string | null, prefix?: string | null, value?: string | null, suffix?: string | null, primary?: boolean | null, mfaEnabled?: boolean | null } | null> | null } | null> | null } | null };

export type GetTenantUserActionConfigurationQueryVariables = Exact<{ [key: string]: never; }>;


export type GetTenantUserActionConfigurationQuery = { __typename?: 'Query', getTenantUserActionConfiguration?: { __typename?: 'UserActionConfigurationList', actionConfiguration: Array<{ __typename?: 'UserActionConfiguration', id: string, actionTypeId: string, target?: string | null, input?: string | null, notifications: Array<string>, status: string }> } | null, getTenantActionTypeConfiguration?: { __typename?: 'ActionTypeList', actionTypes: Array<{ __typename?: 'ActionTypeConfiguration', id: string, name: string, actionType: string, actionCategory: string, supportedNotifications: Array<string> }> } | null };

export type GetTenantUserExchangeAccountsQueryVariables = Exact<{
  accountID?: InputMaybe<Scalars['ID']>;
  workspaceID: Scalars['ID'];
  directionFilter: Scalars['String'];
}>;


export type GetTenantUserExchangeAccountsQuery = { __typename?: 'Query', getTenantUserExchangeAccounts?: { __typename?: 'ExchangeAccountList', direction: string, accounts: Array<{ __typename?: 'ExchangeAccount', id: string, name?: string | null, number: string, title?: string | null, currencyCode: string, location: string, readOnly?: boolean | null, externalAccountCategory?: AccountCategory | null, externalAccountType?: AccountType | null, balances?: { __typename?: 'Balances', availableBalance?: number | null, currentBalance?: number | null, cashBalance?: number | null, minimumBalance?: number | null, outstandingBalance?: number | null, principalBalance?: number | null, accruedInterest?: number | null, investmentBalance?: number | null, payOffAmount?: number | null, ledgerBalance?: number | null, originalPrincipal?: number | null } | null, product?: { __typename?: 'Product', id: string, number?: string | null, type: string, typeName?: string | null, subType?: string | null, subTypeName?: string | null } | null, routingNumbers?: Array<{ __typename?: 'RoutingNumber', type?: string | null, number?: string | null } | null> | null } | null> } | null };

export type GetTenantUserExchangesQueryVariables = Exact<{
  workspaceID: Scalars['ID'];
  limit?: InputMaybe<Scalars['Int']>;
  cursor?: InputMaybe<Scalars['String']>;
}>;


export type GetTenantUserExchangesQuery = { __typename?: 'Query', getTenantUserExchanges?: { __typename?: 'ExchangeTransactionsList', nextCursor?: string | null, totalItems?: number | null, exchanges?: Array<{ __typename?: 'ExchangeTransaction', id: string, type?: string | null, amount: number, executionDate: string, debtor: { __typename?: 'Debtor', id: string, name?: string | null, number?: string | null }, creditor: { __typename?: 'Creditor', id: string, name?: string | null, number?: string | null } } | null> | null } | null };

export type GetTenantUserExchangesTotalQueryVariables = Exact<{
  workspaceID: Scalars['ID'];
  limit?: InputMaybe<Scalars['Int']>;
  cursor?: InputMaybe<Scalars['String']>;
}>;


export type GetTenantUserExchangesTotalQuery = { __typename?: 'Query', getTenantUserExchanges?: { __typename?: 'ExchangeTransactionsList', totalItems?: number | null } | null };

export type GetTenantUserMasterPermissionProfileQueryVariables = Exact<{
  externalTenantId?: InputMaybe<Scalars['String']>;
  externalUserId?: InputMaybe<Scalars['String']>;
}>;


export type GetTenantUserMasterPermissionProfileQuery = { __typename?: 'Query', getTenantUserMasterPermissionProfile?: { __typename?: 'PermissionProfileDetails', id?: string | null, externalId?: string | null, externalTenantId?: string | null, externalUserId?: string | null, defaultWorkspaceExternalId?: string | null, type?: PermissionProfileType | null, isMaster?: boolean | null, entitledAccounts?: Array<{ __typename?: 'EntitledAccount', externalId?: string | null, entitlementsGroups?: Array<{ __typename?: 'EntitlementsGroup', externalId?: string | null } | null> | null } | null> | null, userEntitlementsGroups?: Array<{ __typename?: 'EntitlementsGroup', externalId?: string | null } | null> | null } | null };

export type GetTenantUserMessagesQueryVariables = Exact<{
  cursor?: InputMaybe<Scalars['String']>;
  limit?: InputMaybe<Scalars['Int']>;
}>;


export type GetTenantUserMessagesQuery = { __typename?: 'Query', getTenantUserMessages?: { __typename?: 'ThreadList', totalItems?: number | null, nextCursor?: string | null, threads?: Array<{ __typename?: 'Thread', id: string, topic?: string | null, updatedAt?: string | null, assignedToExternalUserId?: string | null, assignedToFirstName?: string | null, assignedToLastName?: string | null, userExternalId?: string | null, userFirstName?: string | null, userLastName?: string | null, status?: MessageThreadStatus | null, messages?: Array<{ __typename?: 'Message', id?: string | null, sentAt?: string | null, read?: boolean | null, draft?: boolean | null, body?: string | null, senderExternalUserId?: string | null, receiverExternalUserId?: string | null, senderFirstName?: string | null, senderLastName?: string | null, receiverFirstName?: string | null, receiverLastName?: string | null } | null> | null } | null> | null } | null };

export type GetTenantUserThreadDetailsQueryVariables = Exact<{
  threadId: Scalars['String'];
}>;


export type GetTenantUserThreadDetailsQuery = { __typename?: 'Query', getTenantUserThreadDetails?: { __typename?: 'Thread', id: string, status?: MessageThreadStatus | null, topic?: string | null, updatedAt?: string | null, userExternalId?: string | null, userFirstName?: string | null, userLastName?: string | null, assignedToExternalUserId?: string | null, assignedToFirstName?: string | null, assignedToLastName?: string | null, messages?: Array<{ __typename?: 'Message', id?: string | null, body?: string | null, sentAt?: string | null, draft?: boolean | null, read?: boolean | null, senderExternalUserId?: string | null, receiverExternalUserId?: string | null, senderFirstName?: string | null, senderLastName?: string | null, receiverFirstName?: string | null, receiverLastName?: string | null } | null> | null } | null };

export type GetUnreadMessageCountQueryVariables = Exact<{
  cursor?: InputMaybe<Scalars['String']>;
  limit?: InputMaybe<Scalars['Int']>;
}>;


export type GetUnreadMessageCountQuery = { __typename?: 'Query', getTenantUserMessages?: { __typename?: 'ThreadList', threads?: Array<{ __typename?: 'Thread', messages?: Array<{ __typename?: 'Message', read?: boolean | null, senderExternalUserId?: string | null, draft?: boolean | null } | null> | null } | null> | null } | null };

export type GetUserNameQueryVariables = Exact<{ [key: string]: never; }>;


export type GetUserNameQuery = { __typename?: 'Query', getTenantUserProfile?: { __typename?: 'User', externalId?: string | null, firstName?: string | null, lastName?: string | null } | null };

export type GetUserLastLoginQueryVariables = Exact<{ [key: string]: never; }>;


export type GetUserLastLoginQuery = { __typename?: 'Query', getTenantUserProfile?: { __typename?: 'User', firstName?: string | null, lastLogin?: string | null } | null };

export type GetTenantUserProfileQueryVariables = Exact<{
  isUnique?: InputMaybe<Scalars['Boolean']>;
}>;


export type GetTenantUserProfileQuery = { __typename?: 'Query', getTenantUserProfile?: { __typename?: 'User', externalId?: string | null, username?: string | null, firstName?: string | null, lastName?: string | null, externalTenantId?: string | null, email?: string | null, emailVerified?: boolean | null, enabled?: boolean | null, idpStatus?: string | null, userType?: UserType | null, lastLogin?: string | null, allowedActions?: Array<string | null> | null, addresses?: Array<{ __typename?: 'Addresses', type?: string | null, name?: string | null, line1?: string | null, line2?: string | null, line3?: string | null, city?: string | null, state?: string | null, postalCode?: string | null, country?: string | null, primary?: boolean | null } | null> | null, contactPoints?: Array<{ __typename?: 'ContactPoints', id?: string | null, type?: string | null, name?: string | null, prefix?: string | null, value?: string | null, suffix?: string | null, primary?: boolean | null, mfaEnabled?: boolean | null } | null> | null, entities?: Array<{ __typename?: 'Entities', name?: string | null, type?: TypeEnum | null, externalId?: string | null, allowedActions?: Array<string | null> | null, primary?: boolean | null, addresses?: Array<{ __typename?: 'Addresses', type?: string | null, name?: string | null, line1?: string | null, line2?: string | null, line3?: string | null, city?: string | null, state?: string | null, postalCode?: string | null, country?: string | null, primary?: boolean | null } | null> | null, contactPoints?: Array<{ __typename?: 'ContactPoints', id?: string | null, type?: string | null, name?: string | null, prefix?: string | null, value?: string | null, suffix?: string | null, primary?: boolean | null, mfaEnabled?: boolean | null } | null> | null } | null> | null } | null };

export type GetTotalWorkspaceBalancesQueryVariables = Exact<{
  userId?: InputMaybe<Scalars['String']>;
}>;


export type GetTotalWorkspaceBalancesQuery = { __typename?: 'Query', getTotalWorkspaceBalances?: { __typename?: 'WorkspaceList', workspaces: Array<{ __typename?: 'Workspace', id: string, name?: string | null, shortTitle?: string | null, workspaceType?: WorkspaceType | null, totalBalance?: { __typename?: 'BalanceItem', availableBalance?: number | null, count?: number | null, asOfDateTime?: string | null } | null }> } | null };

export type GetUserEntitlementEntitiesQueryVariables = Exact<{ [key: string]: never; }>;


export type GetUserEntitlementEntitiesQuery = { __typename?: 'Query', getUserEntitlementEntities?: { __typename?: 'EntityList', status?: boolean | null, messages?: Array<string | null> | null, totalItems?: number | null, nextCursor?: string | null, entities?: Array<{ __typename?: 'Entity', externalId?: string | null, tenantId?: string | null, type: EntityType, subtype?: string | null } | null> | null } | null };

export type ListUserEntitlementsQueryVariables = Exact<{ [key: string]: never; }>;


export type ListUserEntitlementsQuery = { __typename?: 'Query', listUserEntitlements?: Array<{ __typename?: 'Entitlements', permissions?: Array<PermissionEnum | null> | null, functionDefinition?: { __typename?: 'FunctionDefinition', types?: Array<ItemType | null> | null, value?: string | null, category?: EntitlementCategory | null } | null } | null> | null };

export type GetUserUnacceptedTermsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetUserUnacceptedTermsQuery = { __typename?: 'Query', getMyUnacceptedTerms?: { __typename?: 'UserTermList', userTerms?: Array<{ __typename?: 'UserTerm', term?: { __typename?: 'Term', id?: string | null, externalId?: string | null, version?: string | null, title?: string | null, body?: string | null, createdDate?: string | null, updatedAt?: string | null } | null } | null> | null } | null };

export type ListAccountStatementsQueryVariables = Exact<{
  cursor?: InputMaybe<Scalars['String']>;
  accountID: Scalars['ID'];
  startDate?: InputMaybe<Scalars['String']>;
  endDate?: InputMaybe<Scalars['String']>;
}>;


export type ListAccountStatementsQuery = { __typename?: 'Query', listAccountStatements?: { __typename?: 'StatementList', status?: boolean | null, messages?: string | null, totalItems?: number | null, nextCursor?: string | null, documents?: Array<{ __typename?: 'Document', id?: string | null, dateCreated?: string | null, documentType?: string | null, items?: { __typename?: 'BinaryItemList', binaries?: Array<{ __typename?: 'BinaryItem', format?: string | null, itemId?: string | null } | null> | null } | null } | null> | null } | null };

export type ListAccountTimeseriesQueryVariables = Exact<{
  accountID: Scalars['ID'];
  numberOfDays?: InputMaybe<Scalars['Int']>;
}>;


export type ListAccountTimeseriesQuery = { __typename?: 'Query', listAccountTimeseries?: { __typename?: 'TimeseriesList', totalItems?: number | null, timeseries?: Array<{ __typename?: 'Timeseries', seriesDateTime: string, runningBalance?: number | null } | null> | null } | null };

export type ListAccountTransactionsSearchQueryVariables = Exact<{
  cursor?: InputMaybe<Scalars['String']>;
  accountID: Scalars['ID'];
  searchFilters: Array<SearchFilter> | SearchFilter;
}>;


export type ListAccountTransactionsSearchQuery = { __typename?: 'Query', listAccountTransactionsSearch?: { __typename?: 'TransactionList', totalItems?: number | null, nextCursor?: string | null, transactions?: Array<{ __typename?: 'Transaction', id: string, accountId: string, status: TransactionStatus, description: string, executedAmount: number, runningBalance?: number | null, executedCurrencyCode?: string | null, direction: TransactionDirection, createdDate: string, postedDate: string, executedDate: string, memo?: string | null, type: string, iconReference?: string | null, mainCategory?: string | null, latitude?: string | null, longitude?: string | null } | null> | null } | null };

export type ListAccountsListTimeseriesQueryVariables = Exact<{
  workspaceID: Scalars['ID'];
  accountIdList?: InputMaybe<Array<Scalars['String']> | Scalars['String']>;
  numberOfDays?: InputMaybe<Scalars['Int']>;
}>;


export type ListAccountsListTimeseriesQuery = { __typename?: 'Query', listAccountsListTimeseries?: { __typename?: 'TimeseriesList', totalItems?: number | null, timeseries?: Array<{ __typename?: 'Timeseries', seriesDateTime: string, runningBalance?: number | null } | null> | null } | null };

export type MarkReadUserNotificationsMutationVariables = Exact<{
  notificationIdList?: InputMaybe<Array<Scalars['String']> | Scalars['String']>;
}>;


export type MarkReadUserNotificationsMutation = { __typename?: 'Mutation', markReadUserNotifications?: string | null };

export type PostTenantEntityMutationVariables = Exact<{
  externalTenantId: Scalars['String'];
  createEntityDetails?: InputMaybe<CreateEntityDetails>;
}>;


export type PostTenantEntityMutation = { __typename?: 'Mutation', postTenantEntity?: { __typename?: 'EntityDetails', type: EntityType, subtype?: string | null, externalId?: string | null, externalTenantId?: string | null, accounts?: Array<{ __typename?: 'Account', id: string } | null> | null, users?: Array<{ __typename?: 'User', externalId?: string | null, externalTenantId?: string | null, externalIDPReference?: string | null, userRole?: UserRole | null } | null> | null } | null };

export type PutTenantEnrollmentUserMutationVariables = Exact<{
  workspaceId: Scalars['ID'];
  userId: Scalars['String'];
  permissionProfileDetails?: InputMaybe<UpdatePermissionProfileDetails>;
}>;


export type PutTenantEnrollmentUserMutation = { __typename?: 'Mutation', putTenantEnrollmentUser?: { __typename?: 'PermissionProfileDetails', id?: string | null, externalId?: string | null, externalTenantId?: string | null, externalUserId?: string | null, defaultWorkspaceExternalId?: string | null, type?: PermissionProfileType | null, isMaster?: boolean | null, entitledEntities?: Array<{ __typename?: 'EntitledEntity', id?: string | null, externalId?: string | null, externalTenantId?: string | null, type?: EntityType | null, externalPermissionProfileId?: string | null, isPrimary?: boolean | null } | null> | null } | null };

export type ReadNotificationsMutationVariables = Exact<{ [key: string]: never; }>;


export type ReadNotificationsMutation = { __typename?: 'Mutation', readNotifications?: string | null };

export type DeleteTenantUserAccountQueryVariables = Exact<{
  accountId: Scalars['ID'];
}>;


export type DeleteTenantUserAccountQuery = { __typename?: 'Query', deleteTenantUserAccount?: string | null };

export type RemoveTenantUserActionConfigurationMutationVariables = Exact<{
  actionId: Scalars['ID'];
}>;


export type RemoveTenantUserActionConfigurationMutation = { __typename?: 'Mutation', removeTenantUserActionConfiguration?: boolean | null };

export type ReplyToTenantUserMessageMutationVariables = Exact<{
  threadId: Scalars['ID'];
  message: MessageInput;
}>;


export type ReplyToTenantUserMessageMutation = { __typename?: 'Mutation', replyToTenantUserMessage?: string | null };

export type ResendInvitationMutationVariables = Exact<{
  externalUserId: Scalars['String'];
}>;


export type ResendInvitationMutation = { __typename?: 'Mutation', resendInvitation?: boolean | null };

export type UserNotificationsSubscriptionVariables = Exact<{ [key: string]: never; }>;


export type UserNotificationsSubscription = { __typename?: 'Subscription', userNotifications?: Array<{ __typename?: 'Notification', id: string, title: string, message: string, sentDateTime: string, readDateTime?: string | null, notificationType: TypeEnum, itemType: ItemTypeEnum, referenceItemId?: string | null, isRead: boolean, updated?: Array<{ __typename?: 'NotificationReference', itemType: ItemTypeEnum, itemId: string }> | null } | null> | null };

export type UpdateAccountMutationVariables = Exact<{
  accountID: Scalars['ID'];
  location?: InputMaybe<Location>;
  accountUpdate?: InputMaybe<AccountUpdateInput>;
}>;


export type UpdateAccountMutation = { __typename?: 'Mutation', updateAccount?: { __typename?: 'Account', id: string } | null };

export type UpdateTenantAccountNameMutationVariables = Exact<{
  accountID: Scalars['ID'];
  newName: Scalars['String'];
}>;


export type UpdateTenantAccountNameMutation = { __typename?: 'Mutation', updateTenantAccountName?: { __typename?: 'AccountUpdate', newName?: string | null } | null };

export type UpdateTenantUserProfileMutationVariables = Exact<{
  profile?: InputMaybe<UpdateTenantUserProfileRequest>;
}>;


export type UpdateTenantUserProfileMutation = { __typename?: 'Mutation', updateTenantUserProfile?: { __typename?: 'UserProfile', externalId?: string | null, username?: string | null, firstName?: string | null, lastName?: string | null, email?: string | null, addresses?: Array<{ __typename?: 'Addresses', type?: string | null, line1?: string | null, line2?: string | null, city?: string | null, state?: string | null, postalCode?: string | null, country?: string | null } | null> | null, contactPoints?: Array<{ __typename?: 'ContactPoints', type?: string | null, name?: string | null, value?: string | null } | null> | null } | null };

export type UpdateTenantUserActionConfigurationMutationVariables = Exact<{
  actionTypeId: Scalars['ID'];
  amount?: InputMaybe<Scalars['String']>;
  notifications?: InputMaybe<Array<InputMaybe<Scalars['String']>> | InputMaybe<Scalars['String']>>;
}>;


export type UpdateTenantUserActionConfigurationMutation = { __typename?: 'Mutation', updateTenantUserActionConfiguration?: boolean | null };

export type UpdateTenantUserCredentialsMutationVariables = Exact<{
  newUserName?: InputMaybe<Scalars['String']>;
  newPassword?: InputMaybe<Scalars['String']>;
}>;


export type UpdateTenantUserCredentialsMutation = { __typename?: 'Mutation', updateTenantUserCredentials?: boolean | null };

export type UpdateTenantUserMessageMutationVariables = Exact<{
  messageId: Scalars['ID'];
  message: MessageInput;
}>;


export type UpdateTenantUserMessageMutation = { __typename?: 'Mutation', updateTenantUserMessage?: string | null };

export type UpdateUserCardStatusQueryVariables = Exact<{
  accountId: Scalars['ID'];
  cardId: Scalars['ID'];
  cardAction: CardAction;
}>;


export type UpdateUserCardStatusQuery = { __typename?: 'Query', updateUserCardStatus?: { __typename?: 'Card', status: CardStatus } | null };

export type ConsentAchPersonalDisclosuresMutationVariables = Exact<{
  externalAccountld: Scalars['String'];
  accountNumber: Scalars['String'];
  routingNumber: Scalars['String'];
}>;


export type ConsentAchPersonalDisclosuresMutation = { __typename?: 'Mutation', consentACHPersonalDisclosures?: string | null };

export type UserEntitlementChangedSubscriptionVariables = Exact<{ [key: string]: never; }>;


export type UserEntitlementChangedSubscription = { __typename?: 'Subscription', userEntitlementChanged?: Array<{ __typename?: 'Entitlements', permissions?: Array<PermissionEnum | null> | null, functionDefinition?: { __typename?: 'FunctionDefinition', types?: Array<ItemType | null> | null, value?: string | null, category?: EntitlementCategory | null } | null } | null> | null };

export type ViewAccountStatementItemQueryVariables = Exact<{
  statementId?: InputMaybe<Scalars['String']>;
  itemId?: InputMaybe<Scalars['String']>;
}>;


export type ViewAccountStatementItemQuery = { __typename?: 'Query', viewAccountStatementItem?: string | null };

export type ViewBannerQueryVariables = Exact<{
  channel: Channel;
}>;


export type ViewBannerQuery = { __typename?: 'Query', viewBanner?: Array<{ __typename?: 'BannerResponse', id?: string | null, name?: string | null, title?: string | null, channel?: Channel | null, bodyText?: string | null, ctaText?: string | null, ctaUrl?: string | null, startDateTime?: string | null, endDateTime?: string | null, insertedAt?: string | null, updatedAt?: string | null } | null> | null };

export const AcceptUserPendingTermsDocument = gql`
    mutation acceptUserPendingTerms($termIds: [String!]!) {
  acceptMyTerms(termIds: $termIds)
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class AcceptUserPendingTermsGQL extends Apollo.Mutation<AcceptUserPendingTermsMutation, AcceptUserPendingTermsMutationVariables> {
    document = AcceptUserPendingTermsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const AddTenantUserEntitiesDocument = gql`
    mutation addTenantUserEntities($tenantId: String, $workspaceID: ID!, $userId: String, $user: CreateEntityRequest) {
  addTenantUserEntities(
    tenantId: $tenantId
    workspaceID: $workspaceID
    userId: $userId
    user: $user
  ) {
    username
    externalId
    firstName
    lastName
    idpStatus
    userType
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class AddTenantUserEntitiesGQL extends Apollo.Mutation<AddTenantUserEntitiesMutation, AddTenantUserEntitiesMutationVariables> {
    document = AddTenantUserEntitiesDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const CreateTenantUserDocument = gql`
    mutation createTenantUser($workspaceID: ID!, $user: CreateUserRequest, $tenantId: String) {
  createTenantUser(workspaceID: $workspaceID, tenantId: $tenantId, user: $user) {
    username
    externalId
    firstName
    lastName
    userType
    idpStatus
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class CreateTenantUserGQL extends Apollo.Mutation<CreateTenantUserMutation, CreateTenantUserMutationVariables> {
    document = CreateTenantUserDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const CreateTenantUserActionConfigurationDocument = gql`
    mutation createTenantUserActionConfiguration($actionTypeId: String, $target: String, $amount: String, $notifications: [String]) {
  createTenantUserActionConfiguration(
    userActionRequest: {actionTypeId: $actionTypeId, target: $target, input: $amount, notifications: $notifications}
  )
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class CreateTenantUserActionConfigurationGQL extends Apollo.Mutation<CreateTenantUserActionConfigurationMutation, CreateTenantUserActionConfigurationMutationVariables> {
    document = CreateTenantUserActionConfigurationDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const CreateTenantUserMessageDocument = gql`
    mutation createTenantUserMessage($message: MessageInput!) {
  createTenantUserMessage(message: $message)
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class CreateTenantUserMessageGQL extends Apollo.Mutation<CreateTenantUserMessageMutation, CreateTenantUserMessageMutationVariables> {
    document = CreateTenantUserMessageDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const DeauthorizeUserDocument = gql`
    mutation deauthorizeUser($externalTenantId: String!, $externalUserId: String!, $workspaceID: ID!) {
  deauthorizeUser(
    externalTenantId: $externalTenantId
    workspaceID: $workspaceID
    externalUserId: $externalUserId
  )
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class DeauthorizeUserGQL extends Apollo.Mutation<DeauthorizeUserMutation, DeauthorizeUserMutationVariables> {
    document = DeauthorizeUserDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const DeleteTenantUserExchangeDocument = gql`
    mutation deleteTenantUserExchange($externalExchangeId: ID!) {
  deleteTenantUserExchange(externalExchangeId: $externalExchangeId) {
    exchangeTransactionId
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class DeleteTenantUserExchangeGQL extends Apollo.Mutation<DeleteTenantUserExchangeMutation, DeleteTenantUserExchangeMutationVariables> {
    document = DeleteTenantUserExchangeDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const DeleteTenantUserMessageDocument = gql`
    mutation deleteTenantUserMessage($messageId: ID!) {
  deleteTenantUserMessage(messageId: $messageId)
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class DeleteTenantUserMessageGQL extends Apollo.Mutation<DeleteTenantUserMessageMutation, DeleteTenantUserMessageMutationVariables> {
    document = DeleteTenantUserMessageDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const SignPaymentDocument = gql`
    mutation SignPayment($fromAccount: String!, $executionDate: String!, $paymentType: PaymentType!, $amount: String!, $currencyCode: String!, $toAccount: String, $accountType: AccountType, $accountCategory: AccountCategory, $firstName: String, $lastName: String, $businessName: String, $routingNumber: String, $accountNumber: String, $memo: String) {
  signPayment(
    payment: {fromAccount: $fromAccount, executionDate: $executionDate, paymentType: $paymentType, memo: $memo, transferTransactionInformation: {toAccount: $toAccount, firstName: $firstName, lastName: $lastName, businessName: $businessName, routingNumber: $routingNumber, accountNumber: $accountNumber, accountType: $accountType, accountCategory: $accountCategory, instructedAmount: {amount: $amount, currencyCode: $currencyCode}}}
  ) {
    digitalSignature
    idempotencyKey
    consentDetails {
      consentRequired
      disclosureVersion
      disclosureContent
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class SignPaymentGQL extends Apollo.Mutation<SignPaymentMutation, SignPaymentMutationVariables> {
    document = SignPaymentDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ExecutePaymentDocument = gql`
    mutation ExecutePayment($digitalSignature: String!, $idempotencyKey: String!, $fromAccount: String!, $executionDate: String!, $paymentType: PaymentType!, $amount: String!, $currencyCode: String!, $toAccount: String, $accountType: AccountType, $accountCategory: AccountCategory, $firstName: String, $lastName: String, $businessName: String, $routingNumber: String, $accountNumber: String, $memo: String) {
  executePayment(
    payment: {digitalSignature: $digitalSignature, idempotencyKey: $idempotencyKey, fromAccount: $fromAccount, executionDate: $executionDate, paymentType: $paymentType, memo: $memo, transferTransactionInformation: {toAccount: $toAccount, firstName: $firstName, lastName: $lastName, businessName: $businessName, routingNumber: $routingNumber, accountNumber: $accountNumber, accountType: $accountType, accountCategory: $accountCategory, instructedAmount: {amount: $amount, currencyCode: $currencyCode}}}
  ) {
    exchangeTransactionId
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class ExecutePaymentGQL extends Apollo.Mutation<ExecutePaymentMutation, ExecutePaymentMutationVariables> {
    document = ExecutePaymentDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const FeatureFlagChangedDocument = gql`
    subscription featureFlagChanged {
  featureFlagChanged {
    externalId
    featureFlagName
    enabled
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class FeatureFlagChangedGQL extends Apollo.Subscription<FeatureFlagChangedSubscription, FeatureFlagChangedSubscriptionVariables> {
    document = FeatureFlagChangedDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetAchBlackoutDatesAndTimeDocument = gql`
    query getACHBlackoutDatesAndTime($includeHistorical: Boolean!) {
  getACHBlackoutDatesAndTime(includeHistorical: $includeHistorical) {
    achCutOffTime {
      timezone
      disabledFromTime
    }
    disabledDates
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetAchBlackoutDatesAndTimeGQL extends Apollo.Query<GetAchBlackoutDatesAndTimeQuery, GetAchBlackoutDatesAndTimeQueryVariables> {
    document = GetAchBlackoutDatesAndTimeDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetAccountCardsDocument = gql`
    query getAccountCards($accountId: ID!) {
  getAccountCards(accountId: $accountId) {
    type
    id
    subtype
    name
    number
    startDate
    expiryDate
    closeDate
    holderName
    network
    status
    currencyCode
    attributes {
      name
      value
    }
    cardLimit {
      id
      channel
      frequency
      amount
      maxAmount
      minAmount
      type
    }
    accounts {
      id
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetAccountCardsGQL extends Apollo.Query<GetAccountCardsQuery, GetAccountCardsQueryVariables> {
    document = GetAccountCardsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetAccountDetailsDocument = gql`
    query getAccountDetails($workspaceID: ID!, $accountID: ID!) {
  getAccountDetails(workspaceID: $workspaceID, accountID: $accountID) {
    id
    name
    type
    number
    dateOpened
    dateClosed
    source
    status
    creditInformation {
      interestPaidYTD
      interestEarnedCM
    }
    balances {
      availableBalance
      currentBalance
      cashBalance
      minimumBalance
      outstandingBalance
      principalBalance
      accruedInterest
      investmentBalance
      payOffAmount
      ledgerBalance
      originalPrincipal
    }
    product {
      id
      number
      type
      typeName
      subType
      subTypeName
    }
    creditInterest {
      rate
      termsUnit
      terms
      perDiem
      frequency
      interestRateType
    }
    loanInterest {
      rate
      termsUnit
      terms
      perDiem
      frequency
      interestRateType
    }
    routingnumbers {
      number
      type
    }
    dateClosed
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetAccountDetailsGQL extends Apollo.Query<GetAccountDetailsQuery, GetAccountDetailsQueryVariables> {
    document = GetAccountDetailsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetAccountNumberUnmaskDocument = gql`
    query getAccountNumberUnmask($workspaceID: ID!, $accountID: ID!, $masked: Boolean) {
  getAccountDetails(
    workspaceID: $workspaceID
    accountID: $accountID
    masked: $masked
  ) {
    id
    number
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetAccountNumberUnmaskGQL extends Apollo.Query<GetAccountNumberUnmaskQuery, GetAccountNumberUnmaskQueryVariables> {
    document = GetAccountNumberUnmaskDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetAccountTransactionDocument = gql`
    query getAccountTransaction($accountID: ID!, $transactionID: ID!) {
  getAccountTransaction(accountID: $accountID, transactionID: $transactionID) {
    id
    accountId
    status
    description
    executedAmount
    runningBalance
    executedCurrencyCode
    direction
    iconReference
    createdDate
    postedDate
    executedDate
    memo
    mainCategory
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetAccountTransactionGQL extends Apollo.Query<GetAccountTransactionQuery, GetAccountTransactionQueryVariables> {
    document = GetAccountTransactionDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ListAccountsDocument = gql`
    query listAccounts($workspaceID: ID!, $fieldId: Boolean = false, $fieldTitle: Boolean = true, $fieldName: Boolean = false, $fieldType: Boolean = false, $fieldNumber: Boolean = false, $fieldDateOpened: Boolean = false, $fieldDateClosed: Boolean = false, $fieldSource: Boolean = false, $fieldStatus: Boolean = false, $fieldInterestPaidYTD: Boolean = false, $fieldInterestEarnedCM: Boolean = false, $fieldAvailableBalance: Boolean = false, $fieldCurrentBalance: Boolean = false, $fieldCashBalance: Boolean = false, $fieldMinimumBalance: Boolean = false, $fieldOutstandingBalance: Boolean = false, $fieldPrincipalBalance: Boolean = false, $fieldAccruedInterest: Boolean = false, $fieldInvestmentBalance: Boolean = false, $fieldPayOffAmount: Boolean = false, $fieldLedgerBalance: Boolean = false, $fieldOriginalPrincipal: Boolean = false, $fieldProductId: Boolean = false, $fieldProductNumber: Boolean = false, $fieldProductType: Boolean = false, $fieldProductTypeName: Boolean = false, $fieldProductSubType: Boolean = false, $fieldProductSubTypeName: Boolean = false, $fieldCreditInterestRate: Boolean = false, $fieldCreditInterestTermsUnit: Boolean = false, $fieldCreditInterestTerms: Boolean = false, $fieldCreditInterestPerDiem: Boolean = false, $fieldCreditInterestFrequency: Boolean = false, $fieldCreditInterestInterestRateType: Boolean = false, $fieldLoanInterestRate: Boolean = false, $fieldLoanInterestTermsUnit: Boolean = false, $fieldLoanInterestTerms: Boolean = false, $fieldLoanInterestPerDiem: Boolean = false, $fieldLoanInterestFrequency: Boolean = false, $fieldLoanInterestInterestRateType: Boolean = false, $fieldRoutingNumber: Boolean = false, $fieldRoutingType: Boolean = false) {
  listAccounts(workspaceID: $workspaceID) {
    id @include(if: $fieldId)
    title @include(if: $fieldTitle)
    name @include(if: $fieldName)
    type @include(if: $fieldType)
    number @include(if: $fieldNumber)
    dateOpened @include(if: $fieldDateOpened)
    dateClosed @include(if: $fieldDateClosed)
    source @include(if: $fieldSource)
    status @include(if: $fieldStatus)
    creditInformation {
      interestPaidYTD @include(if: $fieldInterestPaidYTD)
      interestEarnedCM @include(if: $fieldInterestEarnedCM)
    }
    balances {
      availableBalance @include(if: $fieldAvailableBalance)
      currentBalance @include(if: $fieldCurrentBalance)
      cashBalance @include(if: $fieldCashBalance)
      minimumBalance @include(if: $fieldMinimumBalance)
      outstandingBalance @include(if: $fieldOutstandingBalance)
      principalBalance @include(if: $fieldPrincipalBalance)
      accruedInterest @include(if: $fieldAccruedInterest)
      investmentBalance @include(if: $fieldInvestmentBalance)
      payOffAmount @include(if: $fieldPayOffAmount)
      ledgerBalance @include(if: $fieldLedgerBalance)
      originalPrincipal @include(if: $fieldOriginalPrincipal)
    }
    product {
      id @include(if: $fieldProductId)
      number @include(if: $fieldProductNumber)
      type @include(if: $fieldProductType)
      typeName @include(if: $fieldProductTypeName)
      subType @include(if: $fieldProductSubType)
      subTypeName @include(if: $fieldProductSubTypeName)
    }
    creditInterest {
      rate @include(if: $fieldCreditInterestRate)
      termsUnit @include(if: $fieldCreditInterestTermsUnit)
      terms @include(if: $fieldCreditInterestTerms)
      perDiem @include(if: $fieldCreditInterestPerDiem)
      frequency @include(if: $fieldCreditInterestFrequency)
      interestRateType @include(if: $fieldCreditInterestInterestRateType)
    }
    loanInterest {
      rate @include(if: $fieldLoanInterestRate)
      termsUnit @include(if: $fieldLoanInterestTermsUnit)
      terms @include(if: $fieldLoanInterestTerms)
      perDiem @include(if: $fieldLoanInterestPerDiem)
      frequency @include(if: $fieldLoanInterestFrequency)
      interestRateType @include(if: $fieldLoanInterestInterestRateType)
    }
    routingnumbers {
      number @include(if: $fieldRoutingNumber)
      type @include(if: $fieldRoutingType)
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class ListAccountsGQL extends Apollo.Query<ListAccountsQuery, ListAccountsQueryVariables> {
    document = ListAccountsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ListAccountTransactionsDocument = gql`
    query listAccountTransactions($cursor: String, $accountID: ID!, $fieldTotalItems: Boolean = false, $fieldNextCursor: Boolean = false, $fieldId: Boolean = false, $fieldAccountId: Boolean = false, $fieldStatus: Boolean = false, $fieldDescription: Boolean = false, $fieldExecutedAmount: Boolean = false, $fieldRunningBalance: Boolean = false, $fieldExecutedCurrencyCode: Boolean = false, $fieldDirection: Boolean = false, $fieldType: Boolean = false, $fieldIconReference: Boolean = false, $fieldCreatedDate: Boolean = false, $fieldPostedDate: Boolean = false, $fieldExecutedDate: Boolean = false, $fieldMemo: Boolean = false, $fieldMainCategory: Boolean = false) {
  listAccountTransactions(accountID: $accountID, cursor: $cursor) {
    totalItems @include(if: $fieldTotalItems)
    nextCursor @include(if: $fieldNextCursor)
    transactions {
      id @include(if: $fieldId)
      accountId @include(if: $fieldAccountId)
      status @include(if: $fieldStatus)
      description @include(if: $fieldDescription)
      executedAmount @include(if: $fieldExecutedAmount)
      runningBalance @include(if: $fieldRunningBalance)
      executedCurrencyCode @include(if: $fieldExecutedCurrencyCode)
      direction @include(if: $fieldDirection)
      type @include(if: $fieldType)
      iconReference @include(if: $fieldIconReference)
      createdDate @include(if: $fieldCreatedDate)
      postedDate @include(if: $fieldPostedDate)
      executedDate @include(if: $fieldExecutedDate)
      memo @include(if: $fieldMemo)
      mainCategory @include(if: $fieldMainCategory)
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class ListAccountTransactionsGQL extends Apollo.Query<ListAccountTransactionsQuery, ListAccountTransactionsQueryVariables> {
    document = ListAccountTransactionsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ListWorkspacesDocument = gql`
    query listWorkspaces {
  listWorkspaces {
    defaultId
    workspaces {
      id
      name
      shortTitle
      workspaceType
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class ListWorkspacesGQL extends Apollo.Query<ListWorkspacesQuery, ListWorkspacesQueryVariables> {
    document = ListWorkspacesDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ListAuditMessagesDocument = gql`
    query listAuditMessages($cursor: String, $permission: String, $startDate: String, $endDate: String) {
  listAuditMessages(
    cursor: $cursor
    permission: $permission
    startDate: $startDate
    endDate: $endDate
  ) {
    nextCursor
    messages {
      id
      description
      permission
      messageCategory
      messageStatus
      messageType
      createdDate
      userAgent
      sessionState
      showInFeed
      metaData
    }
    totalItems
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class ListAuditMessagesGQL extends Apollo.Query<ListAuditMessagesQuery, ListAuditMessagesQueryVariables> {
    document = ListAuditMessagesDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ListAuditMessagesSearchDocument = gql`
    query listAuditMessagesSearch($startDateTime: String, $endDateTime: String, $cursor: String, $searchFilters: [searchFilter!]!) {
  listAuditMessagesSearch(
    startDateTime: $startDateTime
    endDateTime: $endDateTime
    cursor: $cursor
    searchFilters: $searchFilters
  ) {
    nextCursor
    messages {
      id
      description
      permission
      messageCategory
      messageStatus
      messageType
      createdDate
      userAgent
      sessionState
      showInFeed
      metaData
    }
    totalItems
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class ListAuditMessagesSearchGQL extends Apollo.Query<ListAuditMessagesSearchQuery, ListAuditMessagesSearchQueryVariables> {
    document = ListAuditMessagesSearchDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantUsersDocument = gql`
    query getTenantUsers($workspaceID: ID!) {
  getTenantUsers(workspaceID: $workspaceID) {
    users {
      externalId
      externalReference
      externalWorkflowId
      externalIDPReference
      externalTenantId
      idpStatus
      status
      username
      firstName
      lastName
      email
      emailVerified
      enabled
      userType
      lastInviteSentAt
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantUsersGQL extends Apollo.Query<GetTenantUsersQuery, GetTenantUsersQueryVariables> {
    document = GetTenantUsersDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ListExternalAccountsDocument = gql`
    query listExternalAccounts($workspaceID: ID!, $masked: Boolean, $location: Location!) {
  listAccounts(workspaceID: $workspaceID, masked: $masked, location: $location) {
    id
    name
    type
    number
    dateClosed
    source
    status
    currencyCode
    preferences {
      name
      value
    }
    PaymentNetworks {
      allowTo
      allowFrom
      type
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class ListExternalAccountsGQL extends Apollo.Query<ListExternalAccountsQuery, ListExternalAccountsQueryVariables> {
    document = ListExternalAccountsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ListNotificationsDocument = gql`
    query listNotifications($cursor: String, $startDate: String, $endDate: String, $isRead: Boolean) {
  listNotifications(
    cursor: $cursor
    startDate: $startDate
    endDate: $endDate
    isRead: $isRead
  ) {
    nextCursor
    totalItems
    notifications {
      id
      title
      message
      sentDateTime
      readDateTime
      notificationType
      itemType
      isRead
      updated {
        itemType
        itemId
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class ListNotificationsGQL extends Apollo.Query<ListNotificationsQuery, ListNotificationsQueryVariables> {
    document = ListNotificationsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetSsoApplicationDetailsDocument = gql`
    query getSsoApplicationDetails($workspaceID: ID!) {
  getSsoApplicationDetails(
    workspaceID: $workspaceID
    externalApplicationId: "FINICITY"
  ) {
    name
    ssourl
    token
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetSsoApplicationDetailsGQL extends Apollo.Query<GetSsoApplicationDetailsQuery, GetSsoApplicationDetailsQueryVariables> {
    document = GetSsoApplicationDetailsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetSystemStatusDocument = gql`
    query getSystemStatus {
  getSystemStatus {
    cacheStatus
    coreStatus
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetSystemStatusGQL extends Apollo.Query<GetSystemStatusQuery, GetSystemStatusQueryVariables> {
    document = GetSystemStatusDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantActionTypeConfigurationDocument = gql`
    query getTenantActionTypeConfiguration {
  getTenantActionTypeConfiguration {
    actionTypes {
      id
      name
      actionType
      actionCategory
      supportedNotifications
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantActionTypeConfigurationGQL extends Apollo.Query<GetTenantActionTypeConfigurationQuery, GetTenantActionTypeConfigurationQueryVariables> {
    document = GetTenantActionTypeConfigurationDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantEnrollmentEntitlementsGroupsDocument = gql`
    query getTenantEnrollmentEntitlementsGroups($externalTenantId: String!, $itemType: ItemType) {
  getTenantEnrollmentEntitlementsGroups(
    externalTenantId: $externalTenantId
    itemType: $itemType
  ) {
    totalItems
    nextCursor
    status
    entitlementsGroups {
      externalParentId
      localized
      inherited
      externalId
      externalTenantId
      name
      itemTypes
      entitlements {
        externalId
        permissions
        functionDefinition {
          externalId
          externalTenantId
          group
          value
          category
          types
        }
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantEnrollmentEntitlementsGroupsGQL extends Apollo.Query<GetTenantEnrollmentEntitlementsGroupsQuery, GetTenantEnrollmentEntitlementsGroupsQueryVariables> {
    document = GetTenantEnrollmentEntitlementsGroupsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantEntitiesDocument = gql`
    query getTenantEntities($externalTenantId: String!) {
  getTenantEntities(externalTenantId: $externalTenantId) {
    status
    totalItems
    entities {
      externalId
      externalTenantId
      type
      subtype
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantEntitiesGQL extends Apollo.Query<GetTenantEntitiesQuery, GetTenantEntitiesQueryVariables> {
    document = GetTenantEntitiesDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantEntityDocument = gql`
    query getTenantEntity($externalTenantId: String!, $externalEntityId: String!) {
  getTenantEntity(
    externalTenantId: $externalTenantId
    externalEntityId: $externalEntityId
  ) {
    type
    subtype
    externalId
    externalTenantId
    accounts {
      id
    }
    users {
      externalId
      externalTenantId
      externalIDPReference
      userRole
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantEntityGQL extends Apollo.Query<GetTenantEntityQuery, GetTenantEntityQueryVariables> {
    document = GetTenantEntityDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantEntityAccountsDocument = gql`
    query getTenantEntityAccounts($externalTenantId: String!, $externalEntityId: String!) {
  getTenantEntityAccounts(
    externalTenantId: $externalTenantId
    externalEntityId: $externalEntityId
  ) {
    status
    totalItems
    accounts {
      externalId
      externalTenantId
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantEntityAccountsGQL extends Apollo.Query<GetTenantEntityAccountsQuery, GetTenantEntityAccountsQueryVariables> {
    document = GetTenantEntityAccountsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantEntityUsersDocument = gql`
    query getTenantEntityUsers($externalTenantId: String!, $externalEntityId: String!) {
  getTenantEntityUsers(
    externalTenantId: $externalTenantId
    externalEntityId: $externalEntityId
  ) {
    status
    totalItems
    users {
      externalId
      externalTenantId
      externalIDPReference
      userRole
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantEntityUsersGQL extends Apollo.Query<GetTenantEntityUsersQuery, GetTenantEntityUsersQueryVariables> {
    document = GetTenantEntityUsersDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantFeatureFlagsDocument = gql`
    query getTenantFeatureFlags {
  getTenantFeatureFlags {
    featureFlags {
      externalId
      featureFlagName
      enabled
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantFeatureFlagsGQL extends Apollo.Query<GetTenantFeatureFlagsQuery, GetTenantFeatureFlagsQueryVariables> {
    document = GetTenantFeatureFlagsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantHierarchyDocument = gql`
    query getTenantHierarchy {
  getTenantHierarchy {
    id
    externalId
    displayName
    children {
      parentId
      id
      externalParentId
      externalId
      displayName
      children {
        parentId
        id
        externalParentId
        externalId
        displayName
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantHierarchyGQL extends Apollo.Query<GetTenantHierarchyQuery, GetTenantHierarchyQueryVariables> {
    document = GetTenantHierarchyDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantProfileByUserDocument = gql`
    query getTenantProfileByUser($tenantId: String, $userId: String) {
  getTenantProfileByUser(tenantId: $tenantId, userId: $userId) {
    externalId
    username
    firstName
    lastName
    email
    emailVerified
    enabled
    lastLogin
    userType
    allowedActions
    addresses {
      type
      name
      line1
      line2
      line3
      city
      state
      postalCode
      country
      primary
    }
    contactPoints {
      id
      type
      name
      prefix
      value
      suffix
      primary
      mfaEnabled
    }
    entities {
      externalId
      allowedActions
      primary
      addresses {
        type
        name
        line1
        line2
        line3
        city
        state
        postalCode
        country
        primary
      }
      contactPoints {
        id
        type
        name
        prefix
        value
        suffix
        primary
        mfaEnabled
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantProfileByUserGQL extends Apollo.Query<GetTenantProfileByUserQuery, GetTenantProfileByUserQueryVariables> {
    document = GetTenantProfileByUserDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantUserActionConfigurationDocument = gql`
    query getTenantUserActionConfiguration {
  getTenantUserActionConfiguration {
    actionConfiguration {
      id
      actionTypeId
      target
      input
      notifications
      status
    }
  }
  getTenantActionTypeConfiguration {
    actionTypes {
      id
      name
      actionType
      actionCategory
      supportedNotifications
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantUserActionConfigurationGQL extends Apollo.Query<GetTenantUserActionConfigurationQuery, GetTenantUserActionConfigurationQueryVariables> {
    document = GetTenantUserActionConfigurationDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantUserExchangeAccountsDocument = gql`
    query getTenantUserExchangeAccounts($accountID: ID, $workspaceID: ID!, $directionFilter: String!) {
  getTenantUserExchangeAccounts(
    accountID: $accountID
    workspaceID: $workspaceID
    directionFilter: $directionFilter
  ) {
    direction
    accounts {
      id
      name
      number
      title
      balances {
        availableBalance
        currentBalance
        cashBalance
        minimumBalance
        outstandingBalance
        principalBalance
        accruedInterest
        investmentBalance
        payOffAmount
        ledgerBalance
        originalPrincipal
      }
      product {
        id
        number
        type
        typeName
        subType
        subTypeName
      }
      currencyCode
      balances {
        availableBalance
      }
      routingNumbers {
        type
        number
      }
      location
      readOnly
      externalAccountCategory
      externalAccountType
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantUserExchangeAccountsGQL extends Apollo.Query<GetTenantUserExchangeAccountsQuery, GetTenantUserExchangeAccountsQueryVariables> {
    document = GetTenantUserExchangeAccountsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantUserExchangesDocument = gql`
    query getTenantUserExchanges($workspaceID: ID!, $limit: Int, $cursor: String) {
  getTenantUserExchanges(
    workspaceID: $workspaceID
    limit: $limit
    cursor: $cursor
  ) {
    nextCursor
    totalItems
    exchanges {
      id
      type
      amount
      executionDate
      debtor {
        id
        name
        number
      }
      creditor {
        id
        name
        number
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantUserExchangesGQL extends Apollo.Query<GetTenantUserExchangesQuery, GetTenantUserExchangesQueryVariables> {
    document = GetTenantUserExchangesDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantUserExchangesTotalDocument = gql`
    query getTenantUserExchangesTotal($workspaceID: ID!, $limit: Int, $cursor: String) {
  getTenantUserExchanges(
    workspaceID: $workspaceID
    limit: $limit
    cursor: $cursor
  ) {
    totalItems
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantUserExchangesTotalGQL extends Apollo.Query<GetTenantUserExchangesTotalQuery, GetTenantUserExchangesTotalQueryVariables> {
    document = GetTenantUserExchangesTotalDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantUserMasterPermissionProfileDocument = gql`
    query getTenantUserMasterPermissionProfile($externalTenantId: String, $externalUserId: String) {
  getTenantUserMasterPermissionProfile(
    externalTenantId: $externalTenantId
    externalUserId: $externalUserId
  ) {
    id
    externalId
    externalTenantId
    externalUserId
    defaultWorkspaceExternalId
    type
    isMaster
    entitledAccounts {
      externalId
      entitlementsGroups {
        externalId
      }
    }
    userEntitlementsGroups {
      externalId
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantUserMasterPermissionProfileGQL extends Apollo.Query<GetTenantUserMasterPermissionProfileQuery, GetTenantUserMasterPermissionProfileQueryVariables> {
    document = GetTenantUserMasterPermissionProfileDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantUserMessagesDocument = gql`
    query getTenantUserMessages($cursor: String, $limit: Int) {
  getTenantUserMessages(cursor: $cursor, limit: $limit) {
    totalItems
    nextCursor
    threads {
      id
      topic
      updatedAt
      assignedToExternalUserId
      assignedToFirstName
      assignedToLastName
      userExternalId
      userFirstName
      userLastName
      status
      messages {
        id
        sentAt
        read
        draft
        body
        senderExternalUserId
        receiverExternalUserId
        senderFirstName
        senderLastName
        receiverFirstName
        receiverLastName
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantUserMessagesGQL extends Apollo.Query<GetTenantUserMessagesQuery, GetTenantUserMessagesQueryVariables> {
    document = GetTenantUserMessagesDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantUserThreadDetailsDocument = gql`
    query getTenantUserThreadDetails($threadId: String!) {
  getTenantUserThreadDetails(threadId: $threadId) {
    id
    status
    topic
    updatedAt
    userExternalId
    userFirstName
    userLastName
    assignedToExternalUserId
    assignedToFirstName
    assignedToLastName
    messages {
      id
      body
      sentAt
      draft
      read
      senderExternalUserId
      receiverExternalUserId
      senderFirstName
      senderLastName
      receiverFirstName
      receiverLastName
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantUserThreadDetailsGQL extends Apollo.Query<GetTenantUserThreadDetailsQuery, GetTenantUserThreadDetailsQueryVariables> {
    document = GetTenantUserThreadDetailsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetUnreadMessageCountDocument = gql`
    query getUnreadMessageCount($cursor: String, $limit: Int) {
  getTenantUserMessages(cursor: $cursor, limit: $limit) {
    threads {
      messages {
        read
        senderExternalUserId
        draft
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetUnreadMessageCountGQL extends Apollo.Query<GetUnreadMessageCountQuery, GetUnreadMessageCountQueryVariables> {
    document = GetUnreadMessageCountDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetUserNameDocument = gql`
    query getUserName {
  getTenantUserProfile {
    externalId
    firstName
    lastName
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetUserNameGQL extends Apollo.Query<GetUserNameQuery, GetUserNameQueryVariables> {
    document = GetUserNameDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetUserLastLoginDocument = gql`
    query getUserLastLogin {
  getTenantUserProfile {
    firstName
    lastLogin
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetUserLastLoginGQL extends Apollo.Query<GetUserLastLoginQuery, GetUserLastLoginQueryVariables> {
    document = GetUserLastLoginDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantUserProfileDocument = gql`
    query getTenantUserProfile($isUnique: Boolean) {
  getTenantUserProfile(isUnique: $isUnique) {
    externalId
    username
    firstName
    lastName
    externalTenantId
    email
    emailVerified
    enabled
    idpStatus
    userType
    lastLogin
    allowedActions
    addresses {
      type
      name
      line1
      line2
      line3
      city
      state
      postalCode
      country
      primary
    }
    contactPoints {
      id
      type
      name
      prefix
      value
      suffix
      primary
      mfaEnabled
    }
    entities {
      name
      type
      externalId
      allowedActions
      primary
      addresses {
        type
        name
        line1
        line2
        line3
        city
        state
        postalCode
        country
        primary
      }
      contactPoints {
        id
        type
        name
        prefix
        value
        suffix
        primary
        mfaEnabled
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantUserProfileGQL extends Apollo.Query<GetTenantUserProfileQuery, GetTenantUserProfileQueryVariables> {
    document = GetTenantUserProfileDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTotalWorkspaceBalancesDocument = gql`
    query getTotalWorkspaceBalances($userId: String) {
  getTotalWorkspaceBalances(userId: $userId) {
    workspaces {
      id
      name
      shortTitle
      workspaceType
      totalBalance {
        availableBalance
        count
        asOfDateTime
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTotalWorkspaceBalancesGQL extends Apollo.Query<GetTotalWorkspaceBalancesQuery, GetTotalWorkspaceBalancesQueryVariables> {
    document = GetTotalWorkspaceBalancesDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetUserEntitlementEntitiesDocument = gql`
    query getUserEntitlementEntities {
  getUserEntitlementEntities {
    status
    messages
    totalItems
    nextCursor
    entities {
      externalId
      tenantId
      type
      subtype
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetUserEntitlementEntitiesGQL extends Apollo.Query<GetUserEntitlementEntitiesQuery, GetUserEntitlementEntitiesQueryVariables> {
    document = GetUserEntitlementEntitiesDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ListUserEntitlementsDocument = gql`
    query listUserEntitlements {
  listUserEntitlements {
    functionDefinition {
      types
      value
      category
    }
    permissions
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class ListUserEntitlementsGQL extends Apollo.Query<ListUserEntitlementsQuery, ListUserEntitlementsQueryVariables> {
    document = ListUserEntitlementsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetUserUnacceptedTermsDocument = gql`
    query getUserUnacceptedTerms {
  getMyUnacceptedTerms {
    userTerms {
      term {
        id
        externalId
        version
        title
        body
        createdDate
        updatedAt
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetUserUnacceptedTermsGQL extends Apollo.Query<GetUserUnacceptedTermsQuery, GetUserUnacceptedTermsQueryVariables> {
    document = GetUserUnacceptedTermsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ListAccountStatementsDocument = gql`
    query listAccountStatements($cursor: String, $accountID: ID!, $startDate: String, $endDate: String) {
  listAccountStatements(
    accountID: $accountID
    cursor: $cursor
    startDate: $startDate
    endDate: $endDate
  ) {
    status
    messages
    totalItems
    nextCursor
    documents {
      id
      dateCreated
      documentType
      items {
        binaries {
          format
          itemId
        }
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class ListAccountStatementsGQL extends Apollo.Query<ListAccountStatementsQuery, ListAccountStatementsQueryVariables> {
    document = ListAccountStatementsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ListAccountTimeseriesDocument = gql`
    query listAccountTimeseries($accountID: ID!, $numberOfDays: Int) {
  listAccountTimeseries(accountID: $accountID, numberOfDays: $numberOfDays) {
    totalItems
    timeseries {
      seriesDateTime
      runningBalance
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class ListAccountTimeseriesGQL extends Apollo.Query<ListAccountTimeseriesQuery, ListAccountTimeseriesQueryVariables> {
    document = ListAccountTimeseriesDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ListAccountTransactionsSearchDocument = gql`
    query listAccountTransactionsSearch($cursor: String, $accountID: ID!, $searchFilters: [searchFilter!]!) {
  listAccountTransactionsSearch(
    accountID: $accountID
    cursor: $cursor
    searchFilters: $searchFilters
  ) {
    totalItems
    nextCursor
    transactions {
      id
      accountId
      status
      description
      executedAmount
      runningBalance
      executedCurrencyCode
      direction
      createdDate
      postedDate
      executedDate
      memo
      type
      iconReference
      mainCategory
      latitude
      longitude
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class ListAccountTransactionsSearchGQL extends Apollo.Query<ListAccountTransactionsSearchQuery, ListAccountTransactionsSearchQueryVariables> {
    document = ListAccountTransactionsSearchDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ListAccountsListTimeseriesDocument = gql`
    query listAccountsListTimeseries($workspaceID: ID!, $accountIdList: [String!], $numberOfDays: Int) {
  listAccountsListTimeseries(
    workspaceID: $workspaceID
    accountIdList: $accountIdList
    numberOfDays: $numberOfDays
  ) {
    totalItems
    timeseries {
      seriesDateTime
      runningBalance
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class ListAccountsListTimeseriesGQL extends Apollo.Query<ListAccountsListTimeseriesQuery, ListAccountsListTimeseriesQueryVariables> {
    document = ListAccountsListTimeseriesDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const MarkReadUserNotificationsDocument = gql`
    mutation markReadUserNotifications($notificationIdList: [String!]) {
  markReadUserNotifications(notificationIdList: $notificationIdList)
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class MarkReadUserNotificationsGQL extends Apollo.Mutation<MarkReadUserNotificationsMutation, MarkReadUserNotificationsMutationVariables> {
    document = MarkReadUserNotificationsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const PostTenantEntityDocument = gql`
    mutation postTenantEntity($externalTenantId: String!, $createEntityDetails: CreateEntityDetails) {
  postTenantEntity(
    externalTenantId: $externalTenantId
    createEntityDetails: $createEntityDetails
  ) {
    type
    subtype
    externalId
    externalTenantId
    accounts {
      id
    }
    users {
      externalId
      externalTenantId
      externalIDPReference
      userRole
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class PostTenantEntityGQL extends Apollo.Mutation<PostTenantEntityMutation, PostTenantEntityMutationVariables> {
    document = PostTenantEntityDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const PutTenantEnrollmentUserDocument = gql`
    mutation putTenantEnrollmentUser($workspaceId: ID!, $userId: String!, $permissionProfileDetails: UpdatePermissionProfileDetails) {
  putTenantEnrollmentUser(
    workspaceID: $workspaceId
    userId: $userId
    permissionProfileDetails: $permissionProfileDetails
  ) {
    id
    externalId
    externalTenantId
    externalUserId
    defaultWorkspaceExternalId
    type
    isMaster
    entitledEntities {
      id
      externalId
      externalTenantId
      type
      externalPermissionProfileId
      isPrimary
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class PutTenantEnrollmentUserGQL extends Apollo.Mutation<PutTenantEnrollmentUserMutation, PutTenantEnrollmentUserMutationVariables> {
    document = PutTenantEnrollmentUserDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ReadNotificationsDocument = gql`
    mutation readNotifications {
  readNotifications
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class ReadNotificationsGQL extends Apollo.Mutation<ReadNotificationsMutation, ReadNotificationsMutationVariables> {
    document = ReadNotificationsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const DeleteTenantUserAccountDocument = gql`
    query deleteTenantUserAccount($accountId: ID!) {
  deleteTenantUserAccount(accountId: $accountId)
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class DeleteTenantUserAccountGQL extends Apollo.Query<DeleteTenantUserAccountQuery, DeleteTenantUserAccountQueryVariables> {
    document = DeleteTenantUserAccountDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const RemoveTenantUserActionConfigurationDocument = gql`
    mutation removeTenantUserActionConfiguration($actionId: ID!) {
  removeTenantUserActionConfiguration(actionId: $actionId)
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class RemoveTenantUserActionConfigurationGQL extends Apollo.Mutation<RemoveTenantUserActionConfigurationMutation, RemoveTenantUserActionConfigurationMutationVariables> {
    document = RemoveTenantUserActionConfigurationDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ReplyToTenantUserMessageDocument = gql`
    mutation replyToTenantUserMessage($threadId: ID!, $message: MessageInput!) {
  replyToTenantUserMessage(threadId: $threadId, message: $message)
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class ReplyToTenantUserMessageGQL extends Apollo.Mutation<ReplyToTenantUserMessageMutation, ReplyToTenantUserMessageMutationVariables> {
    document = ReplyToTenantUserMessageDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ResendInvitationDocument = gql`
    mutation resendInvitation($externalUserId: String!) {
  resendInvitation(externalUserId: $externalUserId)
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class ResendInvitationGQL extends Apollo.Mutation<ResendInvitationMutation, ResendInvitationMutationVariables> {
    document = ResendInvitationDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const UserNotificationsDocument = gql`
    subscription UserNotifications {
  userNotifications {
    id
    title
    message
    sentDateTime
    readDateTime
    notificationType
    itemType
    referenceItemId
    isRead
    updated {
      itemType
      itemId
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class UserNotificationsGQL extends Apollo.Subscription<UserNotificationsSubscription, UserNotificationsSubscriptionVariables> {
    document = UserNotificationsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const UpdateAccountDocument = gql`
    mutation UpdateAccount($accountID: ID!, $location: Location, $accountUpdate: AccountUpdateInput) {
  updateAccount(
    accountID: $accountID
    location: $location
    accountUpdate: $accountUpdate
  ) {
    id
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class UpdateAccountGQL extends Apollo.Mutation<UpdateAccountMutation, UpdateAccountMutationVariables> {
    document = UpdateAccountDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const UpdateTenantAccountNameDocument = gql`
    mutation UpdateTenantAccountName($accountID: ID!, $newName: String!) {
  updateTenantAccountName(accountID: $accountID, newName: $newName) {
    newName
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class UpdateTenantAccountNameGQL extends Apollo.Mutation<UpdateTenantAccountNameMutation, UpdateTenantAccountNameMutationVariables> {
    document = UpdateTenantAccountNameDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const UpdateTenantUserProfileDocument = gql`
    mutation updateTenantUserProfile($profile: UpdateTenantUserProfileRequest) {
  updateTenantUserProfile(profile: $profile) {
    externalId
    username
    firstName
    lastName
    email
    addresses {
      type
      line1
      line2
      city
      state
      postalCode
      country
    }
    contactPoints {
      type
      name
      value
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class UpdateTenantUserProfileGQL extends Apollo.Mutation<UpdateTenantUserProfileMutation, UpdateTenantUserProfileMutationVariables> {
    document = UpdateTenantUserProfileDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const UpdateTenantUserActionConfigurationDocument = gql`
    mutation updateTenantUserActionConfiguration($actionTypeId: ID!, $amount: String, $notifications: [String]) {
  updateTenantUserActionConfiguration(
    actionId: $actionTypeId
    userActionRequest: {input: $amount, notifications: $notifications}
  )
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class UpdateTenantUserActionConfigurationGQL extends Apollo.Mutation<UpdateTenantUserActionConfigurationMutation, UpdateTenantUserActionConfigurationMutationVariables> {
    document = UpdateTenantUserActionConfigurationDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const UpdateTenantUserCredentialsDocument = gql`
    mutation updateTenantUserCredentials($newUserName: String, $newPassword: String) {
  updateTenantUserCredentials(
    newUserName: $newUserName
    newPassword: $newUserName
  )
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class UpdateTenantUserCredentialsGQL extends Apollo.Mutation<UpdateTenantUserCredentialsMutation, UpdateTenantUserCredentialsMutationVariables> {
    document = UpdateTenantUserCredentialsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const UpdateTenantUserMessageDocument = gql`
    mutation updateTenantUserMessage($messageId: ID!, $message: MessageInput!) {
  updateTenantUserMessage(messageId: $messageId, message: $message)
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class UpdateTenantUserMessageGQL extends Apollo.Mutation<UpdateTenantUserMessageMutation, UpdateTenantUserMessageMutationVariables> {
    document = UpdateTenantUserMessageDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const UpdateUserCardStatusDocument = gql`
    query updateUserCardStatus($accountId: ID!, $cardId: ID!, $cardAction: CardAction!) {
  updateUserCardStatus(
    accountId: $accountId
    cardId: $cardId
    cardAction: $cardAction
  ) {
    status
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class UpdateUserCardStatusGQL extends Apollo.Query<UpdateUserCardStatusQuery, UpdateUserCardStatusQueryVariables> {
    document = UpdateUserCardStatusDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ConsentAchPersonalDisclosuresDocument = gql`
    mutation consentACHPersonalDisclosures($externalAccountld: String!, $accountNumber: String!, $routingNumber: String!) {
  consentACHPersonalDisclosures(
    externalAccountld: $externalAccountld
    accountNumber: $accountNumber
    routingNumber: $routingNumber
  )
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class ConsentAchPersonalDisclosuresGQL extends Apollo.Mutation<ConsentAchPersonalDisclosuresMutation, ConsentAchPersonalDisclosuresMutationVariables> {
    document = ConsentAchPersonalDisclosuresDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const UserEntitlementChangedDocument = gql`
    subscription UserEntitlementChanged {
  userEntitlementChanged {
    functionDefinition {
      types
      value
      category
    }
    permissions
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class UserEntitlementChangedGQL extends Apollo.Subscription<UserEntitlementChangedSubscription, UserEntitlementChangedSubscriptionVariables> {
    document = UserEntitlementChangedDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ViewAccountStatementItemDocument = gql`
    query viewAccountStatementItem($statementId: String, $itemId: String) {
  viewAccountStatementItem(statementId: $statementId, itemId: $itemId)
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class ViewAccountStatementItemGQL extends Apollo.Query<ViewAccountStatementItemQuery, ViewAccountStatementItemQueryVariables> {
    document = ViewAccountStatementItemDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ViewBannerDocument = gql`
    query viewBanner($channel: Channel!) {
  viewBanner(channel: $channel) {
    id
    name
    title
    channel
    bodyText
    ctaText
    ctaUrl
    startDateTime
    endDateTime
    insertedAt
    updatedAt
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class ViewBannerGQL extends Apollo.Query<ViewBannerQuery, ViewBannerQueryVariables> {
    document = ViewBannerDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }