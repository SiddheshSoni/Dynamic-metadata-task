import Image from "next/image";

export const metadata ={
  "title":"This is a Homepage"
}

export default function Home() {
  return (
    <div className="flex font-bold text-4xl justify-center items-center p-7  h-100 ">
      <h1>This is a Homepage!</h1>
    </div>
  );
}
