import { useState, useEffect } from 'react'

const RestAPIFetch = () => {
    const [data, setData] = useState([])
    const [error, setError] = useState(false)
    async function fetchData() {
        try {
            const res = await fetch("https://api.restful-api.dev/objects")
            if(!res.ok) {
                throw new Error(`Http ${res.status}`)
            }
            const tempData = await res.json()
            console.log(typeof tempData)
            console.log(tempData)
            setData(tempData)
        } catch (error) {
            setError(error)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <div>
            {data.map((obj, index) => {
                <p key={index}>{JSON.stringify(obj)}</p>
            })}
            {error && <p>{error.message}</p>}
        </div>
    )
}

export default RestAPIFetch
