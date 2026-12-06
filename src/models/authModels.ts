export interface LoginRequestDto{
    email: string,
    password: string
}

export interface ResponseAccessDto{
    name: string,
    email: string,
    token: string
}