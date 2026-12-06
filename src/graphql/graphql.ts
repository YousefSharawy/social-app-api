import { GraphQLObjectType, GraphQLSchema, GraphQLString } from "graphql/type";
import { UserType } from "../app/users/graphql/user.type";
import { userResolver } from "../app/users/graphql/user.resolver";
import { createHandler } from "graphql-http/lib/use/express";

const query = new GraphQLObjectType({
  name: "RootQuery",
  fields: {
    user: {
      type: UserType,
      args: { id: {type:GraphQLString}},
      resolve: userResolver,
    },
  },
});
const schema = new GraphQLSchema({
  query: query,
});

export const GQLHandler = createHandler({ schema });
