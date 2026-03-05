

const Navbar = () => {
    return (
        <div className="bg-base-100 shadow-sm ">
            <div className="navbar container mx-auto">
  <div className="flex-1">
    <a className="btn btn-ghost text-xl">CS — Ticket System</a>
  </div>
  <div className="flex-none">
    <ul className="menu menu-horizontal px-1">
      <li className="hidden lg:block">
        <a>Home</a>
        </li>
      <li className="hidden lg:block">
        <a>FAQ</a>
        </li>
      <li className="hidden lg:block">
        <a>Changelog</a>
        </li>
      <li className="hidden lg:block">
        <a>Blog</a>
        </li>
      <li className="hidden lg:block">
        <a>Download</a>
        </li>
      <li className="hidden lg:block">
        <a>Contact</a>
        </li>
      <li className="hidden lg:block  bg-linear-to-bl from-fuchsia-500 to-violet-500 text-white rounded-[5px]">
        <a>+ New Ticket</a>
        </li>
      <li className="lg:hidden sm:block">
        <details>
          <summary>Menu</summary>
          <ul className="bg-base-100 rounded-t-none p-2 right-0">
            <li className="hidden lg:block">
        <a>Home</a>
        </li>
      <li>
        <a>FAQ</a>
        </li>
      <li>
        <a>Changelog</a>
        </li>
      <li>
        <a>Blog</a>
        </li>
      <li>
        <a>Download</a>
        </li>
      <li>
        <a>Contact</a>
        </li>
      <li className="bg-linear-to-bl from-fuchsia-500 to-violet-500 text-white rounded-[5px]">
        <a>+ New Ticket</a>
        </li>
          </ul>
        </details>
      </li>
    </ul>
  </div>
</div>
        </div>
    );
};

export default Navbar;