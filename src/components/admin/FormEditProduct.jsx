// rafce
import React, { useEffect, useState } from 'react'
import useEcomStore from '../../store/ecom-store'
import { createProduct ,readProduct,listProduct,updateProduct} from '../../api/product'
import { toast } from 'react-toastify'
import Uploadfile from './Uploadfile'
import { useParams, useNavigate } from 'react-router-dom'

const initialState = {
    title: "",
    description: "",
    price: 0,
    quantity: 0,
    categoryId: '',
    images: []
}
const FormEditProduct = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const token = useEcomStore((state) => state.token);
    const getCategory = useEcomStore((state) => state.getCategory);
    const categories = useEcomStore((state) => state.categories);
    
    const [form, setForm] = useState(initialState);

    const fetchProduct = async (token, id, form) => {
        try {
            const res = await readProduct(token, id, form)
            console.log('res from backend', res)
            setForm(res.data)
        } catch (err) {
            console.log('Err fetch data', err)
        }
    }
    console.log(form)
 
    useEffect(() => {
        // code
        getCategory()
        fetchProduct(token, id, form)
    }, []);

    const handleOnChange = (e) => {
        console.log(e.target.name, e.target.value)
        setForm({ ...form, [e.target.name]: e.target.value })
    }
    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const res = await updateProduct(token, id, form)
            console.log(res)
            toast.success(`เพิ่มข้อมูล ${res.data.title} สำเร็จ`)
            navigate('/admin/product')
        } catch (err) {
            console.log(err)
        }
    }

    return (
        <div className='container mx-auto p-4 bg-white shadow-md'>
            <form onSubmit={handleSubmit}>
                <h1>เพิ่มข้อมูลสินค้า</h1>
                <input  className='border' placeholder='Title'  name='title'      
                    value={form.title}  onChange={handleOnChange}  
                />
                <input className='border' placeholder='Description' name='description'
                    value={form.description} onChange={handleOnChange}  
                />
                <input className='border' placeholder='price'  name='price'  
                    value={form.price} onChange={handleOnChange} type='number' 
                />
                <input className='border'  placeholder='quantity'  name='quantity' 
                    value={form.quantity} onChange={handleOnChange} type='number' 
                />

                <select  className='border' name='categoryId'   required 
                  value={form.categoryId}  onChange={handleOnChange}   >
                   <option value="" disabled>Please Select</option>
                    {
                        categories.map((item, index) =>
                         <option key={index} value={item.id}>{item.name}</option>
                        )
                    }
                </select>
                <hr />
                {/* Upload file  */}
                <Uploadfile form={form} setForm={setForm} />

                <button className="bg-blue-400 p-2 rounded-md shadow-md  
                 hover:scale-105 hover:-translate-y-1 hover:duration-200 " >แก้ไขสินค้า</button>
                <hr />
                <br />
            </form>
        </div>
    )
}

export default FormEditProduct
