export type GraphQLPlatform = 'user' | 'employee';

export interface GraphQLEndpoints {
  userHttp: string;
  employeeHttp?: string;
  userWs?: string;
  employeeWs?: string;
}

export interface ExtraHeaders {
  [header: string]: string;
}



