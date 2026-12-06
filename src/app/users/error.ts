import { AppError } from "../../pkg/error/error";

export const userAlreadyExists = new AppError ('User already exists', 409); 
export const userDoesNotExist = new AppError ('User doesn\'t exist', 400); 
export const userAlreadyVerified = new AppError ('User already verified.', 409); 
export const userIsNotVerified = new AppError ('User is not verified', 401); 
export const invalidCredentials = new AppError ('Invalid credentials', 401); 
export const youRequestedToFollowThisUser = new AppError ('You Already Requested To Follow This User',409);
export const noPendingFollowRequest = new AppError ('There is no pending request found',404);