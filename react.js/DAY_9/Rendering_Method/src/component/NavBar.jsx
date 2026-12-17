

const NavBar = () => {
  return (
    <>
    <div>

      <div>
        logo
      </div>

      <div>
       <Link to={"/"}>Products</Link>
       <Link to={"/productlisting"}>ProductListing</Link>
       <Link to={"/hooks"}>HooksProcess</Link>
       <Link to={"/rendering"}>Rendering</Link>
      </div>
    </div>
    
    </>
  )
}

export default NavBar