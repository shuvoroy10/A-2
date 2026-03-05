import vector1 from '../../assets/vector1.png'
import vector2 from '../../assets/vctor1.png'

const Processing = ({inProgress, resolve}) => {
    return (
        <div className="container mx-auto my-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-10 m-3 lg:m-0">
                <div className="h-[150px] lg:h-[250px] bg-linear-to-bl from-[#632EE3] to-[#9F62F2] rounded-xl flex flex-row justify-between items-center">
                    <img className='w-[40%]' src={vector1} alt="" />
                    <div className='flex flex-col items-center'>
                        <h2 className='text-xl text-white'>In-Progress</h2>
                    <span className='text-5xl text-white'>{inProgress.length}</span>
                    </div>
                    <img className='w-[40%]' src={vector2} alt="" />
                </div>
                <div className="h-[150px] lg:h-[250px] bg-linear-to-bl from-[#00827A] to-[#54CF68] rounded-xl flex flex-row justify-between items-center">
                    <img className='w-[40%]' src={vector1} alt="" />
                    <div className='flex flex-col items-center'>
                        <h2 className='text-xl text-white'>Resolved</h2>
                    <span className='text-5xl text-white'>{resolve.length}</span>
                    </div>
                    <img className='w-[40%]' src={vector2} alt="" />
                </div>
            </div>
        </div>
    );
};

export default Processing;