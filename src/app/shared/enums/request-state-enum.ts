export const RequestStateEnum = {
  PENDING: 'PENDING',
  SUCCESS: 'SUCCESS',
  ERROR: 'ERROR',
} as const;

export type RequestStateType = typeof RequestStateEnum[keyof typeof RequestStateEnum];
