import { LanguageEnum } from "../enums/language-enum";
import { PageSizeEnum } from "../enums/page-size.enum";

export interface SearchRequest {
    companyID?: number;
    languageID: number;
    page: number;
    pageSize: PageSizeEnum;
    cacheParameters: string;
    searchText?: string;
    orderBy?: string;
}
export const defaultSearchRequest: SearchRequest = {
    languageID: LanguageEnum.Turkish,
    page: 1,
    pageSize: PageSizeEnum.Ten,
    cacheParameters: 'test',
    orderBy:''
};