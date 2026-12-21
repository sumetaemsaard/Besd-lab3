export interface item{
    id:number;
    name:string;
    price:number;
    createAt:string;
}

export class appError extends Error{
    public readonly statusCode: number;
    constructor(massage: string, statusCode: number = 500){
        super(massage);
        this.statusCode = statusCode;
        Object.setPrototypeOf(this, appError.prototype);
    }
}
