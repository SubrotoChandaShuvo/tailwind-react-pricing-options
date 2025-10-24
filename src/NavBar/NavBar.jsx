import { Library, Menu, X } from "lucide-react";
import Link from "./Link";
// import React, { useState } from "react";

const navbarItems = [
  {
    id: 1,
    label: "Home",
    path: "/",
    icon: "home",
  },
  {
    id: 2,
    label: "About",
    path: "/about",
    icon: "info",
  },
  {
    id: 3,
    label: "Services",
    path: "/services",
    icon: "briefcase",
  },
  {
    id: 4,
    label: "Blog",
    path: "/blog",
    icon: "book-open",
  },
  {
    id: 5,
    label: "Contact",
    path: "/contact",
    icon: "phone",
  },
];
const NavBar = () => {
  // const [open, setOpen]=useState(false);
  return (
    <nav>
      <ul className="flex">
        {
        navbarItems.map((route) => (
          <Link route={route} key={route.id}></Link>
        ))
        }
      </ul>

      {/* <span onClick={()=>setOpen(!open)}>
            {
                open? <X></X>:<Menu></Menu>
            }
        </span> */}
      {/* <ul className="flex text-white">
        {
            navbarItems.map(route => <li className="mr-10">
                <a href={route.path}>{route.label}</a>
            </li>)
        }
      </ul> */}
    </nav>
  );
};

export default NavBar;
