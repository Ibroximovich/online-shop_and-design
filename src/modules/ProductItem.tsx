import React from 'react';
import { Card ,Button} from 'antd';
import type { ProductType } from '../pages/Products';
import { DeleteOutlined, ShoppingCartOutlined, } from '@ant-design/icons';

const { Meta } = Card;

const ProductItem: React.FC<{item:ProductType}> = ({item}) => (
  <Card
    hoverable
    style={{ width: 300 }}
    cover={<img className='w-[300px] h-[220px] object-contain' alt="example" src={item.image} />}
  >
    <Meta title={item.title} description={<p className='line-clamp-3'>{item.description}</p>} />
    <div className='flex items-center justify-between mt-5'>
    <Button size='large'type='primary' className='!bg-green-600 !text-white' icon={<ShoppingCartOutlined/>}></Button>
    <Button size='large' type='primary' className='!bg-red-600 !text-white' icon={<DeleteOutlined/>}></Button>

    </div>
  </Card>
);

export default ProductItem;