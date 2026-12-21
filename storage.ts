import type {CartLine,DemoOrder} from '../types';
const CART_KEY='essential.cart.v1'; const ORDERS_KEY='essential.demo-orders.v1';
export const storage={
 getCart():CartLine[]{try{return JSON.parse(localStorage.getItem(CART_KEY)||'[]')}catch{return []}},
 saveCart(v:CartLine[]){try{localStorage.setItem(CART_KEY,JSON.stringify(v))}catch{}},
 getOrders():DemoOrder[]{try{return JSON.parse(localStorage.getItem(ORDERS_KEY)||'[]')}catch{return []}},
 saveOrder(v:DemoOrder){const all=this.getOrders();all.unshift(v);try{localStorage.setItem(ORDERS_KEY,JSON.stringify(all))}catch{}}
};