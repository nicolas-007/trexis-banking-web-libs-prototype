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

export type AssignMessageThreadsMutationVariables = Exact<{
  threadIds: Array<InputMaybe<Scalars['String']>> | InputMaybe<Scalars['String']>;
  assignee: Scalars['String'];
}>;


export type AssignMessageThreadsMutation = { __typename?: 'Mutation', assignMessageThreads?: boolean | null };

export type CreateBannerMutationVariables = Exact<{
  bannerRequest: BannerRequest;
}>;


export type CreateBannerMutation = { __typename?: 'Mutation', createBanner?: string | null };

export type CreateTenantEmployeeMessageMutationVariables = Exact<{
  message: MessageInput;
}>;


export type CreateTenantEmployeeMessageMutation = { __typename?: 'Mutation', createTenantEmployeeMessage?: string | null };

export type CreateTenantEntitlementGroupMutationVariables = Exact<{
  input?: InputMaybe<EntitlementsGroupsInput>;
}>;


export type CreateTenantEntitlementGroupMutation = { __typename?: 'Mutation', createTenantEntitlementGroup?: { __typename?: 'EntitlementsGroup', externalParentId?: string | null, localized?: boolean | null, inherited?: boolean | null, externalId?: string | null, externalTenantId?: string | null, name?: string | null, segments?: string | null, itemTypes?: Array<ItemType | null> | null, userTypes?: Array<UserType | null> | null, entitlements?: Array<{ __typename?: 'Entitlement', externalId?: string | null, permissions?: Array<PermissionEnum | null> | null, functionDefinition?: { __typename?: 'FunctionDefinition', externalId?: string | null, externalTenantId?: string | null, group?: string | null, value?: string | null, category?: EntitlementCategory | null, types?: Array<ItemType | null> | null } | null } | null> | null } | null };

export type CreateTenantRuleSetMutationVariables = Exact<{
  externalTenantId: Scalars['String'];
  ruleSetRequest: RuleSetPostRequest;
}>;


export type CreateTenantRuleSetMutation = { __typename?: 'Mutation', createTenantRuleSet?: { __typename?: 'RuleSet', id: string, externalId: string, externalParentId?: string | null, externalTenantId: string, name: string, inherited?: boolean | null, localized?: boolean | null, type?: RuleType | null, segment: string, functionDefinition: { __typename?: 'FunctionDefinition', externalId?: string | null, group?: string | null, value?: string | null, category?: EntitlementCategory | null }, limits: Array<{ __typename?: 'Limit', frequency: LimitFrequency, debitAmount: any, creditAmount: any, count: number } | null> } | null };

export type DeleteBannerMutationVariables = Exact<{
  bannerId: Scalars['String'];
}>;


export type DeleteBannerMutation = { __typename?: 'Mutation', deleteBanner?: string | null };

export type DisableEntitlementsGroupMutationVariables = Exact<{
  entitlementsGroupId: Scalars['String'];
}>;


export type DisableEntitlementsGroupMutation = { __typename?: 'Mutation', disableEntitlementsGroup?: boolean | null };

export type EditBannerMutationVariables = Exact<{
  bannerId: Scalars['String'];
  bannerRequest: BannerRequest;
}>;


export type EditBannerMutation = { __typename?: 'Mutation', editBanner?: string | null };

export type EmployeeEntitlementChangedSubscriptionVariables = Exact<{ [key: string]: never; }>;


export type EmployeeEntitlementChangedSubscription = { __typename?: 'Subscription', employeeEntitlementChanged?: Array<{ __typename?: 'Entitlements', permissions?: Array<PermissionEnum | null> | null, functionDefinition?: { __typename?: 'FunctionDefinition', types?: Array<ItemType | null> | null, value?: string | null, category?: EntitlementCategory | null } | null } | null> | null };

export type EnableEntitlementsGroupMutationVariables = Exact<{
  entitlementsGroupId: Scalars['String'];
}>;


export type EnableEntitlementsGroupMutation = { __typename?: 'Mutation', enableEntitlementsGroup?: boolean | null };

export type EnrollPrimaryUserMutationVariables = Exact<{
  externalTenantId: Scalars['String'];
  enrollPrimaryUserRequest?: InputMaybe<EnrollPrimaryUserRequest>;
}>;


export type EnrollPrimaryUserMutation = { __typename?: 'Mutation', enrollPrimaryUser?: { __typename?: 'EnrollPrimaryUserResponse', entitlementsUser?: { __typename?: 'User', externalId?: string | null, externalTenantId?: string | null, externalWorkflowId?: string | null, userRole?: UserRole | null } | null, idpUser?: { __typename?: 'UserProfile', externalId?: string | null, username?: string | null, email?: string | null, firstName?: string | null, lastName?: string | null } | null, permissionProfileDetails?: { __typename?: 'PermissionProfileDetails', externalId?: string | null, externalUserId?: string | null, defaultWorkspaceExternalId?: string | null, isMaster?: boolean | null, type?: PermissionProfileType | null, entitledAccounts?: Array<{ __typename?: 'EntitledAccount', externalId?: string | null, entitlementsGroups?: Array<{ __typename?: 'EntitlementsGroup', name?: string | null, externalId?: string | null, itemTypes?: Array<ItemType | null> | null } | null> | null } | null> | null, entitledEntities?: Array<{ __typename?: 'EntitledEntity', externalId?: string | null, entitlementsGroups?: Array<{ __typename?: 'EntitlementsGroup', name?: string | null, externalId?: string | null, itemTypes?: Array<ItemType | null> | null } | null> | null } | null> | null, userEntitlementsGroups?: Array<{ __typename?: 'EntitlementsGroup', name?: string | null, externalId?: string | null, itemTypes?: Array<ItemType | null> | null } | null> | null } | null } | null };

export type GetAccountCardsEmployeeQueryVariables = Exact<{
  accountId: Scalars['ID'];
  externalTenantId?: InputMaybe<Scalars['String']>;
}>;


export type GetAccountCardsEmployeeQuery = { __typename?: 'Query', getAccountCardsEmployee?: Array<{ __typename?: 'Card', type: CardType, id: string, subtype?: string | null, name?: string | null, number?: string | null, startDate?: string | null, expiryDate?: string | null, closeDate?: string | null, holderName: string, network: Network, status: CardStatus, currencyCode: string, attributes?: Array<{ __typename?: 'Attribute', name: string, value: string } | null> | null, cardLimit?: Array<{ __typename?: 'CardLimit', id: string, channel?: string | null, frequency?: string | null, amount?: number | null, maxAmount?: number | null, minAmount?: number | null, type?: CardLimitType | null } | null> | null, accounts?: Array<{ __typename?: 'Account', id: string } | null> | null } | null> | null };

export type GetActiveBannersQueryVariables = Exact<{ [key: string]: never; }>;


export type GetActiveBannersQuery = { __typename?: 'Query', getActiveBanners?: Array<{ __typename?: 'BannerResponse', id?: string | null, name?: string | null, title?: string | null, channel?: Channel | null, bodyText?: string | null, ctaText?: string | null, ctaUrl?: string | null, startDateTime?: string | null, endDateTime?: string | null, insertedAt?: string | null, updatedAt?: string | null } | null> | null };

export type GetEntitlementsGroupQueryVariables = Exact<{
  externalTenantId?: InputMaybe<Scalars['String']>;
  externalEntitlementsGroupId: Scalars['String'];
}>;


export type GetEntitlementsGroupQuery = { __typename?: 'Query', getEntitlementsGroup?: { __typename?: 'EntitlementsGroup', id?: string | null, enabled?: boolean | null, externalParentId?: string | null, localized?: boolean | null, inherited?: boolean | null, externalId?: string | null, externalTenantId?: string | null, name?: string | null, itemTypes?: Array<ItemType | null> | null, userTypes?: Array<UserType | null> | null, segments?: string | null, entitlements?: Array<{ __typename?: 'Entitlement', externalId?: string | null, permissions?: Array<PermissionEnum | null> | null, functionDefinition?: { __typename?: 'FunctionDefinition', externalId?: string | null, externalTenantId?: string | null, group?: string | null, value?: string | null, category?: EntitlementCategory | null, types?: Array<ItemType | null> | null } | null } | null> | null } | null };

export type GetEntityDetailsQueryVariables = Exact<{
  tenantId: Scalars['String'];
  externalEntityId: Scalars['String'];
  masked?: InputMaybe<Scalars['Boolean']>;
}>;


export type GetEntityDetailsQuery = { __typename?: 'Query', getEntityDetails?: { __typename?: 'FiniteEntityDetails', entity?: { __typename?: 'FiniteEntity', id?: string | null, name?: string | null, addresses?: Array<{ __typename?: 'Address', type?: string | null, line1?: string | null, line2?: string | null, line3?: string | null, city?: string | null, state?: string | null, postalCode?: string | null, country?: string | null, primary?: boolean | null } | null> | null, contactPoints?: Array<{ __typename?: 'ContactPoint', id?: string | null, type?: string | null, name?: string | null, value?: string | null, primary?: boolean | null } | null> | null, taxInformation?: Array<{ __typename?: 'TaxInformation', taxId?: string | null } | null> | null } | null, entityProfiles?: { __typename?: 'FiniteEntityProfiles', entityProfiles?: Array<{ __typename?: 'FiniteEntityProfile', id?: string | null, fullname?: string | null } | null> | null } | null } | null };

export type GetEntityProfileDetailsQueryVariables = Exact<{
  tenantId: Scalars['String'];
  externalEntityProfileId: Scalars['String'];
  masked?: InputMaybe<Scalars['Boolean']>;
}>;


export type GetEntityProfileDetailsQuery = { __typename?: 'Query', getEntityProfileDetails?: { __typename?: 'FiniteEntityProfileDetails', entityProfile?: { __typename?: 'FiniteEntityProfile', type?: string | null, id?: string | null, fullname?: string | null, firstname?: string | null, lastname?: string | null, addresses?: Array<{ __typename?: 'Address', type?: string | null, line1?: string | null, line2?: string | null, city?: string | null, state?: string | null, postalCode?: string | null, country?: string | null, primary?: boolean | null } | null> | null, contactPoints?: Array<{ __typename?: 'ContactPoint', id?: string | null, type?: string | null, name?: string | null, value?: string | null, primary?: boolean | null } | null> | null, taxInformation?: Array<{ __typename?: 'TaxInformation', type?: string | null, taxId?: string | null } | null> | null } | null, entities?: { __typename?: 'FiniteEntities', entities?: Array<{ __typename?: 'FiniteEntity', id?: string | null, name?: string | null } | null> | null } | null } | null };

export type GetEntityProfileUnmaskedTaxIdQueryVariables = Exact<{
  tenantId: Scalars['String'];
  externalEntityProfileId: Scalars['String'];
  masked?: InputMaybe<Scalars['Boolean']>;
}>;


export type GetEntityProfileUnmaskedTaxIdQuery = { __typename?: 'Query', getEntityProfileDetails?: { __typename?: 'FiniteEntityProfileDetails', entityProfile?: { __typename?: 'FiniteEntityProfile', taxInformation?: Array<{ __typename?: 'TaxInformation', type?: string | null, taxId?: string | null } | null> | null } | null } | null };

export type GetEntityUnmaskedTaxIdQueryVariables = Exact<{
  tenantId: Scalars['String'];
  externalEntityId: Scalars['String'];
  masked?: InputMaybe<Scalars['Boolean']>;
}>;


export type GetEntityUnmaskedTaxIdQuery = { __typename?: 'Query', getEntityDetails?: { __typename?: 'FiniteEntityDetails', entity?: { __typename?: 'FiniteEntity', taxInformation?: Array<{ __typename?: 'TaxInformation', taxId?: string | null } | null> | null } | null } | null };

export type GetPaymentFunctionDefinitionsByTenantRuleSetsQueryVariables = Exact<{
  externalTenantId: Scalars['String'];
  cursor?: InputMaybe<Scalars['String']>;
}>;


export type GetPaymentFunctionDefinitionsByTenantRuleSetsQuery = { __typename?: 'Query', getPaymentFunctionDefinitionsByTenantRuleSets?: { __typename?: 'FunctionDefinitionList', status?: boolean | null, totalItems?: number | null, nextCursor?: string | null, functionDefinitions?: Array<{ __typename?: 'FunctionDefinition', externalId?: string | null, externalTenantId?: string | null, group?: string | null, value?: string | null } | null> | null } | null };

export type GetTenantAccountExchangesEmployeeQueryVariables = Exact<{
  accountId: Scalars['ID'];
  externalTenantId?: InputMaybe<Scalars['String']>;
  cursor?: InputMaybe<Scalars['String']>;
  limit?: InputMaybe<Scalars['Int']>;
}>;


export type GetTenantAccountExchangesEmployeeQuery = { __typename?: 'Query', getTenantAccountExchangesEmployee?: { __typename?: 'ExchangeTransactionsList', nextCursor?: string | null, totalItems?: number | null, exchanges?: Array<{ __typename?: 'ExchangeTransaction', id: string, type?: string | null, amount: number, executionDate: string, debtor: { __typename?: 'Debtor', id: string, number?: string | null }, creditor: { __typename?: 'Creditor', id: string, number?: string | null } } | null> | null } | null };

export type GetTenantAccountSummaryQueryVariables = Exact<{
  externalTenantId: Scalars['String'];
  externalAccountId: Scalars['String'];
  masked?: InputMaybe<Scalars['Boolean']>;
}>;


export type GetTenantAccountSummaryQuery = { __typename?: 'Query', getTenantAccountSummary?: { __typename?: 'AccountSummary', account?: { __typename?: 'AccountSummaryAccountDetails', id?: string | null, type?: string | null, number?: string | null, name?: string | null, dateOpened?: string | null, dateClosed?: string | null, status?: string | null, routingnumbers?: Array<{ __typename?: 'RoutingNumber', type?: string | null, number?: string | null } | null> | null, balances?: { __typename?: 'BalancesEmployee', availableBalance?: number | null, currentBalance?: number | null } | null, creditInterest?: { __typename?: 'InterestInformation', rate?: number | null, termsUnit?: string | null, terms?: number | null, perDiem?: number | null, frequency?: string | null, interestRateType?: string | null } | null, creditInformation?: { __typename?: 'CreditInformation', interestPaidYTD?: number | null, interestEarnedCM?: number | null } | null } | null, entityProfiles?: { __typename?: 'AccountSummaryIdentityList', status?: boolean | null, totalItems?: number | null, identities?: Array<{ __typename?: 'AccountSummaryIdentity', externalId?: string | null, fullname?: string | null, firstname?: string | null, lastname?: string | null, lastLogin?: string | null, status?: string | null, preferences?: Array<{ __typename?: 'Attribute', name: string, value: string } | null> | null } | null> | null } | null, entities?: { __typename?: 'AccountSummaryEntityList', status?: boolean | null, totalItems?: number | null, entities: Array<{ __typename?: 'AccountSummaryEntity', id?: string | null, name?: string | null, type?: string | null } | null> } | null } | null };

export type GetTenantEmployeeAssignedMessagesQueryVariables = Exact<{
  cursor?: InputMaybe<Scalars['String']>;
  includeAllAssigned?: InputMaybe<Scalars['Boolean']>;
  statuses?: InputMaybe<Array<InputMaybe<MessageThreadStatus>> | InputMaybe<MessageThreadStatus>>;
}>;


export type GetTenantEmployeeAssignedMessagesQuery = { __typename?: 'Query', getTenantEmployeeAssignedMessages?: { __typename?: 'ThreadList', totalItems?: number | null, nextCursor?: string | null, threads?: Array<{ __typename?: 'Thread', id: string, status?: MessageThreadStatus | null, topic?: string | null, updatedAt?: string | null, userExternalId?: string | null, userFirstName?: string | null, userLastName?: string | null, assignedToExternalUserId?: string | null, assignedToFirstName?: string | null, assignedToLastName?: string | null, messages?: Array<{ __typename?: 'Message', id?: string | null, body?: string | null, sentAt?: string | null, draft?: boolean | null, read?: boolean | null, senderExternalUserId?: string | null, receiverExternalUserId?: string | null, senderFirstName?: string | null, senderLastName?: string | null, receiverFirstName?: string | null, receiverLastName?: string | null } | null> | null } | null> | null } | null };

export type GetTenantEmployeeEntitlementsGroupsQueryVariables = Exact<{
  externalTenantId?: InputMaybe<Scalars['String']>;
}>;


export type GetTenantEmployeeEntitlementsGroupsQuery = { __typename?: 'Query', getTenantEmployeeEntitlementsGroups?: { __typename?: 'EntitlementsGroupList', totalItems?: number | null, status?: boolean | null, entitlementsGroups?: Array<{ __typename?: 'EntitlementsGroup', id?: string | null, enabled?: boolean | null, segments?: string | null, externalParentId?: string | null, localized?: boolean | null, inherited?: boolean | null, externalId?: string | null, externalTenantId?: string | null, name?: string | null, itemTypes?: Array<ItemType | null> | null, userTypes?: Array<UserType | null> | null, entitlements?: Array<{ __typename?: 'Entitlement', externalId?: string | null, permissions?: Array<PermissionEnum | null> | null, functionDefinition?: { __typename?: 'FunctionDefinition', externalId?: string | null, externalTenantId?: string | null, group?: string | null, value?: string | null, category?: EntitlementCategory | null, types?: Array<ItemType | null> | null } | null } | null> | null } | null> | null } | null };

export type GetTenantEmployeeUnassignedMessagesQueryVariables = Exact<{
  cursor?: InputMaybe<Scalars['String']>;
}>;


export type GetTenantEmployeeUnassignedMessagesQuery = { __typename?: 'Query', getTenantEmployeeUnassignedMessages?: { __typename?: 'ThreadList', totalItems?: number | null, nextCursor?: string | null, threads?: Array<{ __typename?: 'Thread', id: string, status?: MessageThreadStatus | null, topic?: string | null, updatedAt?: string | null, userExternalId?: string | null, userFirstName?: string | null, userLastName?: string | null, assignedToExternalUserId?: string | null, assignedToFirstName?: string | null, assignedToLastName?: string | null, messages?: Array<{ __typename?: 'Message', id?: string | null, body?: string | null, draft?: boolean | null, read?: boolean | null, sentAt?: string | null, senderExternalUserId?: string | null, receiverExternalUserId?: string | null, senderFirstName?: string | null, senderLastName?: string | null, receiverFirstName?: string | null, receiverLastName?: string | null } | null> | null } | null> | null } | null };

export type GetTenantEntityProfileTaxIdQueryVariables = Exact<{
  externalTenantId: Scalars['String'];
  externalEntityProfileId: Scalars['String'];
  masked?: InputMaybe<Scalars['Boolean']>;
}>;


export type GetTenantEntityProfileTaxIdQuery = { __typename?: 'Query', getTenantEntitySummaryDetails?: { __typename?: 'EntityWithAccountAndEntityProfileSummary', entity?: { __typename?: 'EntitySummaryEntity', id?: string | null, taxInformation?: Array<{ __typename?: 'TaxInformation', type?: string | null, taxId?: string | null } | null> | null } | null } | null };

export type GetTenantEntitySummaryDetailsQueryVariables = Exact<{
  externalTenantId: Scalars['String'];
  externalEntityProfileId: Scalars['String'];
  masked?: InputMaybe<Scalars['Boolean']>;
}>;


export type GetTenantEntitySummaryDetailsQuery = { __typename?: 'Query', getTenantEntitySummaryDetails?: { __typename?: 'EntityWithAccountAndEntityProfileSummary', entity?: { __typename?: 'EntitySummaryEntity', id?: string | null, fullname?: string | null, taxInformation?: Array<{ __typename?: 'TaxInformation', type?: string | null, taxId?: string | null } | null> | null, preferences?: Array<{ __typename?: 'Attribute', name: string, value: string } | null> | null, addresses?: Array<{ __typename?: 'Address', type?: string | null, line1?: string | null, line2?: string | null, line3?: string | null, city?: string | null, state?: string | null, postalCode?: string | null, country?: string | null, primary?: boolean | null } | null> | null } | null, entityProfiles?: { __typename?: 'EntitySummaryWithEntityProfileList', status?: boolean | null, totalItems?: number | null, identities?: Array<{ __typename?: 'EntitySummaryEntityProfiles', status?: string | null, externalId?: string | null, fullname?: string | null, firstname?: string | null, lastname?: string | null, lastLogin?: string | null, preferences?: Array<{ __typename?: 'Attribute', name: string, value: string } | null> | null } | null> | null } | null, accounts?: { __typename?: 'EntitySummaryWithAccountList', status?: boolean | null, totalItems?: number | null, accounts?: Array<{ __typename?: 'EntitySummaryDetailsAccounts', id?: string | null, type?: string | null, name?: string | null, number?: string | null, status?: string | null, dateClosed?: string | null, preferences?: Array<{ __typename?: 'Attribute', name: string, value: string } | null> | null, balances?: { __typename?: 'BalancesEmployee', availableBalance?: number | null, currentBalance?: number | null } | null } | null> | null } | null } | null };

export type GetTenantFunctionDefinitionsQueryVariables = Exact<{
  externalTenantId: Scalars['String'];
  limit?: InputMaybe<Scalars['Int']>;
  cursor?: InputMaybe<Scalars['String']>;
}>;


export type GetTenantFunctionDefinitionsQuery = { __typename?: 'Query', getTenantFunctionDefinitions?: { __typename?: 'FunctionDefinitionList', status?: boolean | null, totalItems?: number | null, nextCursor?: string | null, allPermissions?: Array<string | null> | null, functionDefinitions?: Array<{ __typename?: 'FunctionDefinition', externalId?: string | null, externalTenantId?: string | null, group?: string | null, value?: string | null, featureFlagName?: string | null, enabled?: boolean | null, allowedPermissions?: Array<string | null> | null } | null> | null } | null };

export type GetTenantNewEntitiesQueryVariables = Exact<{ [key: string]: never; }>;


export type GetTenantNewEntitiesQuery = { __typename?: 'Query', getTenantNewEntities?: { __typename?: 'FiniteEntities', entities?: Array<{ __typename?: 'FiniteEntity', id?: string | null, name?: string | null, addresses?: Array<{ __typename?: 'Address', type?: string | null, line1?: string | null, line2?: string | null, line3?: string | null, city?: string | null, state?: string | null, postalCode?: string | null, country?: string | null, primary?: boolean | null } | null> | null, contactPoints?: Array<{ __typename?: 'ContactPoint', id?: string | null, type?: string | null, name?: string | null, prefix?: string | null, value?: string | null, suffix?: string | null, primary?: boolean | null } | null> | null, taxInformation?: Array<{ __typename?: 'TaxInformation', type?: string | null, taxId?: string | null } | null> | null } | null> | null } | null };

export type GetTenantNewUsersQueryVariables = Exact<{ [key: string]: never; }>;


export type GetTenantNewUsersQuery = { __typename?: 'Query', getTenantNewUsers?: { __typename?: 'FiniteEntityProfiles', entityProfiles?: Array<{ __typename?: 'FiniteEntityProfile', type?: string | null, id?: string | null, fullname?: string | null, firstname?: string | null, lastname?: string | null, addresses?: Array<{ __typename?: 'Address', type?: string | null, line1?: string | null, line2?: string | null, city?: string | null, state?: string | null, postalCode?: string | null, country?: string | null, primary?: boolean | null } | null> | null, contactPoints?: Array<{ __typename?: 'ContactPoint', id?: string | null, type?: string | null, name?: string | null, value?: string | null, primary?: boolean | null } | null> | null, taxInformation?: Array<{ __typename?: 'TaxInformation', type?: string | null, taxId?: string | null } | null> | null } | null> | null } | null };

export type GetTenantRuleSetByIdQueryVariables = Exact<{
  externalTenantId: Scalars['String'];
  internalRuleSetId: Scalars['String'];
}>;


export type GetTenantRuleSetByIdQuery = { __typename?: 'Query', getTenantRuleSetById?: { __typename?: 'RuleSet', externalId: string, name: string, inherited?: boolean | null, localized?: boolean | null, segment: string, functionDefinition: { __typename?: 'FunctionDefinition', externalId?: string | null, group?: string | null, value?: string | null, category?: EntitlementCategory | null }, limits: Array<{ __typename?: 'Limit', frequency: LimitFrequency, debitAmount: any, creditAmount: any, count: number } | null> } | null };

export type GetTenantRuleSetsQueryVariables = Exact<{
  externalTenantId: Scalars['String'];
  limit?: InputMaybe<Scalars['Int']>;
  cursor?: InputMaybe<Scalars['String']>;
}>;


export type GetTenantRuleSetsQuery = { __typename?: 'Query', getTenantRuleSets?: { __typename?: 'RuleSetList', status?: boolean | null, totalItems?: number | null, nextCursor?: string | null, ruleSets?: Array<{ __typename?: 'RuleSet', id: string, externalId: string, externalParentId?: string | null, externalTenantId: string, name: string, inherited?: boolean | null, localized?: boolean | null, segment: string, type?: RuleType | null, functionDefinition: { __typename?: 'FunctionDefinition', externalId?: string | null, group?: string | null, value?: string | null, category?: EntitlementCategory | null }, limits: Array<{ __typename?: 'Limit', frequency: LimitFrequency, debitAmount: any, creditAmount: any, count: number } | null> } | null> | null } | null };

export type GetTenantSegmentsQueryVariables = Exact<{
  externalTenantId?: InputMaybe<Scalars['String']>;
  limit?: InputMaybe<Scalars['Int']>;
  cursor?: InputMaybe<Scalars['String']>;
}>;


export type GetTenantSegmentsQuery = { __typename?: 'Query', getTenantSegments?: { __typename?: 'SegmentList', status?: boolean | null, totalItems?: number | null, nextCursor?: string | null, segments?: Array<{ __typename?: 'Segment', externalId?: string | null, name?: string | null, tier?: number | null, type?: string | null, conditions?: Array<{ __typename?: 'Condition', key?: string | null, value?: string | null } | null> | null } | null> | null } | null };

export type GetTenantUserMasterPermissionProfileEmployeeQueryVariables = Exact<{
  externalUserId: Scalars['String'];
}>;


export type GetTenantUserMasterPermissionProfileEmployeeQuery = { __typename?: 'Query', getTenantUserMasterPermissionProfileEmployee?: { __typename?: 'PermissionProfileDetailsEmployee', id?: string | null, externalId?: string | null, externalTenantId?: string | null, externalUserId?: string | null, defaultWorkspaceExternalId?: string | null, type?: PermissionProfileType | null, isMaster?: boolean | null, workspaces?: Array<{ __typename?: 'Workspace', id: string } | null> | null, entitledEntities?: Array<{ __typename?: 'EntitledEntityEmployee', externalId?: string | null, name?: string | null, type?: EntityType | null, isPrimary?: boolean | null, entitlementsGroups?: Array<{ __typename?: 'EntitlementsGroup', name?: string | null, externalId?: string | null } | null> | null } | null> | null, entitledAccounts?: Array<{ __typename?: 'EntitledAccountEmployee', externalId?: string | null, externalEntityId?: string | null, name?: string | null, accountNumber?: string | null, entitlementsGroups?: Array<{ __typename?: 'EntitlementsGroup', name?: string | null, externalId?: string | null } | null> | null } | null> | null, userEntitlementsGroups?: Array<{ __typename?: 'EntitlementsGroup', externalId?: string | null, name?: string | null } | null> | null } | null };

export type GetTenantUserProfileEmployeeQueryVariables = Exact<{
  externalUserId?: InputMaybe<Scalars['String']>;
  masked?: InputMaybe<Scalars['Boolean']>;
}>;


export type GetTenantUserProfileEmployeeQuery = { __typename?: 'Query', getTenantUserProfileEmployee?: { __typename?: 'UserEmployee', username?: string | null, fullName?: string | null, firstName?: string | null, lastName?: string | null, email?: string | null, segments?: Array<string | null> | null, dateOfBirth?: string | null, status?: Status | null, idpStatus?: string | null, lastLogin?: string | null, externalId?: string | null, userType?: UserType | null, taxInformation?: Array<{ __typename?: 'TaxInformation', taxId?: string | null, type?: string | null } | null> | null, addresses?: Array<{ __typename?: 'Addresses', type?: string | null, name?: string | null, line1?: string | null, line2?: string | null, line3?: string | null, city?: string | null, state?: string | null, postalCode?: string | null, country?: string | null, primary?: boolean | null } | null> | null, contactPoints?: Array<{ __typename?: 'ContactPoints', id?: string | null, type?: string | null, name?: string | null, prefix?: string | null, value?: string | null, suffix?: string | null, primary?: boolean | null, mfaEnabled?: boolean | null } | null> | null, entities?: Array<{ __typename?: 'EntityEmployee', externalId?: string | null, name?: string | null } | null> | null } | null };

export type GetTenantAdminProfileEmployeeQueryVariables = Exact<{
  externalUserId?: InputMaybe<Scalars['String']>;
  masked?: InputMaybe<Scalars['Boolean']>;
}>;


export type GetTenantAdminProfileEmployeeQuery = { __typename?: 'Query', getTenantUserProfileEmployee?: { __typename?: 'UserEmployee', username?: string | null, fullName?: string | null, firstName?: string | null, lastName?: string | null, email?: string | null, segments?: Array<string | null> | null, idpStatus?: string | null, lastLogin?: string | null, externalId?: string | null, userType?: UserType | null } | null };

export type GetTenantUserProfileEmployeeMaskedQueryVariables = Exact<{
  masked?: InputMaybe<Scalars['Boolean']>;
}>;


export type GetTenantUserProfileEmployeeMaskedQuery = { __typename?: 'Query', getTenantUserProfileEmployee?: { __typename?: 'UserEmployee', username?: string | null, externalId?: string | null, status?: Status | null, name?: string | null, firstName?: string | null, lastName?: string | null, email?: string | null, userType?: UserType | null, segments?: Array<string | null> | null } | null };

export type GetTenantUserProfileTaxIdQueryVariables = Exact<{
  externalUserId?: InputMaybe<Scalars['String']>;
  masked?: InputMaybe<Scalars['Boolean']>;
}>;


export type GetTenantUserProfileTaxIdQuery = { __typename?: 'Query', getTenantUserProfileEmployee?: { __typename?: 'UserEmployee', status?: Status | null, idpStatus?: string | null, taxInformation?: Array<{ __typename?: 'TaxInformation', taxId?: string | null, type?: string | null } | null> | null } | null };

export type GetUserAccountEntitlementsGroupsQueryVariables = Exact<{
  externalUserId: Scalars['String'];
  externalAccountId: Scalars['String'];
}>;


export type GetUserAccountEntitlementsGroupsQuery = { __typename?: 'Query', getUserAccountEntitlementsGroups?: Array<{ __typename?: 'EntitlementsGroup', externalId?: string | null, name?: string | null, assigned?: boolean | null } | null> | null };

export type GetUserEntitlementsGroupsQueryVariables = Exact<{
  externalUserId: Scalars['String'];
}>;


export type GetUserEntitlementsGroupsQuery = { __typename?: 'Query', getUserEntitlementsGroups?: Array<{ __typename?: 'EntitlementsGroup', externalId?: string | null, assigned?: boolean | null, name?: string | null } | null> | null };

export type GetUserLimitSummaryQueryVariables = Exact<{
  externalTenantId: Scalars['String'];
  externalUserId: Scalars['String'];
  group?: InputMaybe<Scalars['String']>;
  value?: InputMaybe<Scalars['String']>;
}>;


export type GetUserLimitSummaryQuery = { __typename?: 'Query', getUserLimitSummary?: { __typename?: 'UserLimitSummary', fullName?: string | null, entityLimits?: Array<{ __typename?: 'EntityLimits', entityExternalId?: string | null, entityName?: string | null, entityType?: string | null, isPrimary?: boolean | null, limitUsage?: Array<{ __typename?: 'LimitUsage', frequency: LimitFrequency, debitAmount: any, creditAmount: any, count: number, usedLimit: { __typename?: 'LimitAmounts', debitRemaining: any, creditRemaining: any, countRemaining: number }, remainingLimit: { __typename?: 'LimitAmounts', debitRemaining: any, creditRemaining: any, countRemaining: number }, usedLimitByUser?: { __typename?: 'LimitAmounts', debitRemaining: any, creditRemaining: any, countRemaining: number } | null } | null> | null, accountLimits?: Array<{ __typename?: 'AccountLimits', accountExternalId?: string | null, accountName?: string | null, accountNumber?: string | null, limitUsage?: Array<{ __typename?: 'LimitUsage', frequency: LimitFrequency, debitAmount: any, creditAmount: any, count: number, usedLimit: { __typename?: 'LimitAmounts', debitRemaining: any, creditRemaining: any, countRemaining: number }, remainingLimit: { __typename?: 'LimitAmounts', debitRemaining: any, creditRemaining: any, countRemaining: number }, usedLimitByUser?: { __typename?: 'LimitAmounts', debitRemaining: any, creditRemaining: any, countRemaining: number } | null } | null> | null } | null> | null } | null> | null } | null };

export type GetUserProfileSummaryQueryVariables = Exact<{
  externalUserId: Scalars['ID'];
  externalTenantId: Scalars['String'];
}>;


export type GetUserProfileSummaryQuery = { __typename?: 'Query', getUserProfileSummary?: { __typename?: 'UserProfileResponse', userProfile?: { __typename?: 'UserEmployee', username?: string | null, userType?: UserType | null, status?: Status | null, idpStatus?: string | null, fullName?: string | null, firstName?: string | null, lastName?: string | null, lastLogin?: string | null, entities?: Array<{ __typename?: 'EntityEmployee', primary?: boolean | null, name?: string | null, externalId?: string | null } | null> | null } | null, entitledEntityAccounts?: Array<{ __typename?: 'EntitledEntityAccounts', entity: { __typename?: 'User', name?: string | null, externalId?: string | null }, accounts: { __typename?: 'AccountsList', status: boolean, messages?: Array<string | null> | null, totalItems: number, nextCursor?: string | null, accounts: Array<{ __typename?: 'AccountEmployee', status?: string | null, id: string, number: string, name?: string | null } | null> } } | null> | null } | null };

export type GetUserTermsQueryVariables = Exact<{
  externalUserId: Scalars['String'];
}>;


export type GetUserTermsQuery = { __typename?: 'Query', getUserTerms?: { __typename?: 'UserTermList', userTerms?: Array<{ __typename?: 'UserTerm', isAccepted?: boolean | null, acceptedDate?: string | null, term?: { __typename?: 'Term', id?: string | null, externalId?: string | null, version?: string | null, title?: string | null, body?: string | null, createdDate?: string | null, updatedAt?: string | null } | null } | null> | null } | null };

export type ListAccountStatementsEmployeeQueryVariables = Exact<{
  accountId: Scalars['ID'];
  externalTenantId?: InputMaybe<Scalars['String']>;
  cursor?: InputMaybe<Scalars['String']>;
  startDate?: InputMaybe<Scalars['String']>;
  endDate?: InputMaybe<Scalars['String']>;
}>;


export type ListAccountStatementsEmployeeQuery = { __typename?: 'Query', listAccountStatementsEmployee?: { __typename?: 'StatementList', status?: boolean | null, messages?: string | null, totalItems?: number | null, nextCursor?: string | null, documents?: Array<{ __typename?: 'Document', id?: string | null, dateCreated?: string | null, documentType?: string | null, items?: { __typename?: 'BinaryItemList', binaries?: Array<{ __typename?: 'BinaryItem', format?: string | null, itemId?: string | null } | null> | null } | null } | null> | null } | null };

export type ListAccountTransactionsEmployeeQueryVariables = Exact<{
  accountId: Scalars['ID'];
  externalTenantId?: InputMaybe<Scalars['String']>;
  cursor?: InputMaybe<Scalars['String']>;
}>;


export type ListAccountTransactionsEmployeeQuery = { __typename?: 'Query', listAccountTransactionsEmployee?: { __typename?: 'TransactionList', totalItems?: number | null, nextCursor?: string | null, transactions?: Array<{ __typename?: 'Transaction', id: string, accountId: string, status: TransactionStatus, description: string, executedAmount: number, runningBalance?: number | null, executedCurrencyCode?: string | null, direction: TransactionDirection, type: string, iconReference?: string | null, createdDate: string, postedDate: string, executedDate: string, memo?: string | null, mainCategory?: string | null } | null> | null } | null };

export type ListAccountsEmployeeQueryVariables = Exact<{
  externalTenantId: Scalars['String'];
  externalUserId: Scalars['String'];
  masked: Scalars['Boolean'];
}>;


export type ListAccountsEmployeeQuery = { __typename?: 'Query', listAccountsEmployee?: Array<{ __typename?: 'AccountEmployee', id: string, name?: string | null, type: string, number: string, status?: string | null, dateOpened?: string | null, userType?: UserType | null, balances?: { __typename?: 'BalancesEmployee', availableBalance?: number | null, currentBalance?: number | null } | null } | null> | null };

export type ListEmployeeEntitlementsQueryVariables = Exact<{ [key: string]: never; }>;


export type ListEmployeeEntitlementsQuery = { __typename?: 'Query', listEmployeeEntitlements?: Array<{ __typename?: 'Entitlements', permissions?: Array<PermissionEnum | null> | null, functionDefinition?: { __typename?: 'FunctionDefinition', types?: Array<ItemType | null> | null, value?: string | null, category?: EntitlementCategory | null } | null } | null> | null };

export type ListEmployeeWorkspacesQueryVariables = Exact<{ [key: string]: never; }>;


export type ListEmployeeWorkspacesQuery = { __typename?: 'Query', listEmployeeWorkspaces?: { __typename?: 'WorkspaceList', defaultId: string, workspaces: Array<{ __typename?: 'Workspace', id: string, name?: string | null, shortTitle?: string | null, workspaceType?: WorkspaceType | null }> } | null };

export type ListTenantAuditGroupsQueryVariables = Exact<{
  externalTenantId: Scalars['String'];
  externalUserId: Scalars['String'];
  permissions: Array<InputMaybe<PermissionEnum>> | InputMaybe<PermissionEnum>;
  startDateTime: Scalars['String'];
  endDateTime: Scalars['String'];
  cursor: Scalars['String'];
}>;


export type ListTenantAuditGroupsQuery = { __typename?: 'Query', listTenantAuditGroups?: { __typename?: 'AuditGroupResponseList', nextCursor?: string | null, auditGroups?: Array<{ __typename?: 'AuditGroup', externalUserId?: string | null, correlationId: string, messageKey?: string | null, permission?: string | null, messageStatus?: string | null, createdDate?: string | null, username?: string | null, firstName?: string | null, lastName?: string | null, userAgent?: string | null, metadata?: Array<{ __typename?: 'Metadata', key?: string | null, value?: string | null } | null> | null, auditMessages?: Array<{ __typename?: 'Audit', id: string, description: string, permission: string, messageCategory: string, messageStatus: string, messageType: string, createdDate: string, userAgent?: string | null, sessionState?: string | null, showInFeed?: boolean | null, metaData?: string | null } | null> | null } | null> | null } | null };

export type ListThreadAssignableBankAdministratorsQueryVariables = Exact<{
  cursor?: InputMaybe<Scalars['String']>;
  threadIds?: InputMaybe<Array<InputMaybe<Scalars['String']>> | InputMaybe<Scalars['String']>>;
}>;


export type ListThreadAssignableBankAdministratorsQuery = { __typename?: 'Query', listThreadAssignableBankAdministrators?: { __typename?: 'UserList', totalItems?: number | null, nextCursor?: string | null, users?: Array<{ __typename?: 'User', firstName?: string | null, lastName?: string | null, externalId?: string | null } | null> | null } | null };

export type ReplyToTenantEmployeeMessageMutationVariables = Exact<{
  threadId: Scalars['ID'];
  message: MessageInput;
}>;


export type ReplyToTenantEmployeeMessageMutation = { __typename?: 'Mutation', replyToTenantEmployeeMessage?: string | null };

export type ResendPrimaryAdminInvitationMutationVariables = Exact<{
  externalUserId: Scalars['String'];
}>;


export type ResendPrimaryAdminInvitationMutation = { __typename?: 'Mutation', resendPrimaryAdminInvitation?: boolean | null };

export type SearchFilterQueryVariables = Exact<{
  facetList: Array<Facet> | Facet;
  includeEnrolled: Scalars['Boolean'];
  searchFilters: Array<SearchFilter> | SearchFilter;
}>;


export type SearchFilterQuery = { __typename?: 'Query', search?: Array<{ __typename?: 'SearchResultsResponse', searchResultList?: { __typename?: 'SearchResultList', status?: boolean | null, totalItems?: number | null, results?: Array<{ __typename?: 'SearchResult', facet?: Facet | null, isEnrolled?: boolean | null, account?: { __typename?: 'SearchResultAccount', id?: string | null, type?: string | null, number?: string | null, name?: string | null, balances?: { __typename?: 'BalancesEmployee', availableBalance?: number | null, currentBalance?: number | null } | null, metaData?: { __typename?: 'MetaData', additional?: Array<{ __typename?: 'Attribute', name: string, value: string } | null> | null } | null } | null, profile?: { __typename?: 'SearchResultUser', id?: string | null, fullname?: string | null, firstname?: string | null, lastname?: string | null, metaData?: { __typename?: 'MetaData', additional?: Array<{ __typename?: 'Attribute', name: string, value: string } | null> | null } | null, taxInformation?: Array<{ __typename?: 'TaxInformation', type?: string | null, taxId?: string | null } | null> | null, preferences?: Array<{ __typename?: 'Attribute', name: string, value: string } | null> | null, addresses?: Array<{ __typename?: 'Address', type?: string | null, line1?: string | null, line2?: string | null, line3?: string | null, city?: string | null, state?: string | null, postalCode?: string | null, country?: string | null, primary?: boolean | null } | null> | null, contactPoints?: Array<{ __typename?: 'ContactPoint', type?: string | null, name?: string | null, value?: string | null, primary?: boolean | null } | null> | null } | null, entity?: { __typename?: 'SearchResultEntity', id?: string | null, name?: string | null, metaData?: { __typename?: 'MetaData', additional?: Array<{ __typename?: 'Attribute', name: string, value: string } | null> | null } | null, taxInformation?: Array<{ __typename?: 'TaxInformation', type?: string | null, taxId?: string | null } | null> | null, addresses?: Array<{ __typename?: 'Address', type?: string | null, line1?: string | null, line2?: string | null, line3?: string | null, city?: string | null, state?: string | null, postalCode?: string | null, country?: string | null, primary?: boolean | null } | null> | null, contactPoints?: Array<{ __typename?: 'ContactPoint', type?: string | null, name?: string | null, value?: string | null, primary?: boolean | null } | null> | null } | null } | null> | null } | null } | null> | null };

export type SearchMessageTopicUsersQueryVariables = Exact<{
  nameQuery?: InputMaybe<Scalars['String']>;
  messageTopicId?: InputMaybe<Scalars['String']>;
}>;


export type SearchMessageTopicUsersQuery = { __typename?: 'Query', searchMessageTopicUsers?: Array<{ __typename?: 'SearchResultIdentity', externalId?: string | null, firstname?: string | null, lastname?: string | null, email?: string | null } | null> | null };

export type UpdateTenantEmployeeMessageMutationVariables = Exact<{
  messageId: Scalars['ID'];
  message: MessageInput;
}>;


export type UpdateTenantEmployeeMessageMutation = { __typename?: 'Mutation', updateTenantEmployeeMessage?: string | null };

export type UpdateTenantEntitlementGroupMutationVariables = Exact<{
  externalEntitlementsGroupId: Scalars['String'];
  input?: InputMaybe<EntitlementsGroupsInput>;
}>;


export type UpdateTenantEntitlementGroupMutation = { __typename?: 'Mutation', updateTenantEntitlementGroup?: { __typename?: 'EntitlementsGroup', externalParentId?: string | null, localized?: boolean | null, inherited?: boolean | null, externalId?: string | null, externalTenantId?: string | null, name?: string | null, itemTypes?: Array<ItemType | null> | null, userTypes?: Array<UserType | null> | null, segments?: string | null, entitlements?: Array<{ __typename?: 'Entitlement', externalId?: string | null, permissions?: Array<PermissionEnum | null> | null, functionDefinition?: { __typename?: 'FunctionDefinition', externalId?: string | null, externalTenantId?: string | null, group?: string | null, value?: string | null, category?: EntitlementCategory | null, types?: Array<ItemType | null> | null } | null } | null> | null } | null };

export type UpdateTenantRuleSetMutationVariables = Exact<{
  externalTenantId: Scalars['String'];
  internalRuleSetId: Scalars['String'];
  ruleSetRequest: RuleSetPutRequest;
}>;


export type UpdateTenantRuleSetMutation = { __typename?: 'Mutation', updateTenantRuleSet?: { __typename?: 'RuleSet', id: string, externalId: string, externalParentId?: string | null, externalTenantId: string, name: string, inherited?: boolean | null, localized?: boolean | null, type?: RuleType | null, segment: string, functionDefinition: { __typename?: 'FunctionDefinition', externalId?: string | null, group?: string | null, value?: string | null, category?: EntitlementCategory | null }, limits: Array<{ __typename?: 'Limit', frequency: LimitFrequency, debitAmount: any, creditAmount: any, count: number } | null> } | null };

export type UpdateThreadStatusMutationVariables = Exact<{
  threadId: Scalars['String'];
  status: MessageThreadStatus;
}>;


export type UpdateThreadStatusMutation = { __typename?: 'Mutation', updateThreadStatus?: boolean | null };

export type UpdateUserAccountsEntitlementsGroupsMutationVariables = Exact<{
  externalUserId: Scalars['String'];
  userAccountsEntitlementsGroups?: InputMaybe<Array<AccountEntitlementsGroupsUpdate> | AccountEntitlementsGroupsUpdate>;
}>;


export type UpdateUserAccountsEntitlementsGroupsMutation = { __typename?: 'Mutation', updateUserAccountsEntitlementsGroups?: boolean | null };

export type UpdateUserEntitlementsGroupsMutationVariables = Exact<{
  externalUserId: Scalars['String'];
  userEntitlementsGroups: EntitlementsGroupsUpdate;
}>;


export type UpdateUserEntitlementsGroupsMutation = { __typename?: 'Mutation', updateUserEntitlementsGroups?: boolean | null };

export type UpdateUserStatusMutationVariables = Exact<{
  externalTenantId: Scalars['String'];
  externalUserId: Scalars['String'];
  userStatus: UserStatus;
}>;


export type UpdateUserStatusMutation = { __typename?: 'Mutation', updateUserStatus?: string | null };

export const AssignMessageThreadsDocument = gql`
    mutation assignMessageThreads($threadIds: [String]!, $assignee: String!) {
  assignMessageThreads(threadIds: $threadIds, assignee: $assignee)
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class AssignMessageThreadsGQL extends Apollo.Mutation<AssignMessageThreadsMutation, AssignMessageThreadsMutationVariables> {
    document = AssignMessageThreadsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const CreateBannerDocument = gql`
    mutation createBanner($bannerRequest: BannerRequest!) {
  createBanner(bannerRequest: $bannerRequest)
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class CreateBannerGQL extends Apollo.Mutation<CreateBannerMutation, CreateBannerMutationVariables> {
    document = CreateBannerDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const CreateTenantEmployeeMessageDocument = gql`
    mutation createTenantEmployeeMessage($message: MessageInput!) {
  createTenantEmployeeMessage(message: $message)
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class CreateTenantEmployeeMessageGQL extends Apollo.Mutation<CreateTenantEmployeeMessageMutation, CreateTenantEmployeeMessageMutationVariables> {
    document = CreateTenantEmployeeMessageDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const CreateTenantEntitlementGroupDocument = gql`
    mutation createTenantEntitlementGroup($input: EntitlementsGroupsInput) {
  createTenantEntitlementGroup(entitlementGroup: $input) {
    externalParentId
    localized
    inherited
    externalId
    externalTenantId
    name
    segments
    itemTypes
    userTypes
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
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class CreateTenantEntitlementGroupGQL extends Apollo.Mutation<CreateTenantEntitlementGroupMutation, CreateTenantEntitlementGroupMutationVariables> {
    document = CreateTenantEntitlementGroupDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const CreateTenantRuleSetDocument = gql`
    mutation createTenantRuleSet($externalTenantId: String!, $ruleSetRequest: RuleSetPostRequest!) {
  createTenantRuleSet(
    externalTenantId: $externalTenantId
    ruleSetRequest: $ruleSetRequest
  ) {
    id
    externalId
    externalParentId
    externalTenantId
    name
    inherited
    localized
    type
    segment
    functionDefinition {
      externalId
      group
      value
      category
    }
    limits {
      frequency
      debitAmount
      creditAmount
      count
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class CreateTenantRuleSetGQL extends Apollo.Mutation<CreateTenantRuleSetMutation, CreateTenantRuleSetMutationVariables> {
    document = CreateTenantRuleSetDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const DeleteBannerDocument = gql`
    mutation deleteBanner($bannerId: String!) {
  deleteBanner(bannerId: $bannerId)
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class DeleteBannerGQL extends Apollo.Mutation<DeleteBannerMutation, DeleteBannerMutationVariables> {
    document = DeleteBannerDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const DisableEntitlementsGroupDocument = gql`
    mutation disableEntitlementsGroup($entitlementsGroupId: String!) {
  disableEntitlementsGroup(entitlementsGroupId: $entitlementsGroupId)
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class DisableEntitlementsGroupGQL extends Apollo.Mutation<DisableEntitlementsGroupMutation, DisableEntitlementsGroupMutationVariables> {
    document = DisableEntitlementsGroupDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const EditBannerDocument = gql`
    mutation editBanner($bannerId: String!, $bannerRequest: BannerRequest!) {
  editBanner(bannerId: $bannerId, bannerRequest: $bannerRequest)
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class EditBannerGQL extends Apollo.Mutation<EditBannerMutation, EditBannerMutationVariables> {
    document = EditBannerDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const EmployeeEntitlementChangedDocument = gql`
    subscription EmployeeEntitlementChanged {
  employeeEntitlementChanged {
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
  export class EmployeeEntitlementChangedGQL extends Apollo.Subscription<EmployeeEntitlementChangedSubscription, EmployeeEntitlementChangedSubscriptionVariables> {
    document = EmployeeEntitlementChangedDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const EnableEntitlementsGroupDocument = gql`
    mutation enableEntitlementsGroup($entitlementsGroupId: String!) {
  enableEntitlementsGroup(entitlementsGroupId: $entitlementsGroupId)
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class EnableEntitlementsGroupGQL extends Apollo.Mutation<EnableEntitlementsGroupMutation, EnableEntitlementsGroupMutationVariables> {
    document = EnableEntitlementsGroupDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const EnrollPrimaryUserDocument = gql`
    mutation enrollPrimaryUser($externalTenantId: String!, $enrollPrimaryUserRequest: EnrollPrimaryUserRequest) {
  enrollPrimaryUser(
    externalTenantId: $externalTenantId
    enrollPrimaryUserRequest: $enrollPrimaryUserRequest
  ) {
    entitlementsUser {
      externalId
      externalTenantId
      externalWorkflowId
      userRole
    }
    idpUser {
      externalId
      username
      email
      firstName
      lastName
    }
    permissionProfileDetails {
      externalId
      externalUserId
      defaultWorkspaceExternalId
      isMaster
      type
      entitledAccounts {
        externalId
        entitlementsGroups {
          name
          externalId
          itemTypes
        }
      }
      entitledEntities {
        externalId
        entitlementsGroups {
          name
          externalId
          itemTypes
        }
      }
      userEntitlementsGroups {
        name
        externalId
        itemTypes
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class EnrollPrimaryUserGQL extends Apollo.Mutation<EnrollPrimaryUserMutation, EnrollPrimaryUserMutationVariables> {
    document = EnrollPrimaryUserDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetAccountCardsEmployeeDocument = gql`
    query getAccountCardsEmployee($accountId: ID!, $externalTenantId: String) {
  getAccountCardsEmployee(
    accountId: $accountId
    externalTenantId: $externalTenantId
  ) {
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
  export class GetAccountCardsEmployeeGQL extends Apollo.Query<GetAccountCardsEmployeeQuery, GetAccountCardsEmployeeQueryVariables> {
    document = GetAccountCardsEmployeeDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetActiveBannersDocument = gql`
    query getActiveBanners {
  getActiveBanners {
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
  export class GetActiveBannersGQL extends Apollo.Query<GetActiveBannersQuery, GetActiveBannersQueryVariables> {
    document = GetActiveBannersDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetEntitlementsGroupDocument = gql`
    query getEntitlementsGroup($externalTenantId: String, $externalEntitlementsGroupId: String!) {
  getEntitlementsGroup(
    externalTenantId: $externalTenantId
    externalEntitlementsGroupId: $externalEntitlementsGroupId
  ) {
    id
    enabled
    externalParentId
    localized
    inherited
    externalId
    externalTenantId
    name
    itemTypes
    userTypes
    segments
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
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetEntitlementsGroupGQL extends Apollo.Query<GetEntitlementsGroupQuery, GetEntitlementsGroupQueryVariables> {
    document = GetEntitlementsGroupDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetEntityDetailsDocument = gql`
    query getEntityDetails($tenantId: String!, $externalEntityId: String!, $masked: Boolean) {
  getEntityDetails(
    tenantId: $tenantId
    externalEntityId: $externalEntityId
    masked: $masked
  ) {
    entity {
      id
      name
      addresses {
        type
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
        value
        primary
      }
      taxInformation {
        taxId
      }
    }
    entityProfiles {
      entityProfiles {
        id
        fullname
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetEntityDetailsGQL extends Apollo.Query<GetEntityDetailsQuery, GetEntityDetailsQueryVariables> {
    document = GetEntityDetailsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetEntityProfileDetailsDocument = gql`
    query getEntityProfileDetails($tenantId: String!, $externalEntityProfileId: String!, $masked: Boolean) {
  getEntityProfileDetails(
    tenantId: $tenantId
    externalEntityProfileId: $externalEntityProfileId
    masked: $masked
  ) {
    entityProfile {
      type
      id
      fullname
      firstname
      lastname
      addresses {
        type
        line1
        line2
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
        value
        primary
      }
      taxInformation {
        type
        taxId
      }
    }
    entities {
      entities {
        id
        name
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetEntityProfileDetailsGQL extends Apollo.Query<GetEntityProfileDetailsQuery, GetEntityProfileDetailsQueryVariables> {
    document = GetEntityProfileDetailsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetEntityProfileUnmaskedTaxIdDocument = gql`
    query getEntityProfileUnmaskedTaxId($tenantId: String!, $externalEntityProfileId: String!, $masked: Boolean) {
  getEntityProfileDetails(
    tenantId: $tenantId
    externalEntityProfileId: $externalEntityProfileId
    masked: $masked
  ) {
    entityProfile {
      taxInformation {
        type
        taxId
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetEntityProfileUnmaskedTaxIdGQL extends Apollo.Query<GetEntityProfileUnmaskedTaxIdQuery, GetEntityProfileUnmaskedTaxIdQueryVariables> {
    document = GetEntityProfileUnmaskedTaxIdDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetEntityUnmaskedTaxIdDocument = gql`
    query getEntityUnmaskedTaxId($tenantId: String!, $externalEntityId: String!, $masked: Boolean) {
  getEntityDetails(
    tenantId: $tenantId
    externalEntityId: $externalEntityId
    masked: $masked
  ) {
    entity {
      taxInformation {
        taxId
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetEntityUnmaskedTaxIdGQL extends Apollo.Query<GetEntityUnmaskedTaxIdQuery, GetEntityUnmaskedTaxIdQueryVariables> {
    document = GetEntityUnmaskedTaxIdDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetPaymentFunctionDefinitionsByTenantRuleSetsDocument = gql`
    query getPaymentFunctionDefinitionsByTenantRuleSets($externalTenantId: String!, $cursor: String) {
  getPaymentFunctionDefinitionsByTenantRuleSets(
    externalTenantId: $externalTenantId
    cursor: $cursor
  ) {
    status
    totalItems
    nextCursor
    functionDefinitions {
      externalId
      externalTenantId
      group
      value
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetPaymentFunctionDefinitionsByTenantRuleSetsGQL extends Apollo.Query<GetPaymentFunctionDefinitionsByTenantRuleSetsQuery, GetPaymentFunctionDefinitionsByTenantRuleSetsQueryVariables> {
    document = GetPaymentFunctionDefinitionsByTenantRuleSetsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantAccountExchangesEmployeeDocument = gql`
    query getTenantAccountExchangesEmployee($accountId: ID!, $externalTenantId: String, $cursor: String, $limit: Int) {
  getTenantAccountExchangesEmployee(
    accountId: $accountId
    externalTenantId: $externalTenantId
    cursor: $cursor
    limit: $limit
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
        number
      }
      creditor {
        id
        number
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantAccountExchangesEmployeeGQL extends Apollo.Query<GetTenantAccountExchangesEmployeeQuery, GetTenantAccountExchangesEmployeeQueryVariables> {
    document = GetTenantAccountExchangesEmployeeDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantAccountSummaryDocument = gql`
    query getTenantAccountSummary($externalTenantId: String!, $externalAccountId: String!, $masked: Boolean) {
  getTenantAccountSummary(
    externalTenantId: $externalTenantId
    externalAccountId: $externalAccountId
    masked: $masked
  ) {
    account {
      id
      type
      number
      name
      routingnumbers {
        type
        number
      }
      balances {
        availableBalance
        currentBalance
      }
      dateOpened
      dateClosed
      status
      creditInterest {
        rate
        termsUnit
        terms
        perDiem
        frequency
        interestRateType
      }
      creditInformation {
        interestPaidYTD
        interestEarnedCM
      }
    }
    entityProfiles {
      status
      totalItems
      identities {
        externalId
        fullname
        firstname
        lastname
        lastLogin
        status
        preferences {
          name
          value
        }
      }
    }
    entities {
      status
      totalItems
      entities {
        id
        name
        type
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantAccountSummaryGQL extends Apollo.Query<GetTenantAccountSummaryQuery, GetTenantAccountSummaryQueryVariables> {
    document = GetTenantAccountSummaryDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantEmployeeAssignedMessagesDocument = gql`
    query getTenantEmployeeAssignedMessages($cursor: String, $includeAllAssigned: Boolean, $statuses: [MessageThreadStatus]) {
  getTenantEmployeeAssignedMessages(
    cursor: $cursor
    includeAllAssigned: $includeAllAssigned
    statuses: $statuses
  ) {
    totalItems
    nextCursor
    threads {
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
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantEmployeeAssignedMessagesGQL extends Apollo.Query<GetTenantEmployeeAssignedMessagesQuery, GetTenantEmployeeAssignedMessagesQueryVariables> {
    document = GetTenantEmployeeAssignedMessagesDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantEmployeeEntitlementsGroupsDocument = gql`
    query getTenantEmployeeEntitlementsGroups($externalTenantId: String) {
  getTenantEmployeeEntitlementsGroups(externalTenantId: $externalTenantId) {
    totalItems
    status
    entitlementsGroups {
      id
      enabled
      segments
      externalParentId
      localized
      inherited
      externalId
      externalTenantId
      name
      itemTypes
      userTypes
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
  export class GetTenantEmployeeEntitlementsGroupsGQL extends Apollo.Query<GetTenantEmployeeEntitlementsGroupsQuery, GetTenantEmployeeEntitlementsGroupsQueryVariables> {
    document = GetTenantEmployeeEntitlementsGroupsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantEmployeeUnassignedMessagesDocument = gql`
    query getTenantEmployeeUnassignedMessages($cursor: String) {
  getTenantEmployeeUnassignedMessages(cursor: $cursor) {
    totalItems
    nextCursor
    threads {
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
        draft
        read
        sentAt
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
  export class GetTenantEmployeeUnassignedMessagesGQL extends Apollo.Query<GetTenantEmployeeUnassignedMessagesQuery, GetTenantEmployeeUnassignedMessagesQueryVariables> {
    document = GetTenantEmployeeUnassignedMessagesDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantEntityProfileTaxIdDocument = gql`
    query getTenantEntityProfileTaxId($externalTenantId: String!, $externalEntityProfileId: String!, $masked: Boolean) {
  getTenantEntitySummaryDetails(
    externalTenantId: $externalTenantId
    externalEntityProfileId: $externalEntityProfileId
    masked: $masked
  ) {
    entity {
      id
      taxInformation {
        type
        taxId
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantEntityProfileTaxIdGQL extends Apollo.Query<GetTenantEntityProfileTaxIdQuery, GetTenantEntityProfileTaxIdQueryVariables> {
    document = GetTenantEntityProfileTaxIdDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantEntitySummaryDetailsDocument = gql`
    query getTenantEntitySummaryDetails($externalTenantId: String!, $externalEntityProfileId: String!, $masked: Boolean) {
  getTenantEntitySummaryDetails(
    externalTenantId: $externalTenantId
    externalEntityProfileId: $externalEntityProfileId
    masked: $masked
  ) {
    entity {
      id
      fullname
      taxInformation {
        type
        taxId
      }
      preferences {
        name
        value
      }
      addresses {
        type
        line1
        line2
        line3
        city
        state
        postalCode
        country
        primary
      }
    }
    entityProfiles {
      status
      totalItems
      identities {
        status
        externalId
        fullname
        firstname
        lastname
        lastLogin
        preferences {
          name
          value
        }
      }
    }
    accounts {
      status
      totalItems
      accounts {
        id
        type
        name
        number
        status
        dateClosed
        preferences {
          name
          value
        }
        balances {
          availableBalance
          currentBalance
        }
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantEntitySummaryDetailsGQL extends Apollo.Query<GetTenantEntitySummaryDetailsQuery, GetTenantEntitySummaryDetailsQueryVariables> {
    document = GetTenantEntitySummaryDetailsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantFunctionDefinitionsDocument = gql`
    query getTenantFunctionDefinitions($externalTenantId: String!, $limit: Int, $cursor: String) {
  getTenantFunctionDefinitions(
    externalTenantId: $externalTenantId
    limit: $limit
    cursor: $cursor
  ) {
    status
    totalItems
    nextCursor
    allPermissions
    functionDefinitions {
      externalId
      externalTenantId
      group
      value
      featureFlagName
      enabled
      allowedPermissions
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantFunctionDefinitionsGQL extends Apollo.Query<GetTenantFunctionDefinitionsQuery, GetTenantFunctionDefinitionsQueryVariables> {
    document = GetTenantFunctionDefinitionsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantNewEntitiesDocument = gql`
    query getTenantNewEntities {
  getTenantNewEntities {
    entities {
      id
      name
      addresses {
        type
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
      }
      taxInformation {
        type
        taxId
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantNewEntitiesGQL extends Apollo.Query<GetTenantNewEntitiesQuery, GetTenantNewEntitiesQueryVariables> {
    document = GetTenantNewEntitiesDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantNewUsersDocument = gql`
    query getTenantNewUsers {
  getTenantNewUsers {
    entityProfiles {
      type
      id
      fullname
      firstname
      lastname
      addresses {
        type
        line1
        line2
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
        value
        primary
      }
      taxInformation {
        type
        taxId
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantNewUsersGQL extends Apollo.Query<GetTenantNewUsersQuery, GetTenantNewUsersQueryVariables> {
    document = GetTenantNewUsersDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantRuleSetByIdDocument = gql`
    query getTenantRuleSetById($externalTenantId: String!, $internalRuleSetId: String!) {
  getTenantRuleSetById(
    externalTenantId: $externalTenantId
    internalRuleSetId: $internalRuleSetId
  ) {
    externalId
    name
    inherited
    localized
    segment
    functionDefinition {
      externalId
      group
      value
      category
    }
    limits {
      frequency
      debitAmount
      creditAmount
      count
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantRuleSetByIdGQL extends Apollo.Query<GetTenantRuleSetByIdQuery, GetTenantRuleSetByIdQueryVariables> {
    document = GetTenantRuleSetByIdDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantRuleSetsDocument = gql`
    query getTenantRuleSets($externalTenantId: String!, $limit: Int, $cursor: String) {
  getTenantRuleSets(
    externalTenantId: $externalTenantId
    limit: $limit
    cursor: $cursor
  ) {
    status
    totalItems
    nextCursor
    ruleSets {
      id
      externalId
      externalParentId
      externalTenantId
      name
      inherited
      localized
      segment
      type
      functionDefinition {
        externalId
        group
        value
        category
      }
      limits {
        frequency
        debitAmount
        creditAmount
        count
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantRuleSetsGQL extends Apollo.Query<GetTenantRuleSetsQuery, GetTenantRuleSetsQueryVariables> {
    document = GetTenantRuleSetsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantSegmentsDocument = gql`
    query getTenantSegments($externalTenantId: String, $limit: Int, $cursor: String) {
  getTenantSegments(
    externalTenantId: $externalTenantId
    limit: $limit
    cursor: $cursor
  ) {
    status
    totalItems
    nextCursor
    segments {
      externalId
      name
      tier
      type
      conditions {
        key
        value
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantSegmentsGQL extends Apollo.Query<GetTenantSegmentsQuery, GetTenantSegmentsQueryVariables> {
    document = GetTenantSegmentsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantUserMasterPermissionProfileEmployeeDocument = gql`
    query getTenantUserMasterPermissionProfileEmployee($externalUserId: String!) {
  getTenantUserMasterPermissionProfileEmployee(externalUserId: $externalUserId) {
    id
    externalId
    externalTenantId
    externalUserId
    defaultWorkspaceExternalId
    type
    isMaster
    workspaces {
      id
    }
    entitledEntities {
      externalId
      name
      type
      isPrimary
      entitlementsGroups {
        name
        externalId
      }
    }
    entitledAccounts {
      externalId
      externalEntityId
      name
      accountNumber
      entitlementsGroups {
        name
        externalId
      }
    }
    userEntitlementsGroups {
      externalId
      name
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantUserMasterPermissionProfileEmployeeGQL extends Apollo.Query<GetTenantUserMasterPermissionProfileEmployeeQuery, GetTenantUserMasterPermissionProfileEmployeeQueryVariables> {
    document = GetTenantUserMasterPermissionProfileEmployeeDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantUserProfileEmployeeDocument = gql`
    query getTenantUserProfileEmployee($externalUserId: String, $masked: Boolean) {
  getTenantUserProfileEmployee(externalUserId: $externalUserId, masked: $masked) {
    username
    fullName
    firstName
    lastName
    email
    segments
    dateOfBirth
    status
    idpStatus
    lastLogin
    externalId
    userType
    taxInformation {
      taxId
      type
    }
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
      name
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantUserProfileEmployeeGQL extends Apollo.Query<GetTenantUserProfileEmployeeQuery, GetTenantUserProfileEmployeeQueryVariables> {
    document = GetTenantUserProfileEmployeeDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantAdminProfileEmployeeDocument = gql`
    query getTenantAdminProfileEmployee($externalUserId: String, $masked: Boolean) {
  getTenantUserProfileEmployee(externalUserId: $externalUserId, masked: $masked) {
    username
    fullName
    firstName
    lastName
    email
    segments
    idpStatus
    lastLogin
    externalId
    userType
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantAdminProfileEmployeeGQL extends Apollo.Query<GetTenantAdminProfileEmployeeQuery, GetTenantAdminProfileEmployeeQueryVariables> {
    document = GetTenantAdminProfileEmployeeDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantUserProfileEmployeeMaskedDocument = gql`
    query getTenantUserProfileEmployeeMasked($masked: Boolean) {
  getTenantUserProfileEmployee(masked: $masked) {
    username
    externalId
    status
    name
    firstName
    lastName
    email
    userType
    segments
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantUserProfileEmployeeMaskedGQL extends Apollo.Query<GetTenantUserProfileEmployeeMaskedQuery, GetTenantUserProfileEmployeeMaskedQueryVariables> {
    document = GetTenantUserProfileEmployeeMaskedDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetTenantUserProfileTaxIdDocument = gql`
    query getTenantUserProfileTaxId($externalUserId: String, $masked: Boolean) {
  getTenantUserProfileEmployee(externalUserId: $externalUserId, masked: $masked) {
    status
    idpStatus
    taxInformation {
      taxId
      type
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetTenantUserProfileTaxIdGQL extends Apollo.Query<GetTenantUserProfileTaxIdQuery, GetTenantUserProfileTaxIdQueryVariables> {
    document = GetTenantUserProfileTaxIdDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetUserAccountEntitlementsGroupsDocument = gql`
    query getUserAccountEntitlementsGroups($externalUserId: String!, $externalAccountId: String!) {
  getUserAccountEntitlementsGroups(
    externalUserId: $externalUserId
    externalAccountId: $externalAccountId
  ) {
    externalId
    name
    assigned
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetUserAccountEntitlementsGroupsGQL extends Apollo.Query<GetUserAccountEntitlementsGroupsQuery, GetUserAccountEntitlementsGroupsQueryVariables> {
    document = GetUserAccountEntitlementsGroupsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetUserEntitlementsGroupsDocument = gql`
    query getUserEntitlementsGroups($externalUserId: String!) {
  getUserEntitlementsGroups(externalUserId: $externalUserId) {
    externalId
    assigned
    name
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetUserEntitlementsGroupsGQL extends Apollo.Query<GetUserEntitlementsGroupsQuery, GetUserEntitlementsGroupsQueryVariables> {
    document = GetUserEntitlementsGroupsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetUserLimitSummaryDocument = gql`
    query getUserLimitSummary($externalTenantId: String!, $externalUserId: String!, $group: String, $value: String) {
  getUserLimitSummary(
    externalTenantId: $externalTenantId
    externalUserId: $externalUserId
    group: $group
    value: $value
  ) {
    fullName
    entityLimits {
      entityExternalId
      entityName
      entityType
      isPrimary
      limitUsage {
        frequency
        debitAmount
        creditAmount
        count
        usedLimit {
          debitRemaining
          creditRemaining
          countRemaining
        }
        remainingLimit {
          debitRemaining
          creditRemaining
          countRemaining
        }
        usedLimitByUser {
          debitRemaining
          creditRemaining
          countRemaining
        }
      }
      accountLimits {
        accountExternalId
        accountName
        accountNumber
        limitUsage {
          frequency
          debitAmount
          creditAmount
          count
          usedLimit {
            debitRemaining
            creditRemaining
            countRemaining
          }
          remainingLimit {
            debitRemaining
            creditRemaining
            countRemaining
          }
          usedLimitByUser {
            debitRemaining
            creditRemaining
            countRemaining
          }
        }
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetUserLimitSummaryGQL extends Apollo.Query<GetUserLimitSummaryQuery, GetUserLimitSummaryQueryVariables> {
    document = GetUserLimitSummaryDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetUserProfileSummaryDocument = gql`
    query getUserProfileSummary($externalUserId: ID!, $externalTenantId: String!) {
  getUserProfileSummary(
    externalUserId: $externalUserId
    externalTenantId: $externalTenantId
  ) {
    userProfile {
      username
      userType
      status
      idpStatus
      fullName
      firstName
      lastName
      lastLogin
      entities {
        primary
        name
        externalId
      }
    }
    entitledEntityAccounts {
      entity {
        name
        externalId
      }
      accounts {
        status
        messages
        totalItems
        nextCursor
        accounts {
          status
          id
          number
          name
        }
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetUserProfileSummaryGQL extends Apollo.Query<GetUserProfileSummaryQuery, GetUserProfileSummaryQueryVariables> {
    document = GetUserProfileSummaryDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const GetUserTermsDocument = gql`
    query getUserTerms($externalUserId: String!) {
  getUserTerms(externalUserId: $externalUserId) {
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
      isAccepted
      acceptedDate
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class GetUserTermsGQL extends Apollo.Query<GetUserTermsQuery, GetUserTermsQueryVariables> {
    document = GetUserTermsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ListAccountStatementsEmployeeDocument = gql`
    query listAccountStatementsEmployee($accountId: ID!, $externalTenantId: String, $cursor: String, $startDate: String, $endDate: String) {
  listAccountStatementsEmployee(
    accountId: $accountId
    externalTenantId: $externalTenantId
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
  export class ListAccountStatementsEmployeeGQL extends Apollo.Query<ListAccountStatementsEmployeeQuery, ListAccountStatementsEmployeeQueryVariables> {
    document = ListAccountStatementsEmployeeDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ListAccountTransactionsEmployeeDocument = gql`
    query listAccountTransactionsEmployee($accountId: ID!, $externalTenantId: String, $cursor: String) {
  listAccountTransactionsEmployee(
    accountId: $accountId
    externalTenantId: $externalTenantId
    cursor: $cursor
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
      type
      iconReference
      createdDate
      postedDate
      executedDate
      memo
      mainCategory
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class ListAccountTransactionsEmployeeGQL extends Apollo.Query<ListAccountTransactionsEmployeeQuery, ListAccountTransactionsEmployeeQueryVariables> {
    document = ListAccountTransactionsEmployeeDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ListAccountsEmployeeDocument = gql`
    query listAccountsEmployee($externalTenantId: String!, $externalUserId: String!, $masked: Boolean!) {
  listAccountsEmployee(
    externalTenantId: $externalTenantId
    externalUserId: $externalUserId
    masked: $masked
  ) {
    id
    name
    type
    number
    status
    dateOpened
    userType
    balances {
      availableBalance
      currentBalance
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class ListAccountsEmployeeGQL extends Apollo.Query<ListAccountsEmployeeQuery, ListAccountsEmployeeQueryVariables> {
    document = ListAccountsEmployeeDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ListEmployeeEntitlementsDocument = gql`
    query listEmployeeEntitlements {
  listEmployeeEntitlements {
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
  export class ListEmployeeEntitlementsGQL extends Apollo.Query<ListEmployeeEntitlementsQuery, ListEmployeeEntitlementsQueryVariables> {
    document = ListEmployeeEntitlementsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ListEmployeeWorkspacesDocument = gql`
    query listEmployeeWorkspaces {
  listEmployeeWorkspaces {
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
  export class ListEmployeeWorkspacesGQL extends Apollo.Query<ListEmployeeWorkspacesQuery, ListEmployeeWorkspacesQueryVariables> {
    document = ListEmployeeWorkspacesDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ListTenantAuditGroupsDocument = gql`
    query listTenantAuditGroups($externalTenantId: String!, $externalUserId: String!, $permissions: [PermissionEnum]!, $startDateTime: String!, $endDateTime: String!, $cursor: String!) {
  listTenantAuditGroups(
    externalTenantId: $externalTenantId
    externalUserId: $externalUserId
    permissions: $permissions
    startDateTime: $startDateTime
    endDateTime: $endDateTime
    cursor: $cursor
  ) {
    nextCursor
    auditGroups {
      externalUserId
      correlationId
      messageKey
      permission
      messageStatus
      createdDate
      metadata {
        key
        value
      }
      auditMessages {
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
      username
      firstName
      lastName
      userAgent
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class ListTenantAuditGroupsGQL extends Apollo.Query<ListTenantAuditGroupsQuery, ListTenantAuditGroupsQueryVariables> {
    document = ListTenantAuditGroupsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ListThreadAssignableBankAdministratorsDocument = gql`
    query listThreadAssignableBankAdministrators($cursor: String, $threadIds: [String]) {
  listThreadAssignableBankAdministrators(cursor: $cursor, threadIds: $threadIds) {
    totalItems
    nextCursor
    users {
      firstName
      lastName
      externalId
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class ListThreadAssignableBankAdministratorsGQL extends Apollo.Query<ListThreadAssignableBankAdministratorsQuery, ListThreadAssignableBankAdministratorsQueryVariables> {
    document = ListThreadAssignableBankAdministratorsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ReplyToTenantEmployeeMessageDocument = gql`
    mutation replyToTenantEmployeeMessage($threadId: ID!, $message: MessageInput!) {
  replyToTenantEmployeeMessage(threadId: $threadId, message: $message)
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class ReplyToTenantEmployeeMessageGQL extends Apollo.Mutation<ReplyToTenantEmployeeMessageMutation, ReplyToTenantEmployeeMessageMutationVariables> {
    document = ReplyToTenantEmployeeMessageDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const ResendPrimaryAdminInvitationDocument = gql`
    mutation resendPrimaryAdminInvitation($externalUserId: String!) {
  resendPrimaryAdminInvitation(externalUserId: $externalUserId)
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class ResendPrimaryAdminInvitationGQL extends Apollo.Mutation<ResendPrimaryAdminInvitationMutation, ResendPrimaryAdminInvitationMutationVariables> {
    document = ResendPrimaryAdminInvitationDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const SearchFilterDocument = gql`
    query searchFilter($facetList: [Facet!]!, $includeEnrolled: Boolean!, $searchFilters: [searchFilter!]!) {
  search(
    facetList: $facetList
    includeEnrolled: $includeEnrolled
    searchFilters: $searchFilters
  ) {
    searchResultList {
      status
      totalItems
      results {
        facet
        isEnrolled
        account {
          id
          type
          number
          name
          balances {
            availableBalance
            currentBalance
          }
          metaData {
            additional {
              name
              value
            }
          }
        }
        profile {
          id
          fullname
          firstname
          lastname
          metaData {
            additional {
              name
              value
            }
          }
          taxInformation {
            type
            taxId
          }
          preferences {
            name
            value
          }
          addresses {
            type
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
            type
            name
            value
            primary
          }
        }
        entity {
          id
          name
          metaData {
            additional {
              name
              value
            }
          }
          taxInformation {
            type
            taxId
          }
          addresses {
            type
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
            type
            name
            value
            primary
          }
        }
      }
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class SearchFilterGQL extends Apollo.Query<SearchFilterQuery, SearchFilterQueryVariables> {
    document = SearchFilterDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const SearchMessageTopicUsersDocument = gql`
    query searchMessageTopicUsers($nameQuery: String, $messageTopicId: String) {
  searchMessageTopicUsers(nameQuery: $nameQuery, messageTopicId: $messageTopicId) {
    externalId
    firstname
    lastname
    email
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class SearchMessageTopicUsersGQL extends Apollo.Query<SearchMessageTopicUsersQuery, SearchMessageTopicUsersQueryVariables> {
    document = SearchMessageTopicUsersDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const UpdateTenantEmployeeMessageDocument = gql`
    mutation updateTenantEmployeeMessage($messageId: ID!, $message: MessageInput!) {
  updateTenantEmployeeMessage(messageId: $messageId, message: $message)
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class UpdateTenantEmployeeMessageGQL extends Apollo.Mutation<UpdateTenantEmployeeMessageMutation, UpdateTenantEmployeeMessageMutationVariables> {
    document = UpdateTenantEmployeeMessageDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const UpdateTenantEntitlementGroupDocument = gql`
    mutation updateTenantEntitlementGroup($externalEntitlementsGroupId: String!, $input: EntitlementsGroupsInput) {
  updateTenantEntitlementGroup(
    externalEntitlementsGroupId: $externalEntitlementsGroupId
    entitlementGroup: $input
  ) {
    externalParentId
    localized
    inherited
    externalId
    externalTenantId
    name
    itemTypes
    userTypes
    segments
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
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class UpdateTenantEntitlementGroupGQL extends Apollo.Mutation<UpdateTenantEntitlementGroupMutation, UpdateTenantEntitlementGroupMutationVariables> {
    document = UpdateTenantEntitlementGroupDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const UpdateTenantRuleSetDocument = gql`
    mutation updateTenantRuleSet($externalTenantId: String!, $internalRuleSetId: String!, $ruleSetRequest: RuleSetPutRequest!) {
  updateTenantRuleSet(
    externalTenantId: $externalTenantId
    internalRuleSetId: $internalRuleSetId
    ruleSetRequest: $ruleSetRequest
  ) {
    id
    externalId
    externalParentId
    externalTenantId
    name
    inherited
    localized
    type
    segment
    functionDefinition {
      externalId
      group
      value
      category
    }
    limits {
      frequency
      debitAmount
      creditAmount
      count
    }
  }
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class UpdateTenantRuleSetGQL extends Apollo.Mutation<UpdateTenantRuleSetMutation, UpdateTenantRuleSetMutationVariables> {
    document = UpdateTenantRuleSetDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const UpdateThreadStatusDocument = gql`
    mutation updateThreadStatus($threadId: String!, $status: MessageThreadStatus!) {
  updateThreadStatus(threadId: $threadId, status: $status)
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class UpdateThreadStatusGQL extends Apollo.Mutation<UpdateThreadStatusMutation, UpdateThreadStatusMutationVariables> {
    document = UpdateThreadStatusDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const UpdateUserAccountsEntitlementsGroupsDocument = gql`
    mutation updateUserAccountsEntitlementsGroups($externalUserId: String!, $userAccountsEntitlementsGroups: [AccountEntitlementsGroupsUpdate!]) {
  updateUserAccountsEntitlementsGroups(
    externalUserId: $externalUserId
    userAccountsEntitlementsGroups: $userAccountsEntitlementsGroups
  )
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class UpdateUserAccountsEntitlementsGroupsGQL extends Apollo.Mutation<UpdateUserAccountsEntitlementsGroupsMutation, UpdateUserAccountsEntitlementsGroupsMutationVariables> {
    document = UpdateUserAccountsEntitlementsGroupsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const UpdateUserEntitlementsGroupsDocument = gql`
    mutation updateUserEntitlementsGroups($externalUserId: String!, $userEntitlementsGroups: EntitlementsGroupsUpdate!) {
  updateUserEntitlementsGroups(
    externalUserId: $externalUserId
    userEntitlementsGroups: $userEntitlementsGroups
  )
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class UpdateUserEntitlementsGroupsGQL extends Apollo.Mutation<UpdateUserEntitlementsGroupsMutation, UpdateUserEntitlementsGroupsMutationVariables> {
    document = UpdateUserEntitlementsGroupsDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }
export const UpdateUserStatusDocument = gql`
    mutation updateUserStatus($externalTenantId: String!, $externalUserId: String!, $userStatus: UserStatus!) {
  updateUserStatus(
    externalTenantId: $externalTenantId
    externalUserId: $externalUserId
    userStatus: $userStatus
  )
}
    `;

  @Injectable({
    providedIn: 'root'
  })
  export class UpdateUserStatusGQL extends Apollo.Mutation<UpdateUserStatusMutation, UpdateUserStatusMutationVariables> {
    document = UpdateUserStatusDocument;
    
    constructor(@Inject(Apollo.Apollo) apollo: Apollo.Apollo) {
      super(apollo);
    }
  }