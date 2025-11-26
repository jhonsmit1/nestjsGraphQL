import { GraphQLFormattedError } from 'graphql';

export function graphQLErrorFormatter(formattedError: GraphQLFormattedError, error: any): GraphQLFormattedError {

    return {
        message: formattedError.message,
        locations: formattedError.locations,
        path: formattedError.path,
        extensions: {
            code: formattedError.extensions?.code,
            statusCode: formattedError.extensions?.statusCode,
            customError: formattedError.extensions?.customError,
        },
    };
}

