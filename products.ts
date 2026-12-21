import type {Product} from '../types';
const img=(id:string)=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;
export const products:Product[]=[
{id:'jollof',name:'Smoky party jollof',description:'A rich, peppery rice favourite with that familiar smoky finish.',category:'Meals',price:3500,image:img('photo-1512058564366-18510be2db19'),tag:'House favourite',available:true,options:[{name:'Add beef',price:1200},{name:'Add chicken',price:1800},{name:'Extra plantain',price:700}]},
{id:'fried-rice',name:'Golden fried rice',description:'Colourful vegetable fried rice, freshly prepared.',category:'Meals',price:3800,image:img('photo-1603133872878-684f208fb84b'),available:true,options:[{name:'Add beef',price:1200},{name:'Add chicken',price:1800}]},
{id:'chicken-meal',name:'Grilled chicken meal',description:'Seasoned chicken served with a generous side.',category:'Meals',price:5200,image:img('photo-1532634896-26909d0d4b6b'),tag:'Popular',available:true},
{id:'meat-pie',name:'Golden meat pie',description:'Flaky pastry with a savoury, hearty filling.',category:'Snacks',price:1000,image:img('photo-1608039829572-78524f79c4c7'),available:true},
{id:'fish-roll',name:'Crispy fish roll',description:'A crisp golden snack with a savoury centre.',category:'Snacks',price:900,image:img('photo-1626082927389-6cd097cdc6ec'),available:true},
{id:'bread',name:'Freshly baked bread',description:'Soft, comforting bread for any time of day.',category:'Snacks',price:1800,image:img('photo-1509440159596-0249088772ff'),available:true},
{id:'yoghurt',name:'Chilled yoghurt',description:'A cool and creamy treat, served chilled.',category:'Drinks',price:1500,image:img('photo-1488477181946-6428a0291777'),available:true},
{id:'zobo',name:'Refreshing fruit drink',description:'A refreshing local-style drink. Sample product image.',category:'Drinks',price:1200,image:img('photo-1544145945-f90425340c7e'),available:true},
{id:'smoothie',name:'Creamy smoothie',description:'A cool fruit blend for a little lift.',category:'Drinks',price:2200,image:img('photo-1505252585461-04db1eb84625'),available:true},
{id:'icecream',name:'Vanilla ice cream',description:'A smooth, sweet scoop of something lovely.',category:'Desserts',price:1800,image:img('photo-1563805042-7684c019e1cb'),available:true},
{id:'cake',name:'Slice of celebration cake',description:'A soft cake slice for your sweet moments.',category:'Desserts',price:2000,image:img('photo-1578985545062-69928b1d9587'),available:true}
];