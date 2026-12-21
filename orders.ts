import type {CartLine,CustomerDetails,DemoOrder} from '../types';
import {storage} from './storage';
export async function createDemoOrder(input:Omit<DemoOrder,'id'|'createdAt'|'status'>):Promise<DemoOrder>{
 // This service is the future API seam. Replace this implementation with POST /orders.
 await new Promise(resolve=>setTimeout(resolve,450));
 const order:DemoOrder={...input,id:`ES-${Date.now().toString().slice(-7)}`,createdAt:new Date().toISOString(),status:'Demo order created'};
 storage.saveOrder(order);return order;
}
export type CreateOrderInput={items:CartLine[];customer:CustomerDetails;subtotal:number;deliveryFee:number;total:number};