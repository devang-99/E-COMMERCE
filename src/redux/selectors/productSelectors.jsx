import { createSelector } from "@reduxjs/toolkit";

const selectAllProducts = (state) => state.products.products;

export const selectActiveProducts = createSelector(
  [selectAllProducts],
  (products) => products.filter(product => product.isActive)
);
