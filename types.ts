export type Category = 'All'|'Meals'|'Snacks'|'Drinks'|'Desserts';
export type Product = {id:string;name:string;description:string;category:Exclude<Category,'All'>;price:number;image:string;tag?:string;available:boolean;options?:{name:string;price:number}[]};
export type CartLine = {productId:string;quantity:number;optionIds:string[]};
export type CustomerDetails = {name:string;phone:string;address:string;note:string};
export type DemoOrder = {id:string;createdAt:string;items:CartLine[];customer:CustomerDetails;subtotal:number;deliveryFee:number;total:number;status:'Demo order created'};
