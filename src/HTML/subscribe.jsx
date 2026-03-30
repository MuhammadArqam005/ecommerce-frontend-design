function Subscribe(){
    return (
        <div className="hidden xl:flex w-screen h-48 bg-[#EFF2F4] xl:flex-col xl:items-center xl:justify-center">
                <p className="inter-font font-semibold text-xl dark">Subscribe on our newsletter</p>
                <p className="inter-font font-normal text-[#606060]">Get daily news on upcoming offers from many suppliers all over the world</p>
                <div className="flex space-x-2 my-5">
                    <div className="w-68 h-10 bg-white flex items-center border-1 border-[#DEE2E7] rounded-md">
                        <div className="w-7.5 h-10 flex justify-center items-center"><svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="22px" fill="#8B96A5"><path d="M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm320-280L160-640v400h640v-400L480-440Zm0-80 320-200H160l320 200ZM160-640v-80 480-400Z" /></svg></div>
                        <input className="inter-font" type="text" name="" id="" placeholder="Email" />
                    </div>
                    <button className="inter-font font-medium text-white rounded-md bg-linear-to-b from-[#127FFF] to-[#0067FF] px-4 py-2 w-28 cursor-pointer">Subscribe</button>
                </div>
            </div>
    )
}

export default Subscribe