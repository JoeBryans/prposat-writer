import InputForm from "../components/custom/InputForm";
import Messages from "../components/custom/Messages";
import Image from "next/image";

export default function Home() {
  return (
    <div className="w-full h-screen bg-gray-100 flex  items-start gap-4">
      
      <InputForm/>

      <Messages/>

     
    </div>
  );
}
