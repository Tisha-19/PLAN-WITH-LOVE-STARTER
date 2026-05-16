import Random from "./components/Random"
import Tag from "./components/Tag";

export default function App() {
  return(
     <div className="w-full  flex flex-col  background">
      <h1 className="text-black bg-white  rounded-lg  mt-10 h-10 flex justify-center items-center mx-5 text-3xl font-bold">RANDOM GIF</h1>
      <div className="flex flex-col w-full justify-center items-center gap-y-10 mt-[30px] mb-[50px]">
        <Random/>
        <Tag/>
      </div>
     </div>
      
  )
     
}

