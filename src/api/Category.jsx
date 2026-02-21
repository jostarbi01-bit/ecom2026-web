import axios from 'axios';

export const createCategory = async (token, form) => {
    // code body
    return axios.post('https://ecom2026-api.vercel.app/api/category', form , 
           { headers: { Authorization: `Bearer ${token}` } }
    )
}

export const listCategory = async (token) => {
    // code body
    return axios.get('https://ecom2026-api.vercel.app/api/category', 
           { headers: { Authorization: `Bearer ${token}` } }
    )
}

export const removeCategory = async (token, id) => {
    // code body
    return axios.delete('https://ecom2026-api.vercel.app/api/category/'+id , 
           { headers: { Authorization: `Bearer ${token}` } }
    )
}