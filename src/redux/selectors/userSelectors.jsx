import { createSelector } from "@reduxjs/toolkit";


export const selectUsersState = (state) => state.users;

export const selectRegisteredUsers = createSelector(
  [selectUsersState],
  (usersState) => usersState?.registeredUsers || []
);

export const selectCurrentUser = createSelector(
  [selectUsersState],
  (usersState) => usersState?.currentUser || null
);


export const selectAllUsers = createSelector(
  [selectRegisteredUsers],
  (users) => users
);

export const selectOnlyUsers = createSelector(
  [selectRegisteredUsers],
  (users) => users.filter((u) => u.role === "User")
);

export const selectOnlySellers = createSelector(
  [selectRegisteredUsers],
  (users) => users.filter((u) => u.role === "Seller")
);
