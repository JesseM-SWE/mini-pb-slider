import {useState,useEffect} from "react";
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

function UseFetch(url = BASE_URL + "/api/courses") {

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
            setLoading(true);
            setError(null);
            const token = localStorage.getItem('accessToken')
            const headers = {'Content-Type': 'application/json'}
            if ( token ) headers['Authorization'] = `Bearer ${token}`



        fetch(url,{headers})
                .then((res)=>{
                    if(!res.ok){
                        throw new Error('Error fetching data');
                    }
                    return res.json();
                })
                .then(data=>{
                    setData(data);
                    setLoading(false);
                    setError(null);
                })
                .catch(err=>{
                    setError(err.message);
                    setLoading(false);
                })
    }, [url]);
    return { data, loading, error };
}

export default UseFetch;
