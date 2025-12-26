const Content = () => {
    const changeName = () => {
        const name = ['Nikesh Sahoo', 'Niku Sahoo'];
        const randomName = name[Math.floor(Math.random() * name.length)];
        return randomName;
    }
    return (

        <div>
            <p>Hello {changeName()}!</p>
        </div >
    )
}

export default Content;