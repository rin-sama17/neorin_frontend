import NavContainer from "./NavContiner";
import NavContent from "./NavContent";
import { NavSearch } from "@/components/navbar";
import MobileMenu from "../MobileMenu";
import { getCategories } from "@/services";
import Link from "next/link";
import NavCategory from "./NavCategory";
import UserNavigations from "./UserNavigations";

const Navbar = async () => {
  const { data: categories = [] } = await getCategories();
  return (
    <NavContainer>
      <div className="container">
        <div className="flex items-center justify-between h-16">
          <div className="flex relative items-center gap-8">
            <MobileMenu />
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <h1 className="text-xl font-bold text-primary tracking-tight">
                خوابینه
              </h1>
            </Link>
            <NavCategory categories={categories} />
            <NavContent />
          </div>
          <NavSearch />
          <UserNavigations />
        </div>
      </div>
    </NavContainer>
  );
};

export default Navbar;
