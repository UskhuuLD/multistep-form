const Input= ({title, type}) => {
  return (
    <div className="flex flex-col gap-3">

      <div className="flex items-center gap-1">
        <h2 className="font-semibold text-black">{title}</h2>
        <span className="text-red-600">*</span>
      </div>

      <input type={type}className="border h-11 border-[#CBD5E1] rounded-2xl px-4" />

      
    </div>
  );
}
export default Input ;