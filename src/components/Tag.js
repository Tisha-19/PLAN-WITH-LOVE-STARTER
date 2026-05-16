import { useEffect, useState } from "react"
import axios from "axios";
import Spinner from "./Spinner";
import useGif from "../hooks/useGif";

const API_KEY=process.env.REACT_APP_GIPHY_API_KEY;
export default function Tag() {
  // const[gif,setGif]=useState('');
  // const[loading,setloading]=useState('false');
 
  // useEffect(()=>{
  //   fetchData()
  // },[]);
const [tag,setTag]=useState('car');
  // async function fetchData(){
  //   setloading(true);
  //    const url=`https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${tag}`;
  //    const {data}=await axios.get(url);
  //    const imageSource=data.data.images.downsized_large.url;
  //    console.log(imageSource);
  //    setGif(imageSource);
  //    setloading(false);
  // }
  function changeHandler(event){
    setTag(event.target.value);
  }
    const{gif,loading,fetchData}=useGif(tag);
  return (
    <div className="w-1/2  flex flex-col bg-blue-500 rounded-lg border border-black items-center gap-y-5 mt-[15px]">
      <h1 className="text-2xl underline uppercase font-bold"> Random Gif</h1>
      {
        loading ?(<Spinner/>):(<img src={gif} width="450"/>)
      }
      <input
        className="w-10/12  text-lg py-5 rounded-lg mb-[3x] text-center"  onChange={changeHandler} value={tag}
      />
      <button onClick={()=>fetchData(tag)} className="w-10/12 bg-white opacity-65 text-lg py-5 rounded-lg text-black font-bold uppercase
       mb-[20px]">Generate</button>
    </div>
  )
}
