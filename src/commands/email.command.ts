export interface EmailIdentity {
    name: string;
    email: string;
}
export interface EmailCommand<T> {
    to: EmailIdentity;
    subject: string;
    data: T;
    template: "user_verify";
}
