
export const Colors = {
  reset: '\x1b[0m',
  cyan: '\x1b[36m',
  yellow: '\x1b[33m',
  green: '\x1b[32m',
  magenta: '\x1b[35m',
  red: '\x1b[31m',
  blue: '\x1b[34m',
  bold: '\x1b[1m',
};

export const Highlight = {
  header: `${Colors.cyan}${Colors.bold}Headers:${Colors.reset}`,
  variables: `${Colors.yellow}${Colors.bold}Vars:${Colors.reset}`,
  body: `${Colors.yellow}${Colors.bold}Body:${Colors.reset}`,
  query: `${Colors.magenta}${Colors.bold}Query:${Colors.reset}`,
  response: `${Colors.green}${Colors.bold}Response:${Colors.reset}`,
  gqlReq: `${Colors.blue}${Colors.bold}[GQL REQUEST]${Colors.reset}`,
  gqlRes: `${Colors.green}${Colors.bold}[GQL RESPONSE]${Colors.reset}`,
  httpReq: `${Colors.blue}${Colors.bold}[HTTP REQUEST]${Colors.reset}`,
  httpRes: `${Colors.green}${Colors.bold}[HTTP RESPONSE]${Colors.reset}`,
};
