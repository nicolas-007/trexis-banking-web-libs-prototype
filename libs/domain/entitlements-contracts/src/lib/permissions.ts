// Pure TS “contracts” — no Angular runtime imports here.
// If you later want stricter typing, add:
// export type PermissionKey = keyof typeof PERMISSIONS;

export const PERMISSIONS = {
  /** DASHBOARD */
  canreadManageAccount: 'DASHBOARD.read.ACCOUNT.ManageAccount',
  canupdateManageAccount: 'DASHBOARD.update.ACCOUNT.ManageAccount',
  canreadManageLocations: 'DASHBOARD.read.USER.ManageLocations',
  canreadManageAccounts: 'DASHBOARD.read.USER.ManageAccounts',

  /** MONEY_MOVEMENT */
  canreadMoveMoney:
    'MONEY_MOVEMENT.read.ACCOUNT.BillPay OR MONEY_MOVEMENT.read.Payment.ACHBusiness OR MONEY_MOVEMENT.read.Payment.InternalTransfer OR MONEY_MOVEMENT.read.Payment.P2P OR MONEY_MOVEMENT.read.Payment.ACHPersonal',
  canreadInternalTransfer:
    'MONEY_MOVEMENT.create.ACCOUNT.InternalTransfer OR MONEY_MOVEMENT.read.ACCOUNT.InternalTransfer',
  cancreateInternalTransfer: 'MONEY_MOVEMENT.create.ACCOUNT.InternalTransfer',
  cantransactInternalTransfer: 'MONEY_MOVEMENT.transact.ACCOUNT.InternalTransfer',
  candeleteManageSchedule: 'MONEY_MOVEMENT.delete.ACCOUNT.ManageSchedule',
  canreadP2P: 'MONEY_MOVEMENT.read.Payment.P2P',
  canreadACHPersonal: 'MONEY_MOVEMENT.read.Payment.ACHPersonal',
  canreadBillPay: 'MONEY_MOVEMENT.read.ACCOUNT.BillPay',
  canreadACHBusiness: 'MONEY_MOVEMENT.read.ACCOUNT.ACHBusiness',
  cantransactMoveMoney:
    'MONEY_MOVEMENT.transact.ACCOUNT.BillPay OR MONEY_MOVEMENT.transact.ACCOUNT.ACHPersonal OR MONEY_MOVEMENT.transact.ACCOUNT.ACHBusiness OR MONEY_MOVEMENT.read.ACCOUNT.InternalTransfer OR MONEY_MOVEMENT.transact.ACCOUNT.InternalTransfer OR MONEY_MOVEMENT.read.Payment.P2P',
  cantransactBillPay: 'MONEY_MOVEMENT.transact.ACCOUNT.BillPay',
  cantransactACHPersonal: 'MONEY_MOVEMENT.transact.ACCOUNT.ACHPersonal',
  cantransactACHBusiness: 'MONEY_MOVEMENT.transact.ACCOUNT.ACHBusiness',
  cancreateP2P: 'MONEY_MOVEMENT.create.ACCOUNT.P2P',
  cantransactP2P: 'MONEY_MOVEMENT.transact.ACCOUNT.P2P',

  /** SELF_SERVICE */
  canreadSelfService:
    'SELF_SERVICE.read.ENTITY.ManageStatements OR ADMINISTRATION.read.USER.UserManagement',
  canreadManageStatements: 'SELF_SERVICE.read.ENTITY.ManageStatements',
  canreadManageContacts: 'SELF_SERVICE.read.USER.ManageContacts',
  canreadManageCards: 'SELF_SERVICE.read.ENTITY.ManageCards',
  canreadManageDisputes: 'SELF_SERVICE.read.ACCOUNT.ManageDisputes',
  canreadManageChecks: 'SELF_SERVICE.read.ACCOUNT.ManageChecks',
  canreadManageLoans: 'SELF_SERVICE.read.Loans.ManageLoans',

  /** SECURITY */
  canreadManageProfile: 'SECURITY.read.USER.ManageProfile',
  cancreateManageProfile: 'SECURITY.create.USER.ManageProfile',
  canupdateManageProfile: 'SECURITY.update.USER.ManageProfile',
  candeleteManageProfile: 'SECURITY.delete.USER.ManageProfile',
  canreadManageAuthentication: 'SECURITY.read.USER.ManageAuthentication',
  canreadManageDevices: 'SECURITY.read.USER.ManageDevices',
  candeleteManageDevices: 'SECURITY.delete.USER.ManageDevices',
  canreadManageActivity: 'SECURITY.read.USER.ManageActivity',

  /** COMMUNICATION */
  canReadCommunication:
    'COMMUNICATION.read.USER.ManageSecureMessaging OR COMMUNICATION.read.Notification.ManageNotifications OR COMMUNICATION.read.Notification.ManageAlerts OR COMMUNICATION.read.Messaging.ContactUs',
  canreadManageSecureMessaging: 'COMMUNICATION.read.USER.ManageSecureMessaging',
  canreadManageNotifications: 'COMMUNICATION.read.USER.ManageNotifications',
  canreadManageAlerts: 'COMMUNICATION.read.USER.ManageAlerts',
  cancreateManageAlerts: 'COMMUNICATION.create.USER.ManageAlerts',
  canupdateManageAlerts: 'COMMUNICATION.update.USER.ManageAlerts',
  candeleteManageAlerts: 'COMMUNICATION.delete.USER.ManageAlerts',
  canreadContactUs: 'COMMUNICATION.read.USER.ContactUs',
  canlistManageAlerts: 'COMMUNICATION.list.USER.ManageAlerts',

  /** REPORTING */
  canreadManageRisk: 'REPORTING.read.USER.ManageRisk',

  /** ADMINISTRATION */
  canreadAdministration:
    'ADMINISTRATION.read.USER.UserManagement OR ADMINISTRATION.read.USER.AuditManagement OR ADMINISTRATION.read.USER.ApprovalManagement',
  canreadUserManagement: 'ADMINISTRATION.read.USER.UserManagement',
  cancreateUserManagement: 'ADMINISTRATION.create.USER.UserManagement',
  canupdateUserManagement: 'ADMINISTRATION.update.USER.UserManagement',
  canreadAuditManagement: 'ADMINISTRATION.read.USER.AuditManagement',
  canreadApprovalManagement: 'ADMINISTRATION.read.USER.ApprovalManagement',

  cancreateEntityManagement: 'ADMINISTRATION.create.USER.EntityManagement',
  canreadEntityManagement: 'ADMINISTRATION.read.USER.EntityManagement',
  canreadAccountManagement: 'ADMINISTRATION.read.USER.AccountManagement',
  canlistBannerManagement: 'ADMINISTRATION.list.USER.BannerManagement',
  cancreateBannerManagement: 'ADMINISTRATION.create.USER.BannerManagement',
  canupdateBannerManagement: 'ADMINISTRATION.update.USER.BannerManagement',
  candeleteBannerManagement: 'ADMINISTRATION.delete.USER.BannerManagement',
  canupdateEmployeeManagement: 'ADMINISTRATION.update.USER.EmployeeManagement',
  canlistEntitlementGroupManagement: 'ADMINISTRATION.list.USER.EntitlementGroupManagement',
  cancreateEntitlementGroupManagement: 'ADMINISTRATION.create.USER.EntitlementGroupManagement',
  canupdateEntitlementGroupManagement: 'ADMINISTRATION.update.USER.EntitlementGroupManagement',
} as const;

export type PermissionKey = keyof typeof PERMISSIONS;


