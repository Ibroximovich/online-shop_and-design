import {
    
    ProductOutlined,
    ShoppingCartOutlined,
    UserOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import {  Menu } from 'antd';
import {Link} from "react-router-dom";


type MenuItem = Required<MenuProps>['items'][number];

const items: MenuItem[] = [
  { key: '1', icon: <ProductOutlined  className='!text-[20px]' />, label: <Link to={"/products"}  className='!text-[18px]'>Products</Link> },
  { key: '2', icon: <UserOutlined  className='!text-[20px]'/>, label: <Link to={"/users"} className='!text-[18px]'>Users</Link> },
  { key: '3', icon: <ShoppingCartOutlined  className='!text-[20px]'/>, label: <Link to={"/cart"} className='!text-[18px]'>Cart</Link> },
  
 
];

const MenuCustom: React.FC = () => {


 

  return (
    <div style={{ width: "20%", background:"#01152a" }}>
        <div className='border-b-[1px] text-white border-white p-5 flex gap-3 items-center'>
            <ShoppingCartOutlined className='!text-[25px]'/>
            <h2 className='text-[25px] font-bold'>Online Shop</h2>
        </div>
      <Menu className='h-[100vh] '
        defaultSelectedKeys={['1']}
        
        mode="inline"
        theme="dark"
        items={items}
      />
    </div>
  );
};

export default MenuCustom;