import { Branch } from "./branch.model";

export class Company {
    name!: string;
    ruc!: string;
    address!: string;
    branch!: Branch[];
}