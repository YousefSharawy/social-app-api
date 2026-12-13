import {
  GraphQLBoolean,
  GraphQLNonNull,
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLString,
} from "graphql/type";
import { GQLUserType } from "../app/users/graphql/user.type";
import { userResolver } from "../app/users/graphql/user.resolver";
import { createHandler } from "graphql-http/lib/use/express";
import { addPostResolver } from "../app/posts/graphql/posts.resolver";
import { GQLPostResponse } from "../app/posts/graphql/post.type";
import { GraphQLError } from "graphql";

const query = new GraphQLObjectType({
  name: "RootQuery",
  fields: {
    user: {
      type: GQLUserType,
      args: { id: { type: GraphQLString } },
      resolve: userResolver,
    },
  },
});
const mutation = new GraphQLObjectType({
  name: "RootMutation",
  fields: {
    addPost: {
      type: GQLPostResponse,
      args: {
        content: { type: new GraphQLNonNull(GraphQLString) },
        allowsComments: { type: GraphQLBoolean },
      },
      resolve: addPostResolver,
    },
  },
});
const schema = new GraphQLSchema({
  query: query,
  mutation: mutation,
});

export const GQLHandler = createHandler({
  schema,
  context: (req) => {
    return {
      user: req.raw.user,
    };
  },
});
