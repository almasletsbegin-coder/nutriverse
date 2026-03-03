"use client";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { HiMiniBars3BottomRight } from "react-icons/hi2";
import Link from "next/link";
import { NavbarProps } from "@/app/utils/types";
import { signOut, useSession } from "next-auth/react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { FaUserCircle } from "react-icons/fa";

export const Header: React.FC<NavbarProps> = ({ setOpenNav }) => {
  const { data: session } = useSession();

  return (
    <header className="md:p-8 p-4 flex justify-between z-50 items-center fixed top-0 left-0 h-24 right-0 bg-white">
      {/* LOGO */}
      <Link href="/">
        <img src="/logov1.png" className="w-[200px]" alt="Nutriverse" />
      </Link>

      {/* DESKTOP NAV */}
      <NavigationMenu className="hidden md:block">
        <NavigationMenuList className="text-secondaryColor">

          <NavigationMenuItem>
            <Link href="/" legacyBehavior passHref>
              <NavigationMenuLink
                className={`${navigationMenuTriggerStyle()} text-xl font-semibold hover:text-primaryColor`}
              >
                Home
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <Link href="/about" legacyBehavior passHref>
              <NavigationMenuLink
                className={`${navigationMenuTriggerStyle()} text-xl font-semibold hover:text-primaryColor`}
              >
                About
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>

          {/* SERVICES */}
          <NavigationMenuItem>
            <NavigationMenuTrigger
              className={`${navigationMenuTriggerStyle()} text-xl font-semibold hover:text-primaryColor`}
            >
              Services
            </NavigationMenuTrigger>

            <NavigationMenuContent>
              <ul className="p-4 w-[600px] flex justify-around font-bold text-secondaryColor">

                <NavigationMenuLink className={`${navigationMenuTriggerStyle()} text-lg hover:text-primaryColor`}>
                  <Link href="/diets">Diet Plans</Link>
                </NavigationMenuLink>

                <NavigationMenuLink className={`${navigationMenuTriggerStyle()} text-lg hover:text-primaryColor`}>
                  <Link href="/recipes">Recipes</Link>
                </NavigationMenuLink>

                {/* ✅ DOCTORS PAGE */}
                <NavigationMenuLink className={`${navigationMenuTriggerStyle()} text-lg hover:text-primaryColor`}>
                  <Link href="/doctors">Doctors</Link>
                </NavigationMenuLink>

                <NavigationMenuLink className={`${navigationMenuTriggerStyle()} text-lg hover:text-primaryColor`}>
                  <Link href="/favourites">Favourites</Link>
                </NavigationMenuLink>

                <NavigationMenuLink className={`${navigationMenuTriggerStyle()} text-lg hover:text-primaryColor`}>
                  <Link href="/assistance">Medical Assistance</Link>
                </NavigationMenuLink>

              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <Link href="/contact" legacyBehavior passHref>
              <NavigationMenuLink
                className={`${navigationMenuTriggerStyle()} text-xl font-semibold hover:text-primaryColor`}
              >
                Contact
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>

        </NavigationMenuList>
      </NavigationMenu>

      {/* USER / LOGIN */}
      <div className="flex items-center gap-2">
        {session ? (
          <Popover>
            <PopoverTrigger className="rounded-full h-[40px] w-[40px]">
              <FaUserCircle className="text-primaryColor h-full w-full" />
            </PopoverTrigger>

            <PopoverContent className="text-center space-y-3">
              <h3 className="font-bold text-secondaryColor text-xl">
                {session.user.name}
              </h3>

              <button
                onClick={() =>
                  signOut({
                    redirect: true,
                    callbackUrl: `${window.location.origin}/login`,
                  })
                }
                className="border-2 border-primaryColor rounded-md px-6 py-1 text-primaryColor font-bold"
              >
                Log Out
              </button>
            </PopoverContent>
          </Popover>
        ) : (
          <Link
            href="/login"
            className="border-2 border-primaryColor rounded-md px-6 py-1 text-primaryColor font-bold"
          >
            Login
          </Link>
        )}

        <Button
          className="md:hidden bg-primaryColor text-white"
          onClick={() => setOpenNav(true)}
        >
          <HiMiniBars3BottomRight />
        </Button>
      </div>
    </header>
  );
};