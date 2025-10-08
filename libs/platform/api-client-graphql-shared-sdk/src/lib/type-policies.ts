import type { TypePolicies } from '@apollo/client/core';

export function getDefaultTypePolicies(): TypePolicies {
  return {
    // Balances and Account
    Balances: {
      fields: {
        cashBalance: { read: (v: any) => v ?? 0 },
        minimumBalance: { read: (v: any) => v ?? 0 },
        outstandingBalance: { read: (v: any) => v ?? 0 },
        principalBalance: { read: (v: any) => v ?? 0 },
        investmentBalance: { read: (v: any) => v ?? 0 },
        ledgerBalance: { read: (v: any) => v ?? 0 },
        originalPrincipal: { read: (v: any) => v ?? 0 },
        payOffAmount: { read: (v: any) => v ?? 0 },
        accruedInterest: { read: (v: any) => v ?? 0 },
        availableBalance: { read: (v: any) => v ?? 0 },
      },
    },
    Account: {
      fields: {
        creditInterest: {
          read: (v: any) =>
            v ?? {
              rate: 0,
              termsUnit: null,
              terms: null,
              perDiem: null,
              frequency: null,
              interestRateType: null,
            },
        },
        loanInterest: {
          read: (v: any) =>
            v ?? {
              rate: 0,
              termsUnit: null,
              terms: null,
              perDiem: null,
              frequency: null,
              interestRateType: null,
            },
        },
        status: { read: (v: any) => v ?? null },
        title: { read: (v: any) => v ?? null },
        dateClosed: { read: (v: any) => v ?? null },
      },
    },

    // User-related
    User: {
      fields: {
        allowedActions: { read: (v: any) => v ?? [] },
        externalIDPReference: { read: (v: any) => v ?? null },
        externalWorkflowId: { read: (v: any) => v ?? null },
        externalReference: { read: (v: any) => v ?? null },
        username: { read: (v: any) => v ?? null },
        lastInviteSentAt: { read: (v: any) => v ?? null },
      },
    },
    Entities: {
      fields: {
        allowedActions: { read: (v: any) => v ?? [] },
        addresses: { read: (v: any) => v ?? [] },
        contactPoints: { read: (v: any) => v ?? [] },
      },
    },

    // Address collections and items
    Addresses: {
      fields: {
        name: { read: (v: any) => v ?? null },
        line2: { read: (v: any) => v ?? null },
        line3: { read: (v: any) => v ?? null },
      },
    },
    Address: {
      fields: {
        line2: { read: (v: any) => v ?? null },
        line3: { read: (v: any) => v ?? null },
      },
    },

    // Lists with cursors
    StatementList: {
      fields: {
        nextCursor: { read: (v: any) => v ?? null },
      },
    },
    ExchangeTransactionsList: {
      fields: {
        nextCursor: { read: (v: any) => v ?? null },
      },
    },
    EntitlementsGroupList: {
      fields: {
        nextCursor: { read: (v: any) => v ?? null },
      },
    },

    // Entitlements
    EntitlementsGroup: {
      fields: {
        externalParentId: { read: (v: any) => v ?? null },
      },
    },

    // External accounts
    ExchangeAccount: {
      fields: {
        readOnly: { read: (v: any) => v ?? null },
        externalAccountCategory: { read: (v: any) => v ?? null },
        externalAccountType: { read: (v: any) => v ?? null },
        title: { read: (v: any) => v ?? null },
        balances: { read: (v: any) => v ?? null },
        product: { read: (v: any) => v ?? null },
        routingNumbers: { read: (v: any) => v ?? null },
      },
    },

    // Notifications
    NotificationList: {
      fields: {
        nextCursor: { read: (v: any) => v ?? null },
      },
    },
    Notification: {
      fields: {
        readDateTime: { read: (v: any) => v ?? null },
      },
    },

    // Transactions
    Transaction: {
      fields: {
        executedCurrencyCode: { read: (v: any) => v ?? null },
        memo: { read: (v: any) => v ?? null },
        mainCategory: { read: (v: any) => v ?? null },
        runningBalance: { read: (v: any) => v ?? null },
        latitude: { read: (v: any) => v ?? null },
        longitude: { read: (v: any) => v ?? null },
      },
    },

    // Interest/Credit info
    InterestInformation: {
      fields: {
        interestRateType: { read: (v: any) => v ?? null },
        perDiem: { read: (v: any) => v ?? null },
        frequency: { read: (v: any) => v ?? null },
        terms: { read: (v: any) => v ?? null },
        termsUnit: { read: (v: any) => v ?? null },
        rate: { read: (v: any) => v ?? null },
      },
    },
    CreditInformation: {
      fields: {
        interestPaidYTD: { read: (v: any) => v ?? null },
        interestEarnedCM: { read: (v: any) => v ?? null },
      },
    },

    // Contact points
    ContactPoints: {
      fields: {
        id: { read: (v: any) => v ?? null },
        prefix: { read: (v: any) => v ?? null },
        suffix: { read: (v: any) => v ?? null },
        mfaEnabled: { read: (v: any) => v ?? null },
      },
    },

    // Paged lists
    UserList: {
      fields: {
        totalItems: { read: (v: any) => v ?? null },
        nextCursor: { read: (v: any) => v ?? null },
      },
    },
    TimeseriesList: {
      fields: {
        timeseries: { read: (v: any) => v ?? null },
      },
    },
    TransactionList: {
      fields: {
        nextCursor: { read: (v: any) => v ?? null },
      },
    },

    // Cards
    Card: {
      fields: {
        closeDate: { read: (v: any) => v ?? null },
        cardLimit: { read: (v: any) => v ?? null },
      },
    },

    // Mutations (defaults)
    Mutation: {
      fields: {
        executePayment: { read: (v: any) => v ?? null },
        markReadUserNotifications: { read: (v: any) => v ?? null },
      },
    },

    // Messaging
    ThreadList: {
      fields: {
        nextCursor: { read: (v: any) => v ?? null },
      },
    },
    Message: {
      fields: {
        receiverLastName: { read: (v: any) => v ?? null },
        sentAt: { read: (v: any) => v ?? null },
        receiverFirstName: { read: (v: any) => v ?? null },
        receiverExternalUserId: { read: (v: any) => v ?? null },
        assignedToLastName: { read: (v: any) => v ?? null },
        senderExternalUserId: { read: (v: any) => v ?? null },
      },
    },
    Thread: {
      fields: {
        receiverLastName: { read: (v: any) => v ?? null },
        assignedToLastName: { read: (v: any) => v ?? null },
        assignedToFirstName: { read: (v: any) => v ?? null },
        assignedToExternalUserId: { read: (v: any) => v ?? null },
        status: { read: (v: any) => v ?? null },
      },
    },

    // Employees / search results
    UserEmployee: {
      fields: {
        name: { read: (v: any) => v ?? [] },
      },
    },
    SearchResult: {
      fields: {
        account: { read: (v: any) => v ?? [] },
        entity: { read: (v: any) => v ?? [] },
      },
    },
  };
}


