import type { CodegenConfig } from '@graphql-codegen/cli';
import { v4 as uuidv4 } from 'uuid';
import * as fs from 'fs';
import * as path from 'path';

type ExtraHeaders = Record<string, string>;
interface LocalCodegenConfig {
  userSchemaUrl: string;
  employeeSchemaUrl: string;
  bearer: string;
  extraHeaders?: ExtraHeaders;
}

function readLocalConfig(): LocalCodegenConfig {
  const cfgPath = path.resolve(__dirname, 'codegen.config.json');
  if (!fs.existsSync(cfgPath)) {
    throw new Error(`Missing config file: ${cfgPath}. Create it from codegen.config.json.sample`);
  }
  const raw = fs.readFileSync(cfgPath, 'utf-8');
  const parsed = JSON.parse(raw) as LocalCodegenConfig;
  if (!parsed.userSchemaUrl || !parsed.employeeSchemaUrl) {
    throw new Error('codegen.config.json must include userSchemaUrl and employeeSchemaUrl');
  }
  if (!parsed.bearer) {
    throw new Error('codegen.config.json must include a bearer value');
  }
  return parsed;
}

const {
  userSchemaUrl: USER_SCHEMA,
  employeeSchemaUrl: EMP_SCHEMA,
  bearer: BEARER,
  extraHeaders
} = readLocalConfig();

const TARGET = (process.env.CODEGEN_TARGET ?? 'both').toLowerCase();   // user | employee | both
const SOURCE = (process.env.SCHEMA_SOURCE ?? 'remote').toLowerCase();  // remote | local
const WRITE_SCHEMA_JSON = (process.env.WRITE_SCHEMA_JSON ?? 'false').toLowerCase() === 'true';

function buildHeaders(): Record<string, string> {
  return {
    'X-Correlation-ID': uuidv4(),
    Authorization: `Bearer ${BEARER}`,
    ...(extraHeaders ?? {}),
  };
}

const common = {
  overwrite: true,
  config: {
    preResolveTypes: true,
    onlyOperationTypes: true,
    addExplicitOverride: true,
  },
  plugins: ['typescript', 'typescript-operations', 'typescript-apollo-angular'],
} as const;

function remoteSchema(url: string) {
  return [{ [url]: { headers: buildHeaders() } }];
}
function localSchema(filePath: string) {
  return filePath;
}

const generates: CodegenConfig['generates'] = {};

if (TARGET === 'user' || TARGET === 'both') {
  generates['libs/platform/api-client-graphql-shared-sdk/src/lib/generated/user.ts'] = {
    ...common,
    schema: SOURCE === 'local'
      ? localSchema('libs/platform/api-client-graphql-shared-sdk/src/lib/generated/user.schema.json')
      : remoteSchema(USER_SCHEMA),
    documents: ['libs/platform/api-client-graphql-shared-sdk/graphql/user/**/*.gql'],
  };
  if (WRITE_SCHEMA_JSON) {
    // optionally persist a local copy of the schema for offline runs
    generates['libs/platform/api-client-graphql-shared-sdk/src/lib/generated/user.schema.json'] = {
      schema: USER_SCHEMA,
      plugins: ['introspection'],
    };
  }
}

if (TARGET === 'employee' || TARGET === 'both') {
  generates['libs/platform/api-client-graphql-shared-sdk/src/lib/generated/employee.ts'] = {
    ...common,
    schema: SOURCE === 'local'
      ? localSchema('libs/platform/api-client-graphql-shared-sdk/src/lib/generated/employee.schema.json')
      : remoteSchema(EMP_SCHEMA),
    documents: ['libs/platform/api-client-graphql-shared-sdk/graphql/employee/**/*.gql'],
  };
  if (WRITE_SCHEMA_JSON) {
    // optionally persist a local copy of the schema for offline runs
    generates['libs/platform/api-client-graphql-shared-sdk/src/lib/generated/employee.schema.json'] = {
      schema: EMP_SCHEMA,
      plugins: ['introspection'],
    };
  }
}

const config: CodegenConfig = { generates };
export default config;



