export type portType = string | number;
export type StrUndefined = string | undefined;
export interface UserType {
	email: string;
	password: string;
}
export type Secrets = {
	jwtToken: string;
	refreshToken: string;
};
