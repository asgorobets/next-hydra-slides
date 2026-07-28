/// <reference path="./product-graphql-env.d.ts" />

import { graphql, type ResultOf, type VariablesOf } from "gql.tada";

export const ProductPageQuery = graphql(`
  query ProductPage($slug: String!) {
    product(slug: $slug) {
      id
      name
      inventory {
        quantity
      }
      price {
        amount
        currency
      }
    }
  }
`);

export type ProductPageResult = ResultOf<typeof ProductPageQuery>;
export type ProductPageVariables = VariablesOf<typeof ProductPageQuery>;

type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2) ? true : false;
type Assert<T extends true> = T;

type ProductPriceContract = Assert<
  Equal<
    ProductPageResult["product"]["price"],
    { amount: number; currency: string } | null
  >
>;

type ProductVariablesContract = Assert<
  Equal<ProductPageVariables, { slug: string }>
>;
