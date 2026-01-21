const Footer = () => {
  return (
    <footer>
      <div className="mx-auto p-6 mt-auto bg-[#190b01] text-center font-light text-white flex justify-center items-center">
        &copy; {new Date().getFullYear()} | Mohd Kamran Khan
      </div>
    </footer>
  );
};

export default Footer;
