export default function Header() {
  return (
    <div className="flex flex-col gap-2">
      <img src="./download.png" className="w-18 h-15" />

      <h2 className="text-black text-[26px] font-semibold [text-shadow:0px_4px_10px_rgba(0,0,0,0.5)]">
        Join Us! 😎
      </h2>

      <p className="text-[#8E8E8E] text-[18px]">
        Please provide all current information accurately.
      </p>
    </div>
  );
}