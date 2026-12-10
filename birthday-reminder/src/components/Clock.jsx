import {useState, useEffect} from 'react'

const Clock = () => {
    const [time, setTime] = useState(new Date())
    // inital value is the current time

    useEffect(() => {
        const id = setInterval(() => {
            setTime(new Date())
        }, 1000)
        // upates the time id every second
        return () => {
            clearInterval(id)
            // clears the interval so there are not multiple
            // instances of setInterval running in the server
        }
    }, [])
    // repeats once after the page renders
    /*
        1. react calls your component function (render)
        2. react updates the page (the DOM)
        3. the browser paints the screen, so the user sees it
        4. react runs your effect setup

        After that, every time the component re-reders React checks the dependency array. If osmething in it changes, React runs the old cleanup and the new setup. If nothing has changed, it does nothing. When the components leaves the screen (unmounts component) React turns the cleanup one last time.
    */

    return(
        <>
        <h1>{time.toLocaleDateString()}</h1>
        <h1>{time.toLocaleTimeString()}</h1>
        </>
    )
}

export default Clock
