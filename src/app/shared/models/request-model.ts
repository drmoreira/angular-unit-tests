import { RequestStateType } from '../enums/request-state-enum';

export interface Request<T> {
  data: T;
  state: RequestStateType;
}
