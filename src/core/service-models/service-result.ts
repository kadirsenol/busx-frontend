import { MessageTypeEnum } from "../enums/message-type.enum";

export interface ServiceResult<T> {
    resultObject: T | null;
    messageType: MessageTypeEnum;
    message: string;
    isSuccess: boolean;
}