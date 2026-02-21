// rafce

import useEcomStore from "../../store/ecom-store";

const HeaderAdmin = () => {
     const user = useEcomStore((state) => state.user);
       
    return (
        <header className='bg-gray-800  text-gray-100 text-xl h-16 flex items-center px-6'>
           {user.email }
        </header>
    )
}

export default HeaderAdmin