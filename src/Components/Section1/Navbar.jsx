const Navbar = () => {
  return (
    <>
      <div className="flex justify-between items-center py-8 px-18">
        <h4 className="bg-black text-white px-5 py-3 rounded-full cursor-pointer uppercase">
          Target Audience
        </h4>

        <button className="bg-gray-200 px-6 py-2 text-black uppercase rounded-full cursor-pointer tracking-wider text-sm">
          Digital Banking Plateform
        </button>
      </div>
    </>
  );
};

export default Navbar;
