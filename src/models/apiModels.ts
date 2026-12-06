export interface ResponseApi<T>{
    status: boolean,
    message?: string,
    data?: T
}