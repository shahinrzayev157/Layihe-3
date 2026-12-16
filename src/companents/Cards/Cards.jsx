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
                <h1 className='text-[20px] font-semibold mt-[40px] ml-[70px]'>Stocks</h1>
                <div className='cards flex justify-evenly w-[90%] ml-[55px]'>
                    {data.map((item) => (
                        <div className="card w-[32%] flex flex-col gap-1">
                            <Link to={`/detail/${item.id}`} state={{ item }}>
                                <img className="h-[35vh] " src={item.img} alt="sekil" />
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