import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { graphQLErrorFormatter } from '../graphql-error-formatter';
import { GraphQLUpload } from 'graphql-upload-minimal';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      resolvers: { Upload: GraphQLUpload },
      playground: true,
      formatError: graphQLErrorFormatter,
      sortSchema: true,
    }),
  ],
})
export class GQLAppModule {}
