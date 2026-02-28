export interface UserInterfaceDTO {
    id: number;
    name: string;
    email: string;
    password: string;
    role: string;
    createdDate?: Date;
    updatedDate?: Date;
}