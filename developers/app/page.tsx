import Image from "next/image";

export default function Home() {
  return (
    <div className="flex justify-center items-center flex-col min-h-screen bg-[url('/background_hirers.png')] bg-center bg-cover ">
      <h1 className="text-2xl text-white font-semibold text-[28px]">Join the Kester dev studio Team</h1>
      <p className="text-white text-[14px] text-center">web developer, app dev, game dev, devops engineer, blockchain<br/> expert, 3d/2d artists & animators, ai and ml enginneers</p>
      <a href="https://t.me/kesterdevstudio"><button className="bg-blue-500 border-0 rounded-3xl py-3 px-8 text-[16px] text-white mt-3.5">Join the Team</button></a>
    </div>
  );
}
