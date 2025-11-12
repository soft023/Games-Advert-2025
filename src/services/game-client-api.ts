import axios, { CanceledError } from "axios";


export default axios.create({
    baseURL:'https://api.rawg.io/api',
    params:{
        key: 'd14a4518c02f4fe2aabb10631687b146'
    }
})

export {CanceledError};