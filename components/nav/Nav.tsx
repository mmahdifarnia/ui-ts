import Image from "next/image";
import React from "react";
import { Button } from "..";

const Nav = () => {
  return (
    <div className="flex flex-row justify-between items-center absolute z-10 py-4  bg-transparent top-0 left-0 right-0 w-11/12 mx-auto">
      <a href="/">
        <Image
          src="/Logo.svg"
          alt="logo"
          width={100}
          height={100}
          className="w-32 md:w-60 h-auto"
        />
      </a>
      {/* <div className="flex flex-row gap-4 items-center justify-between">
        <Link href="/" className="headline-4-bold">
          Home
        </Link>
        <Link href="/" className="headline-4-bold">
          About
        </Link>
        <Link href="/" className="headline-4-bold">
          Services
        </Link>
        <Link href="/" className="headline-4-bold">
          Contact
        </Link>
      </div> */}
      <div className="flex flex-row gap-4 items-center justify-between">
        {/* <Link href="/">
          <Image
            src="/Home/Search.svg"
            alt="logo"
            width={100}
            height={100}
            className="w-6 h-auto"
          />
        </Link> */}

        <a href="/signin">
          <Image
            src="/Home/Account.svg"
            alt="logo"
            width={100}
            height={100}
            className="w-6 h-auto"
          />
        </a>
        <a href="/booking">
          <Button
            text="Mirror Reading"
            twButtonSize={{
              width: "w-[110.86px] md:w-[190px]",
              height: "h-[34.29px] md:h-[56px]",
            }}
            twInside1Size={{
              width: "w-[106.86px] md:w-[186px]",
              height: "h-[30.29px] md:h-[52px] ",
            }}
            twInside2Size={{
              width: "w-[102.86px] md:w-[180px]",
              height: "h-[26.29px] md:h-[46px]",
            }}
            type="button"
          />
        </a>
      </div>
    </div>
  );
};

export default Nav;
