import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Cards = () => {

    const [data, setData] = useState([])
    const [isloading, setIsloading] = useState(true)
    async function getdata() {
        const res = await axios.get("/Data/Data.json")
        const data = await res.data
        console.log(data);

        setData(data.Meyveler)
        setIsloading(false)


    }

    useEffect(() => {
        getdata()

    }, [])

    if (data.length < 2) {
        return <h1>Loading</h1>
    }
    else {
        return (

            <>
                <h1 className='w-[92%] m-auto'>Stocks</h1>
                <div className='cards flex justify-evenly w-[92%] m-auto'>
                    {data.map((item) => (
                        <div className="card w-[32%] flex flex-col gap-1">
                            <Link to={`/detail/${item.id}`} state={{ item }}>
                                <img className="h-[35vh]" src={item.image} alt="sekil" />
                            </Link>
                            <h1 className="font-[550]">{item.title}</h1>
                            <p className="text-[#828282]">{item.info}</p>
                            <p className="font-[550]">${item.price}</p>
                        </div>
                    ))}
                </div>

            </>
        )
    }


}

export default Cards